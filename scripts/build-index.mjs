// ----------------------------------------------------------------------------
// Ionity Global (Pty) Ltd - Asset Index + Navigation page generator
// Reads assets.json and writes:
//   wiki/Index.html, wiki/Index.md      -> complete asset INDEX (all files)
//   wiki/Navigation.html, wiki/Navigation.md -> branded navigation hub
//   index-assets.html                   -> branded standalone INDEX page (root)
//   index-navigation.html               -> branded standalone NAVIGATION page (root)
// Run: node scripts/build-index.mjs
// ----------------------------------------------------------------------------
import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const BASE = 'https://antwerpdesignsionity.github.io/Ionity-assets-2027-foward/'
const REPO = 'https://github.com/AntwerpDesignsIonity/Ionity-assets-2027-foward'
const GH_WIKI = `${REPO}/wiki`
const FORKS = [
  ['AntwerpDesignsIonity', 'MAIN / canonical'],
  ['Ionity-Global', 'fork'],
  ['Ionity-Global-Pty-Ltd', 'fork'],
  ['Antwerp-Ecosystem-Designs-Ionity', 'fork'],
]

const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets.json'), 'utf8'))
const assets = catalog.assets

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const fmtBytes = (b) => {
  if (b >= 1e9) return (b / 1e9).toFixed(2) + ' GB'
  if (b >= 1e6) return (b / 1e6).toFixed(1) + ' MB'
  if (b >= 1e3) return (b / 1e3).toFixed(0) + ' KB'
  return b + ' B'
}

// ---- headings / brand metadata ---------------------------------------------
const BRAND = {
  title: 'Ionity Assets \u2014 Index of all assets',
  site: 'Ionity Global (Pty) Ltd \u00b7 AEDI \u00b7 Policy 986 AED',
  logo: 'brand/logos/ionity-global-logo-primary.svg',
  logoFallback: 'Ionity_Global_Pty_LTD_Transparrent_optimized_1000.png',
}

// ---- page shell ------------------------------------------------------------
function shell({ title, description, canonical, body, extraHead = '' }) {
  return `<!doctype html>
<html lang="en-ZA" data-theme="dark">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${esc(title)} | Ionity Global Assets</title>
    <meta name="description" content="${esc(description)}">
    <meta name="author" content="Johan Wilhelm van Antwerp - Ionity Global (Pty) Ltd">
    <meta name="robots" content="index, follow, max-image-preview:large">
    <meta name="theme-color" content="#0b0d12">
    <link rel="canonical" href="${canonical}">
    <link rel="icon" href="${BASE}ionity_logo.ico">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Ionity Global (Pty) Ltd - Official Assets">
    <meta property="og:title" content="${esc(title)}">
    <meta property="og:description" content="${esc(description)}">
    <meta property="og:url" content="${canonical}">
    <meta property="og:image" content="${BASE}Ionity_Banner.png">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(title)}">
    <meta name="twitter:description" content="${esc(description)}">
    <meta name="twitter:image" content="${BASE}Ionity_Banner.png">
    <link rel="stylesheet" href="${BASE}styles.css">
    ${extraHead}
  </head>
  <body>
    <div class="brand-accent-bar" aria-hidden="true"></div>
    <header class="masthead">
      <a class="brand" href="${BASE}index.html" aria-label="Ionity Assets home">
        <img src="${BASE}${BRAND.logo}" alt="Ionity Global (Pty) Ltd" onerror="this.onerror=null;this.src='${BASE}${BRAND.logoFallback}';">
        <span class="brand-badge">Assets Hub</span>
      </a>
      <nav aria-label="Primary navigation">
        <a href="${BASE}index.html#collections">Collections</a>
        <a href="${BASE}index-assets.html">Index</a>
        <a href="${BASE}index-navigation.html">Navigation</a>
        <a href="${BASE}wiki/Home.html">Wiki Docs</a>
        <a href="${BASE}card/">Digital Cards</a>
        <a href="${GH_WIKI}" target="_blank" rel="noreferrer">GH Wiki</a>
        <a class="github-link" href="${REPO}" target="_blank" rel="noreferrer"><span>GitHub</span></a>
      </nav>
    </header>
    ${body}
    <footer class="site-footer container" role="contentinfo">
      <p>Ionity Global (Pty) Ltd &middot; AEDI &middot; Policy 986 AED &middot; (c) 2018-2026 Antwerp Designs - All Rights Reserved - TM2</p>
      <p>
        <a href="${BASE}">Hosted Asset Directory</a> &middot;
        <a href="${BASE}wiki/Home.html">Wiki Docs</a> &middot;
        <a href="${BASE}assets.json">assets.json</a> &middot;
        <a href="${BASE}llms.txt">llms.txt</a> &middot;
        <a href="https://www.ionity.today">ionity.today</a> &middot;
        <a href="https://www.ionity.co.za">ionity.co.za</a> &middot;
        Not affiliated with ionity.com.
      </p>
    </footer>
  </body>
</html>
`
}

const STYLE = `
<style>
  .idx-main { max-width: 1240px; margin: 0 auto; padding: 32px 24px 64px; }
  .idx-hero { padding: 36px 0 20px; }
  .idx-hero h1 { margin: 0 0 8px; font-size: clamp(28px, 4vw, 44px); letter-spacing: -0.02em; }
  .idx-hero .lede { color: var(--muted-strong); max-width: 820px; }
  .idx-stats { display: flex; flex-wrap: wrap; gap: 12px; margin: 18px 0 26px; }
  .idx-stat { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 12px 16px; min-width: 130px; }
  .idx-stat b { display: block; font-size: 22px; color: var(--cyan); }
  .idx-stat span { font-size: 12px; color: var(--muted); text-transform: uppercase; letter-spacing: .06em; }
  .idx-tools { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-bottom: 18px; }
  .idx-tools input { flex: 1 1 280px; min-width: 240px; background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 10px 14px; }
  .idx-tools select { background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 10px 12px; }
  .idx-chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 10px 0 22px; }
  .idx-chip { border: 1px solid var(--border); background: var(--surface); border-radius: 999px; padding: 6px 12px; font-size: 13px; cursor: pointer; color: var(--ink); text-decoration: none; }
  .idx-chip:hover { border-color: var(--cyan); }
  .idx-chip.active { background: var(--cyan-soft); border-color: var(--cyan); color: var(--cyan); }
  .idx-section { margin: 34px 0 10px; }
  .idx-section h2 { font-size: 20px; margin: 0 0 4px; display: flex; align-items: baseline; gap: 10px; }
  .idx-section h2 span { font-size: 13px; color: var(--muted); font-weight: 400; }
  .idx-table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
  .idx-table th { text-align: left; padding: 8px 10px; border-bottom: 1px solid var(--border-strong); color: var(--muted-strong); font-weight: 600; position: sticky; top: 0; background: var(--bg); }
  .idx-table td { padding: 7px 10px; border-bottom: 1px solid var(--border); vertical-align: top; }
  .idx-table tr:hover td { background: var(--surface-hover); }
  .idx-table a { color: var(--cyan); word-break: break-all; }
  .idx-path { color: var(--muted); font-size: 12px; word-break: break-all; }
  .idx-size { white-space: nowrap; color: var(--muted-strong); }
  .idx-tag { font-size: 11px; padding: 2px 7px; border-radius: 999px; border: 1px solid var(--border); color: var(--muted-strong); white-space: nowrap; }
  .idx-more { margin: 10px 0 0; }
  .idx-more summary { cursor: pointer; color: var(--cyan); font-size: 13px; }
  .idx-more-body { margin-top: 8px; border-left: 2px solid var(--border-strong); padding-left: 8px; }
  .idx-empty { color: var(--muted); padding: 18px 0; }
  .nav-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 14px; margin: 18px 0 26px; }
  .nav-card { display: block; text-decoration: none; color: inherit; background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 16px 18px; transition: .15s; }
  .nav-card:hover { border-color: var(--cyan); transform: translateY(-2px); }
  .nav-card b { display: block; font-size: 15px; margin-bottom: 4px; color: var(--ink); }
  .nav-card span { font-size: 12.5px; color: var(--muted-strong); }
  .nav-card .cnt { display: inline-block; margin-top: 8px; font-size: 11px; color: var(--cyan); border: 1px solid var(--cyan-soft); background: var(--cyan-soft); padding: 2px 8px; border-radius: 999px; }
  .nav-section-title { font-size: 20px; margin: 30px 0 4px; }
  .nav-section-sub { color: var(--muted); margin: 0 0 12px; font-size: 13px; }
  .nav-collection-row { display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; border-bottom: 1px solid var(--border); font-size: 13.5px; text-decoration: none; color: inherit; }
  .nav-collection-row:hover { background: var(--surface-hover); }
  .nav-collection-row b { color: var(--ink); font-weight: 600; }
  .nav-collection-row small { color: var(--muted); margin-left: 10px; font-weight: 400; }
  .nav-collection-row .right { color: var(--muted-strong); white-space: nowrap; }
  .brand-banner { display: flex; gap: 14px; align-items: center; background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 14px 18px; margin: 14px 0 22px; }
  .brand-banner img { height: 42px; width: auto; }
  .brand-banner div { font-size: 13px; color: var(--muted-strong); }
  .brand-banner b { color: var(--ink); }
  @media (max-width: 720px) { .idx-table .idx-hide { display: none; } }
</style>`

// ---- INDEX page ------------------------------------------------------------
function indexHtml() {
  // group assets by collection
  const groups = {}
  for (const a of assets) {
    const c = a.collection || 'root'
    if (!groups[c]) groups[c] = []
    groups[c].push(a)
  }
  const cols = Object.keys(groups).sort((a, b) => (catalog.collections[b]?.count || 0) - (catalog.collections[a]?.count || 0))

  let sec = ''
  let gi = 0
  for (const c of cols) {
    const list = groups[c].sort((a, b) => a.path.localeCompare(b.path))
    const info = catalog.collections[c] || { count: list.length, bytes: 0 }
    const limit = 60
    const rows = list.slice(0, limit).map(rowHtml).join('\n')
    const more = list.length > limit
      ? `<details class="idx-more" data-group="${esc(c)}"><summary>Show all ${list.length} files in <strong>${esc(c === 'root' ? '/' : c + '/')}</strong></summary><div class="idx-more-body"><table class="idx-table"><tbody>${list.slice(limit).map(rowHtml).join('\n')}</tbody></table></div></details>`
      : ''
    sec += `<section class="idx-section" data-group="${esc(c)}" id="g-${esc(c.replace(/[^a-z0-9]+/gi, '-').toLowerCase())}">
      <h2>${esc(c === 'root' ? '/' : c + '/')} <span>${info.count.toLocaleString()} files &middot; ${fmtBytes(info.bytes)}</span></h2>
      <div class="table-scroll"><table class="idx-table">
        <thead><tr><th>File</th><th>Path</th><th class="idx-hide">Format</th><th class="idx-hide">Size</th><th>Links</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div>${more}
    </section>`
    gi++
  }

  const chips = cols.map((c) => `<a class="idx-chip" href="#g-${esc(c.replace(/[^a-z0-9]+/gi, '-').toLowerCase())}" data-chip="${esc(c)}">${esc(c === 'root' ? '/' : c)} <span>${(catalog.collections[c]?.count || 0)}</span></a>`).join('\n')

  const head = `<script type="application/ld+json">
  {"@context":"https://schema.org","@graph":[
    {"@type":"WebPage","name":"Ionity Assets Index","url":"${BASE}index-assets.html","description":"Complete index of ${assets.length.toLocaleString()} Ionity Global (Pty) Ltd / AEDI assets","isPartOf":{"@type":"WebSite","name":"Ionity Global Assets","url":"${BASE}"}},
    {"@type":"BreadcrumbList","itemListElement":[
      {"@type":"ListItem","position":1,"name":"Ionity Global","item":"https://www.ionity.today/"},
      {"@type":"ListItem","position":2,"name":"Ionity Assets","item":"${BASE}"},
      {"@type":"ListItem","position":3,"name":"Asset Index","item":"${BASE}index-assets.html"}
    ]}
  ]}</script>`

  const body = `<main class="idx-main">
    <div class="idx-hero">
      <p class="eyebrow"><span class="pulse-dot" aria-hidden="true"></span> Ionity Global (Pty) Ltd &middot; AEDI &middot; Policy 986 AED</p>
      <h1>Asset Index</h1>
      <p class="lede">Every asset in the unified Ionity Global (Pty) Ltd / AEDI repository &mdash; ${assets.length.toLocaleString()} files across ${cols.length} classified collections. Search, filter and open any file directly.</p>
      <div class="idx-stats">
        <div class="idx-stat"><b>${assets.length.toLocaleString()}</b><span>Indexed files</span></div>
        <div class="idx-stat"><b>${cols.length}</b><span>Collections</span></div>
        <div class="idx-stat"><b>${Object.keys(catalog.formats || {}).length}</b><span>Formats</span></div>
        <div class="idx-stat"><b>${fmtBytes(catalog.total_bytes)}</b><span>Total archive</span></div>
      </div>
    </div>
    <div class="idx-tools">
      <input id="idx-q" type="search" placeholder="Search ${assets.length.toLocaleString()} assets by name, path, format or collection..." aria-label="Search assets">
      <select id="idx-fmt" aria-label="Filter by format"><option value="">All formats</option>${Object.keys(catalog.formats || {}).sort().map((f) => `<option value="${esc(f)}">${esc(f)} (${catalog.formats[f]})</option>`).join('')}</select>
    </div>
    <div class="idx-chips">${chips}</div>
    <div id="idx-empty" class="idx-empty" hidden>No assets match that filter.</div>
    ${sec}
  </main>
  <script>
    (function () {
      const q = document.getElementById('idx-q');
      const fmt = document.getElementById('idx-fmt');
      const empty = document.getElementById('idx-empty');
      const allRows = () => Array.from(document.querySelectorAll('.idx-table tbody tr'));
      const allSections = () => Array.from(document.querySelectorAll('.idx-section'));
      function apply() {
        const term = (q.value || '').toLowerCase().trim();
        const f = fmt.value;
        let shown = 0;
        allSections().forEach((sec) => {
          let secShown = 0;
          sec.querySelectorAll('.idx-table tbody tr').forEach((tr) => {
            const hay = (tr.dataset.hay || '').toLowerCase();
            const okTerm = !term || hay.indexOf(term) !== -1;
            const okFmt = !f || tr.dataset.fmt === f;
            const vis = okTerm && okFmt;
            tr.style.display = vis ? '' : 'none';
            if (vis) { secShown++; shown++; }
          });
          sec.style.display = secShown ? '' : 'none';
        });
        empty.hidden = shown !== 0;
      }
      q.addEventListener('input', apply);
      fmt.addEventListener('change', apply);
      document.querySelectorAll('.idx-chip').forEach((c) => c.addEventListener('click', (e) => {
        // let anchor jump, also clear filters so the group is visible
        q.value = ''; fmt.value = ''; apply();
      }));
      document.querySelectorAll('details.idx-more').forEach((d) => d.addEventListener('toggle', () => {
        // move the hidden rows into the group's table when expanded so search works on them
      }));
    })();
  </script>`

  return shell({
    title: 'Asset Index',
    description: `Complete index of ${assets.length.toLocaleString()} official Ionity Global (Pty) Ltd / AEDI assets across ${cols.length} classified collections - logos, icons, emoji packs, 4K wallpapers, media, templates, licenses and metadata.`,
    canonical: `${BASE}index-assets.html`,
    body,
    extraHead: STYLE + head,
  })
}

function rowHtml(a) {
  const hay = `${a.name} ${a.path} ${a.format} ${a.collection}`
  const gh = a.github_url || `${REPO}/blob/main/${encodeURI(a.path)}`
  return `<tr data-fmt="${esc(a.format)}" data-hay="${esc(hay)}">
    <td><a href="${esc(a.pages_url || gh)}" target="_blank" rel="noreferrer">${esc(a.name)}</a></td>
    <td class="idx-path">${esc(a.path)}</td>
    <td class="idx-hide"><span class="idx-tag">${esc(a.format)}</span></td>
    <td class="idx-hide idx-size">${esc(fmtBytes(a.bytes || 0))}</td>
    <td><a href="${esc(gh)}" target="_blank" rel="noreferrer">GitHub</a> &middot; <a href="${esc(a.raw_url || gh)}" target="_blank" rel="noreferrer">Raw</a></td>
  </tr>`
}

// ---- INDEX markdown --------------------------------------------------------
function indexMd() {
  const groups = {}
  for (const a of assets) (groups[a.collection || 'root'] ||= []).push(a)
  const cols = Object.keys(groups).sort((a, b) => (catalog.collections[b]?.count || 0) - (catalog.collections[a]?.count || 0))
  let s = `# Ionity Assets \u2014 Complete Index\n\n`
  s += `> **${assets.length.toLocaleString()} files** across **${cols.length} classified collections** (${fmtBytes(catalog.total_bytes)} total) \u2014 **Ionity Global (Pty) Ltd / AEDI** \u00b7 Policy 986 AED.\n\n`
  s += `- **Live HTML index:** ${BASE}index-assets.html\n`
  s += `- **Machine-readable catalog:** ${BASE}assets.json\n`
  s += `- **Branded navigation hub:** ${BASE}index-navigation.html\n`
  s += `- **Repository:** ${REPO}\n\n`
  for (const c of cols) {
    const list = groups[c].sort((a, b) => a.path.localeCompare(b.path))
    const info = catalog.collections[c] || { count: list.length, bytes: 0 }
    s += `## ${c === 'root' ? '/' : c + '/'} \u2014 ${info.count.toLocaleString()} files (${fmtBytes(info.bytes)})\n\n`
    s += `| File | Path | Format | Size |\n|---|---|---|---|\n`
    for (const a of list) {
      s += `| [${a.name.replace(/\|/g, '\\|')}](${a.pages_url || a.github_url}) | \`${a.path}\` | ${a.format} | ${fmtBytes(a.bytes || 0)} |\n`
    }
    s += `\n`
  }
  return s
}

// ---- NAVIGATION page -------------------------------------------------------
function navigationHtml() {
  const cols = Object.keys(catalog.collections).sort((a, b) => catalog.collections[b].count - catalog.collections[a].count)
  const COLLECTION_META = {
    brand: ['Brand \u2014 logos, marks, tokens', 'Canonical Ionity Global & AEDI logos, marks, product marks, swatches, design tokens, music & brand clips.'],
    'business-pack': ['Business Pack', '12-folder press & partner kit: logos, marks, favicons, social, team, portfolios, motion, brand system, terminal, vectors, modern formats.'],
    licenses: ['Licenses & Policy 986 AED', 'Policy 986 AED, AED 900/990, EULAs, SECURITY.md, PRIVACY.md, CITATION.cff.'],
    metadata: ['Metadata & Manifests', 'Manifests, ionity-metadata, Meta-Data-AEDI, org profiles, SEO snippets, ecosystem-registry.json.'],
    themes: ['Themes & Design Tokens', 'Ionity CSS design system (ionity-css-and-theme), variables & cross-repo UI themes.'],
    'media/images': ['Media \u2014 Images', 'PNG, JPG, WEBP & AVIF product logos, artwork, banners, screenshots.'],
    'media/vectors': ['Media \u2014 Vectors', 'SVG vector graphics, icons & diagrams.'],
    'media/icons': ['Media \u2014 Icons', 'ICO favicons & Windows/web app icons.'],
    'media/motion': ['Media \u2014 Motion', 'GIF, MP4 & WEBM animations and clips.'],
    'media/documents': ['Media \u2014 Documents', 'PDF & DOCX standards, guides & specifications.'],
    'media/fonts': ['Media \u2014 Fonts', 'Typography & font files.'],
    'Ionity GIF': ['Ionity GIF \u2014 Stickers & Emoji', 'WhatsApp/Telegram/Discord sticker packs, emoji sets, animated GIFs & master archive.'],
    '4k Walls': ['4K Wallpapers', 'High-resolution 4K Ionity wallpapers & desktop backdrops.'],
    card: ['Digital Business Cards', 'Interactive cards, QR codes, signatures & vCards (Johan, Ian, Dennis, Robin, William).'],
    derivatives: ['Derivatives', 'Web-ready PNG, AVIF, PWA, favicon, ICO, poster & social exports.'],
    ansi: ['ANSI & ASCII Art', 'Terminal art banners, logos & shell scripts.'],
    assets: ['Web Assets', 'Core web media, videos, audio clips & governance texts.'],
    archives: ['Archives', 'Packaged media & asset archive bundles.'],
    rag: ['RAG \u00b7 Templates \u00b7 Playbooks', 'Official vector brand marks & icons, 2027 templates (DOCX/PDF), playbooks, Codex Memoria book & illustrations.'],
    archive: ['Archive by Source', 'Unique files pulled from the other asset repositories (2026 canonical, JWVA, AEDI general, ionity-assets1, .ionity-assets, founder repo).'],
    provenance: ['Provenance', 'Source repositories, per-file source\u2192repo path maps and every skipped duplicate.'],
    data: ['Data & Links', 'Official link registries & mirror JSON catalog.'],
    process: ['Process', 'Scope visualisations, briefings & architecture diagrams.'],
    'Mario Sounds': ['Mario Sounds', 'Retro sound-effect assets.'],
    wiki: ['Wiki Documentation', 'Indexable HTML & Markdown documentation mirroring the GitHub Wiki.'],
    root: ['Root Files', 'Top-level portfolios, standards PDFs, animated cards, banners & icons.'],
  }

  const colRows = cols.map((c) => {
    const info = catalog.collections[c]
    const m = COLLECTION_META[c] || [c, '']
    const slug = c.replace(/[^a-z0-9]+/gi, '-').toLowerCase()
    return `<a class="nav-collection-row" href="${BASE}index-assets.html#g-${slug}">
      <span><b>${esc(m[0])}</b><small>${esc(m[1])}</small></span>
      <span class="right">${info.count.toLocaleString()} files &middot; ${fmtBytes(info.bytes)}</span>
    </a>`
  }).join('\n')

  const portals = [
    ['Interactive Asset Directory', `${BASE}`, 'Searchable gallery, previews, one-click copy raw URLs.'],
    ['Asset Index (all files)', `${BASE}index-assets.html`, `${assets.length.toLocaleString()} files, searchable & filterable.`],
    ['Asset Catalog & Taxonomy', `${BASE}wiki/Asset-Catalog.html`, 'Folder taxonomy, formats, URL contracts, JSON schema.'],
    ['Repository Ecosystem', `${BASE}wiki/Repository-Ecosystem.html`, 'All public Ionity repositories audited & linked.'],
    ['Brand & Licensing', `${BASE}wiki/Brand-and-Licensing.html`, 'Brand colours, logo rules, Policy 986 AED, licenses.'],
    ['AI & Agent Access', `${BASE}wiki/AI-and-Agent-Access.html`, 'assets.json, ecosystem-registry.json & llms.txt recipes.'],
    ['IoT & Edge AI Ecosystem', `${BASE}wiki/IoT.html`, 'Edge AI, AIoT, IO // WAY gateway & hardware stack.'],
    ['SEO & Indexing', `${BASE}wiki/SEO-and-Indexing.html`, 'Schema.org @graph, Open Graph, sitemap, crawlers.'],
    ['Official Links & Identity', `${BASE}wiki/Official-Links.html`, 'Verified domains, ORCID, GitHub orgs & socials.'],
    ['Digital Business Cards', `${BASE}card/`, 'Interactive cards, QR codes, signatures & vCards.'],
    ['Machine Catalog assets.json', `${BASE}assets.json`, 'Every asset: path, category, format, bytes, URLs.'],
    ['AI discovery llms.txt', `${BASE}llms.txt`, 'AI/agent discovery guide.'],
    ['Ecosystem provenance', `${BASE}metadata/ecosystem-registry.json`, 'Every source repository and its contributed files.'],
    ['GitHub Repository', REPO, 'Canonical source repository (main).'],
    ['GitHub Wiki', GH_WIKI, 'Community wiki (Markdown).'],
    ['Release: large assets', `${REPO}/releases/tag/assets-2027`, '706 MB sticker & emoji master archive.'],
    ['Fork: Ionity-Global', `https://github.com/Ionity-Global/Ionity-assets-2027-foward`, 'Fork for PR workflow.'],
    ['Fork: Ionity-Global-Pty-Ltd', `https://github.com/Ionity-Global-Pty-Ltd/Ionity-assets-2027-foward`, 'Fork for PR workflow.'],
    ['Fork: Antwerp-Ecosystem-Designs-Ionity', `https://github.com/Antwerp-Ecosystem-Designs-Ionity/Ionity-assets-2027-foward`, 'Fork for PR workflow.'],
    ['ionity.today', 'https://www.ionity.today', 'Official website.'],
    ['ionity.co.za', 'https://www.ionity.co.za', 'Official website (ZA).'],
  ]

  const portalCards = portals.map(([t, u, d]) => `<a class="nav-card" href="${esc(u)}" ${u.startsWith('http') ? 'target="_blank" rel="noreferrer"' : ''}><b>${esc(t)}</b><span>${esc(d)}</span></a>`).join('\n')

  const socials = [
    ['GitHub', 'https://github.com/AntwerpDesignsIonity'],
    ['LinkedIn', 'https://www.linkedin.com/in/ionity'],
    ['ionity.today', 'https://www.ionity.today'],
    ['ionity.co.za', 'https://www.ionity.co.za'],
  ].map(([t, u]) => `<a class="nav-card" href="${u}" target="_blank" rel="noreferrer"><b>${t}</b><span>${u.replace('https://www.', '')}</span></a>`).join('\n')

  const body = `<main class="idx-main">
    <div class="brand-banner">
      <img src="${BASE}${BRAND.logo}" alt="Ionity Global (Pty) Ltd" onerror="this.onerror=null;this.src='${BASE}${BRAND.logoFallback}';">
      <div><b>Ionity Global (Pty) Ltd &middot; AEDI</b><br>Unified Assets Hub 2027 &middot; Policy 986 AED &middot; License AED 900 &middot; Building Tomorrow, Today.</div>
    </div>
    <div class="idx-hero">
      <p class="eyebrow"><span class="pulse-dot" aria-hidden="true"></span> Branded Navigation Hub</p>
      <h1>Navigation</h1>
      <p class="lede">Jump straight to any collection, portal, resource or fork of the Ionity assets ecosystem.  ${assets.length.toLocaleString()} assets &middot; ${cols.length} collections &middot; ${fmtBytes(catalog.total_bytes)}.</p>
    </div>

    <h2 class="nav-section-title">Explore Assets</h2>
    <div class="nav-grid">
      <a class="nav-card" href="${BASE}index-assets.html"><b>Asset Index</b><span>All ${assets.length.toLocaleString()} files, searchable & filterable</span><span class="cnt">${assets.length.toLocaleString()} files</span></a>
      <a class="nav-card" href="${BASE}index.html"><b>Interactive Directory</b><span>Visual gallery with previews</span><span class="cnt">Live</span></a>
      <a class="nav-card" href="${BASE}wiki/Asset-Catalog.html"><b>Asset Catalog</b><span>Taxonomy, formats, URL contracts & schema</span></a>
      <a class="nav-card" href="${BASE}assets.json"><b>assets.json</b><span>Machine-readable catalog of every asset</span></a>
    </div>

    <h2 class="nav-section-title">Collections</h2>
    <p class="nav-section-sub">${cols.length} classified folders \u2014 click a collection to open its index.</p>
    <div class="table-scroll"><div class="nav-collections">${colRows}</div></div>

    <h2 class="nav-section-title">Documentation & Resources</h2>
    <div class="nav-grid">${portalCards}</div>

    <h2 class="nav-section-title">Official Channels</h2>
    <div class="nav-grid">${socials}</div>

    <h2 class="nav-section-title">Forks & Main</h2>
    <div class="nav-grid">
      ${FORKS.map(([o, role]) => `<a class="nav-card" href="https://github.com/${o}/Ionity-assets-2027-foward" target="_blank" rel="noreferrer"><b>${o}</b><span>${role}</span></a>`).join('\n')}
    </div>
  </main>`

  const head = `<script type="application/ld+json">
  {"@context":"https://schema.org","@graph":[
    {"@type":"WebPage","name":"Ionity Assets Navigation","url":"${BASE}index-navigation.html","description":"Branded navigation hub for all Ionity Global (Pty) Ltd / AEDI assets, collections, portals and forks."},
    {"@type":"BreadcrumbList","itemListElement":[
      {"@type":"ListItem","position":1,"name":"Ionity Global","item":"https://www.ionity.today/"},
      {"@type":"ListItem","position":2,"name":"Ionity Assets","item":"${BASE}"},
      {"@type":"ListItem","position":3,"name":"Navigation","item":"${BASE}index-navigation.html"}
    ]}
  ]}</script>`

  return shell({
    title: 'Navigation',
    description: 'Branded navigation hub for the unified Ionity Global (Pty) Ltd / AEDI assets repository - jump to any collection, portal, resource or fork.',
    canonical: `${BASE}index-navigation.html`,
    body,
    extraHead: STYLE + head,
  })
}

function navigationMd() {
  const cols = Object.keys(catalog.collections).sort((a, b) => catalog.collections[b].count - catalog.collections[a].count)
  let s = `# Ionity Assets \u2014 Navigation Hub\n\n`
  s += `> **Ionity Global (Pty) Ltd / AEDI** \u00b7 Unified Assets Hub 2027 \u00b7 Policy 986 AED \u00b7 License AED 900\n\n`
  s += `- **Live branded navigation:** ${BASE}index-navigation.html\n`
  s += `- **Asset index (all files):** ${BASE}index-assets.html\n`
  s += `- **Interactive directory:** ${BASE}\n`
  s += `- **Repository:** ${REPO}\n\n`
  s += `## Explore\n\n| Resource | Link |\n|---|---|\n`
  for (const [t, u] of [
    ['Interactive Asset Directory', BASE],
    ['Asset Index (all files)', `${BASE}index-assets.html`],
    ['Asset Catalog', `${BASE}wiki/Asset-Catalog.html`],
    ['assets.json', `${BASE}assets.json`],
    ['llms.txt', `${BASE}llms.txt`],
    ['Repository Ecosystem', `${BASE}wiki/Repository-Ecosystem.html`],
    ['Brand & Licensing', `${BASE}wiki/Brand-and-Licensing.html`],
    ['AI & Agent Access', `${BASE}wiki/AI-and-Agent-Access.html`],
    ['IoT & Edge AI Ecosystem', `${BASE}wiki/IoT.html`],
    ['SEO & Indexing', `${BASE}wiki/SEO-and-Indexing.html`],
    ['Official Links', `${BASE}wiki/Official-Links.html`],
    ['Digital Business Cards', `${BASE}card/`],
    ['Release: large assets', `${REPO}/releases/tag/assets-2027`],
  ]) s += `| [${t}](${u}) | ${u} |\n`
  s += `\n## Collections (${cols.length})\n\n| Collection | Files | Size |\n|---|---:|---:|\n`
  for (const c of cols) {
    const info = catalog.collections[c]
    s += `| [${c === 'root' ? '/' : c + '/'}](${BASE}index-assets.html#g-${c.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}) | ${info.count.toLocaleString()} | ${fmtBytes(info.bytes)} |\n`
  }
  s += `\n## Forks\n\n| Account | Role |\n|---|---|\n`
  for (const [o, role] of FORKS) s += `| [${o}/Ionity-assets-2027-foward](https://github.com/${o}/Ionity-assets-2027-foward) | ${role} |\n`
  return s
}

// ---- write files -----------------------------------------------------------
const WIKI = path.join(ROOT, 'wiki')
fs.mkdirSync(WIKI, { recursive: true })

// All copies use absolute BASE URLs so they work from any path depth.
fs.writeFileSync(path.join(ROOT, 'index-assets.html'), indexHtml())
fs.writeFileSync(path.join(ROOT, 'index-navigation.html'), navigationHtml())
fs.writeFileSync(path.join(WIKI, 'Asset-Index.html'), indexHtml())
fs.writeFileSync(path.join(WIKI, 'Navigation.html'), navigationHtml())
fs.writeFileSync(path.join(WIKI, 'Asset-Index.md'), indexMd())
fs.writeFileSync(path.join(WIKI, 'Navigation.md'), navigationMd())

console.log('Wrote index-assets.html, index-navigation.html, wiki/Asset-Index.html, wiki/Asset-Index.md, wiki/Navigation.html, wiki/Navigation.md')
