```
========================================================================================
AEDI - IONITY GLOBAL - OPENROUTER STUDIO | SECURITY & DATA HANDLING
Author: Johan Wilhelm van Antwerp | Ionity (Pty) Ltd | AEDI
Document ID: DOC-2026-08-012 | Version: 1.2 | Updated: 2026-08-25 SAST
Governance: Policy 986 AED | Classification: INTERNAL
(c) 2018-2026 Antwerp Designs | Ionity (Pty) Ltd - All Rights Reserved - TM2
========================================================================================
```

# Security & Data Handling

## 1. Threat model, stated plainly

This is a **single-user desktop application** that binds to `127.0.0.1` by
default. It has no user accounts and no authentication layer, because anyone who
can reach the port already has a shell on the machine.

That assumption is load-bearing. **Do not expose this port to a network** without
putting authentication in front of it. If you must, terminate TLS and require
auth at a reverse proxy, and set `HOST=127.0.0.1` so only the proxy can reach it.

What the design *does* defend against:

| Threat | Control |
|---|---|
| API key leaking into git | `data/` and every `.env` gitignored; export endpoint omits keys |
| API key leaking into the browser or logs | No endpoint returns plaintext; only masked form + fingerprint |
| API key readable from a stolen disk | AES-256-GCM at rest under a key held only in `.env` |
| Tampered ciphertext | GCM authentication tag — decrypt fails outright |
| XSS through model output | Markdown renderer escapes everything before re-adding a known-safe subset |
| Malicious upload execution | Executable extensions refused; files never executed, only read |
| Path traversal via filename | Filenames regenerated server-side, originals stored as metadata only |
| Runaway upload cost | Per-file and per-request caps, 600 req/min rate limit |
| Silent data exfiltration | Embeddings and OCR are local; the only egress is the OpenRouter call you make |
| Arbitrary local file read | Workspace access is opt-in per folder; traversal and symlink escapes rejected; credential files denied inside allowed folders |
| Credentials swept into a RAG index | The indexer walks through the same deny-list, so `.env` and keys are never chunked, embedded or retrievable |
| A model destroying your work | Canvas history is append-only; every save snapshots what it replaced |

## 2. The key vault

```
v1 . base64(iv[12]) . base64(authTag[16]) . base64(ciphertext)
```

* **AES-256-GCM**, fresh random 96-bit IV per encryption.
* Master key: 32 bytes, 64 hex characters, from `IONITY_MASTER_KEY`.
* `resolveSecret()` in `services/keystore.js` is the **only** function that
  returns plaintext, and it is never reachable from a route.
* A mismatched master key produces a clear `VAULT_KEY_MISMATCH` error rather
  than silent garbage.
* Duplicate keys are rejected by SHA-256 fingerprint before storage.

**Back up `.env` offline.** There is no recovery path: that is the property that
makes the encryption worth having.

## 3. If a key is exposed

An OpenRouter key pasted into a chat window, a screenshot, a commit or a support
ticket must be treated as public.

1. Revoke it at <https://openrouter.ai/settings/keys>.
2. Delete it from the vault (Key Vault → Remove).
3. Issue a new key and store that.
4. Check **Dashboard → Usage** and your OpenRouter billing for unexpected spend.

Set a spend limit on every key you create. A limited key that leaks costs you
the limit; an unlimited one costs you whatever the finder wants.

## 3b. Workspace file access

Adding a folder is a deliberate grant, and it is the only thing that makes local
files reachable. Within a granted folder:

* `.env`, `.npmrc`, `.netrc`, `id_rsa`/`id_ed25519`, `credentials.json`,
  `*.pem`, `*.key`, `*.pfx`, `*.kdbx` and similar are **refused on read and
  omitted from every listing, walk and search result**.
* `.ssh/`, `.gnupg/`, `.aws/`, `.azure/`, `.kube/`, `.docker/`, `.git/` and
  `node_modules/` are skipped as directories.
* Whole drives, `/etc`, `/home`, `C:\\Users`, and your bare home directory are
  refused as roots — they are too broad to be a meaningful grant.
* Roots can be marked read-only, which also stops a Canvas writing through.

These are defence in depth, not a substitute for judgement: **do not grant a
folder you would not be willing to paste into a chat window**, because anything
readable there can be attached to a prompt or indexed into a corpus.

## 4. What leaves the machine, and when

| Action | Leaves? | Sent to |
|---|---|---|
| Uploading a file | No | Stored in `data/uploads` |
| Local OCR | No | tesseract.js runs in-process |
| Embedding / indexing | No | transformers.js runs in-process |
| Retrieval / search | No | SQLite |
| **Chat completion** | **Yes** | OpenRouter — messages, attachments, retrieved evidence |
| **Vision OCR** | **Yes** | OpenRouter — the image |
| Indexing a local folder | No | Extraction and embedding are local |
| Canvas generation | **Yes** | OpenRouter — the canvas content plus your instruction |
| Model catalogue | Metadata only | OpenRouter `/models` (unauthenticated) |
| Key verification | Key only | OpenRouter `/key` |

When RAG is on, the retrieved evidence chunks are part of the prompt and
therefore leave the machine. If a corpus is genuinely sensitive, mark the project
`CONFIDENTIAL` and choose your model and provider accordingly — the studio shows
you the exact grounded prompt before you send it (**Projects → Retrieval →
Preview grounded prompt**).

## 5. Attribution headers

Every OpenRouter call sends `HTTP-Referer` and `X-Title` from
`OPENROUTER_SITE_URL` / `OPENROUTER_SITE_NAME`. These are OpenRouter's
leaderboard attribution fields and carry no personal data. Change or blank them
in `.env` if you would rather not appear.

## 6. Dependency posture

`npm audit` reports **0 vulnerabilities** as shipped. Two decisions got it there
and are worth keeping:

* `@huggingface/transformers` (v3) instead of `@xenova/transformers` (v2) — v2
  pulls `onnx-proto` → `protobufjs`, which carries a critical arbitrary-code-
  execution advisory. The v2 import remains as a runtime fallback only.
* An npm `overrides` entry pinning `sharp` to `^0.35.3` across the whole tree,
  because transformers.js pins an older sharp that carries the libvips CVEs.

Re-check after any dependency change:

```bash
npm audit
npm run smoke     # 14 end-to-end checks; exits non-zero on failure
```

## 7. Reporting

Security concerns to **[ai@ionity.today](mailto:ai@ionity.today)** or
**[johan@ionity.today](mailto:johan@ionity.today)**.

Under Policy 986 AED, self-reporting of misuse or accidental disclosure is
welcomed and leads to reduced or waived remedy. Whistleblower reports on any
subject are received in confidence; where a matter falls outside Ionity's remit
we refer to the appropriate authority.

---

```
Ɛi3   * Building Tomorrow, Today. *   Ɛi3
Anything is Possible with God.
(c) 2018-2026 Antwerp Designs | Ionity (Pty) Ltd | Policy 986 AED | TM2
```
