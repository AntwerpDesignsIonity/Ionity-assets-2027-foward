<!--
========================================================================================
AEDI - IONITY GLOBAL - BRAND/ICONS/SPLITZ-TEXT-PROTOCOL
Author: Johan Wilhelm van Antwerp | Ionity Global (Pty) Ltd | AEDI
Version: 0.5.0 | Updated: 2026-12-25 SAST | Governance: Policy 986 AED
(c) 2018-2026 Antwerp Designs | Ionity Global (Pty) Ltd - All Rights Reserved - TM2
Web: https://text.ionity.co.za | https://www.ionity.today | Ref: https://www.ionity.co.za
Classification: PUBLIC | Building Tomorrow, Today.
========================================================================================
-->

# IONITY OFFICIAL — SPLITZ v0.5 · text.ionity.co.za

Context and assets from **https://text.ionity.co.za** — the official **SPLITZ**
unified alphanumeric & 5-set segment protocol: a 1-9 contact-point-only stencil
codec for the 26-letter alphabet and digits, governed by `POLICY-986aed`.

> *Ionity* refers exclusively to **Ionity Global (Pty) Ltd** (ionity.today / ionity.co.za). Not affiliated with ionity.com.

## What SPLITZ is

- **Unified alphanumeric** — one stencil alphabet for letters and digits (no separate sets).
- **Contact-point-only geometry** — curves are never broken; strokes split only at junctions
  (`A` = `/-\\`, `H` = `|-|`, `M` = `|\\/|`, `0`/`O` = `()`, `9` = `c/`, `6` = `/?` …).
- **1-9 cycle, zero floor** — active segments are `1..9`; `10` wraps back to `1`
  (`cycle(n) = ((n-1) % 9) + 1`); `0` (`()`) is the absolute origin; no negatives.
- **Stroke-weight identity** — each letter carries a deterministic stroke-weight value (piece count).
- **5-set coordinate partition `5-5-5-5-6 = 26`** — `ABCDE · FGHIJ · KLMNO · PQRST · UVWXYZ`;
  each character is addressed by a Segment Coordinate `pos,set.` (e.g. `0,d.` for digits).
- **PUA encoding** — `U+E000…U+E062` on top of `U+0020…U+007E`.
- **Hosted MCP tools** — `ionity_segments`, `ionity_encode`, `ionity_decode`, `ionity_cycle`, `ionity_spec`
  at `https://text.ionity.co.za/api/mcp` (streamable-http, stateless POST).

## Endpoints (live)

| Resource | URL |
|---|---|
| Site | https://text.ionity.co.za/ |
| Spec (JSON schema) | https://text.ionity.co.za/ionity.schema.json |
| MCP manifest | https://text.ionity.co.za/ionity.mcp.json |
| MCP endpoint | https://text.ionity.co.za/api/mcp |
| Discovery | https://text.ionity.co.za/.well-known/ionity-text.json |
| Font | https://text.ionity.co.za/packs/SPLITZ-v0.5.ttf |
| Wiki | https://text.ionity.co.za/wiki/ |
| Unified icon pack | https://text.ionity.co.za/unified-icon-pack/ |

## Pack contents (27 files + manifest)

| Path | What |
|---|---|
| `site/index.html` | Landing page — live type, translate & 5-set segment coordinates playground |
| `site/ionity.schema.json` | Full SPLITZ v0.5 spec: set partition, stroke weights, segment coords, stencil map, PUA, cycle rules |
| `site/ionity.mcp.json` | MCP manifest (5 tools, resources, server info) |
| `site/ionity-text.json` | `.well-known` discovery manifest |
| `site/ionity-api.js` | Static API / codec helper (`window.IonityAPI` — browser & Node/Deno/Bun) |
| `site/ionity-static.js` | Static-host shim so `/api/encode` etc. work client-side |
| `site/splitz.css` | `@font-face` for the SPLITZ font + `.splitz` class |
| `site/search.json` | Site search endpoint payload |
| `wiki/index.html` | SPLITZ Wiki — axioms, matrix, glyph reference, MCP, shell dialect, official status |
| `wiki/IONITY-POLICY-986aed-POC.md` | POLICY-986aed POC specification (v0.5) |
| `packs/SPLITZ-v0.5.ttf` | SPLITZ v0.5 stencil font (U+0020–U+007E, PUA U+E000–U+E062) |
| `packs/SPLITZ-v0.5-specimen.png` | Font specimen |
| `icons/` | Unified icon pack — 14 assets: SPLITZ icons (svg/png, dark, maskable, code, phase), node mark, favicon, orbit logo, wordmarks (dark/light), primary logo |
| `manifest.json` | Machine-readable manifest of every file (bytes + sha256) and endpoints |

## Unified icon pack (14)

`ionity-splitz-icon.svg`, `ionity-splitz-icon-dark.svg`, `ionity-splitz-icon-512.png`,
`ionity-splitz-icon-192.png`, `ionity-splitz-icon-128.png`, `ionity-splitz-maskable-512.png`,
`ionity-splitz-code.svg` (5-set coordinate badge), `ionity-splitz-phase.svg` (1-9 cycle emblem),
`ionity-node-mark-transparent.svg`, `ionity-favicon.svg`, `ionity-orbit-logo.svg`,
`ionity-wordmark-transparent-dark.svg`, `ionity-wordmark-transparent-light.svg`,
`ionity-logo-primary-clean.svg`

## Notes

- Snapshotted from the live site on **2026-12-25**; the live host remains canonical.
- `branding/ionity-official-banner.svg` and `branding/ionity-official-lockup-dark.svg` are
  referenced by the live icon-pack page but return **404** on text.ionity.co.za and
  index.ionity.co.za — not included.
- Machine-readable: `manifest.json` (file list, sizes, sha256) · regenerate with
  `node scripts/build-splitz-manifest.mjs`.

---

*© 2018-2026 Antwerp Designs | Ionity Global (Pty) Ltd - All Rights Reserved - TM² • Policy 986 AED • Building Tomorrow, Today.*
