<!--
========================================================================================
AEDI - IONITY GLOBAL - MEDIA/MOTION/AETHER-VISUALS
Author: Johan Wilhelm van Antwerp | Ionity Global (Pty) Ltd | AEDI
Version: 1.0.0 | Updated: 2026-12-25 SAST | Governance: Policy 986 AED
(c) 2018-2026 Antwerp Designs | Ionity Global (Pty) Ltd - All Rights Reserved - TM2
Web: https://www.ionity.today | Ref: https://www.ionity.co.za
Classification: PUBLIC | Building Tomorrow, Today.
========================================================================================
-->

# AETHER Visuals — Animated Backdrop Collection

Two self-contained, dependency-free HTML5 animated backdrops. Each file is a single
`.html` page (no external assets, no build step) — open it in any modern browser and it
fills the viewport. Designed as living brand backgrounds: wall displays, kiosks, stream
overlays, hero backgrounds, presentation loops.

| File | Engine | Title | Size |
|---|---|---|---:|
| [`aether-matrix-v3.html`](aether-matrix-v3.html) | WebGL (GLSL shaders) | AETHER // MATRIX v3 — Chromatic Halftone Wave Backdrop | 18 KB |
| [`aether-neuralia.html`](aether-neuralia.html) | Canvas 2D (true HiDPI) | AETHER // NEURALIA — Ultra-Crisp Free-Floating Backdrop | 35 KB |

## AETHER // MATRIX v3

Chromatic halftone micro-dot matrix with a GPU-accelerated wave engine (GLSL fragment
shader). Iridescent liquid-light sweep, free-floating liquid orbs, aurora interference,
deep plasma caustics and a minimal pearl-glass sweep.

- **Move the mouse** — the wave field follows the cursor.
- **Click / tap** — spawns a shockwave ripple across the dot matrix.
- **Double-click** — cycles the 5 wave modes (also keys `1`–`5`).
- **`F`** — toggles the rounded glass frame.
- **Space** — pulse.
- Requires WebGL (falls back to a short message if unavailable).

## AETHER // NEURALIA

Ultra-crisp HiDPI Canvas 2D backdrop of a free-floating 3D neural manifold with six
sculptural formations that morph automatically every ~16 seconds.

- **Click / tap** — emits a shockwave and nudges the floating core.
- **Double-click** — next formation.
- **Keys `1`–`6`** — jump to a formation directly.
- **Space** — pulse shockwave.
- **`A`** — toggles auto-morph.

## Usage

```html
<!-- as an iframe backdrop -->
<iframe src="aether-neuralia.html" style="position:fixed;inset:0;width:100vw;height:100vh;border:0;z-index:-1"></iframe>

<!-- or open directly at full screen -->
```

## Provenance

Source: `E:\.Gemi\VISUALS\aether-matrix-v3.html` and `E:\.Gemi\VISUALS\aether-neuralia.html`
(added 2026-12-25). Files are byte-identical copies.

---

*© 2018-2026 Antwerp Designs | Ionity Global (Pty) Ltd - All Rights Reserved - TM² • Policy 986 AED • Building Tomorrow, Today. Anything is Possible with God.*
