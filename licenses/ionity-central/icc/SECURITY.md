# Security Policy — Ionity Control Center

Governance: **Policy 986 AED** · Author: Johan Wilhelm van Antwerp · Ionity (Pty) Ltd

## Reporting

Report privately to **johan@ionity.today** or **info@ionity.today**.
Please do not open a public issue for a security matter.

Include: affected version, platform, reproduction steps, and impact.
Acknowledgement within 72 hours; a fix or mitigation plan within 14 days for
anything exploitable.

## Threat model — what ICC actually defends

ICC runs with Administrator/root and speaks to hardware. Being precise about
what that does and does not protect matters more than a reassuring paragraph.

### Defended

| Threat | Control |
|---|---|
| A web page you have open POSTing to `localhost` to spin your fans | Per-session token required on every mutating route; safe routes are read-only |
| ICC being reachable from the LAN by accident | Binds `127.0.0.1`; refuses any other interface without `ICC_ALLOW_LAN=1` |
| Telemetry leaking to a vendor | No egress. Provider calls happen only for an explicit Copilot question |
| The LLM being talked into destructive action | Whitelisted actions only, ranges clamped, destructive ones require confirmation. No shell, no filesystem, no unvalidated parameters |
| Path traversal through the static server or memory routes | Both resolve and reject anything escaping their root |
| Credentials in logs | Scrubbed from log lines and from provider error bodies before they are stored |
| Credentials committed by accident | `.gitignore` excludes `*.enc`, `settings.json`, `.env`; the vault lives outside the repo |
| Command injection via model names | Shell metacharacters rejected before any subprocess call |

### NOT defended — stated plainly

| Gap | Why |
|---|---|
| **An attacker with code execution as your user** | The sealed credential file is machine-bound, so the key material is derivable locally. It defeats casual inspection and accidental commits, nothing more. Use the OS keyring (`pip install keyring`) for real protection |
| **A malicious OpenRGB SDK server on 6742** | ICC trusts whatever is listening on that loopback port |
| **Supply chain of optional packages** | If you install RapidOCR, Playwright or `keyring`, you inherit their trees. The mandatory core has none |
| **Physical thermal risk** | Direct PWM control can be set to values that damage hardware. ICC clamps ranges and holds a pump floor, but the operator owns the outcome |

## Data handling

| Data | Location | Leaves the machine? |
|---|---|---|
| Hardware telemetry | in-memory ring buffer | never |
| Settings | `~/.ionity/icc/settings.json` | never |
| API keys | OS keyring, or `~/.ionity/icc/keys.enc` | never |
| RAG corpus | `memory/` in the repo | only if you push the repo |
| OCR captures | `~/.ionity/icc/captures/` | never |
| Copilot questions | — | **yes**, to the selected provider |

Free-tier caveat worth repeating: Google may use free-tier Gemini prompts for
product improvement. Keep proprietary AEDI telemetry on the local runtime.

## Supported versions

| Version | Supported |
|---|---|
| 1.0.x | ✅ |
| FANZi IO-nity 2.x | superseded by ICC |
| FCC-i 1.x | superseded by ICC |

---
© 2018–2026 Antwerp Designs | Ionity (Pty) Ltd · Policy 986 AED · TM²
