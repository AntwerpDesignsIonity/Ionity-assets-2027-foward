import fs from 'node:fs'
import path from 'node:path'

const REPO_ROOT = process.cwd()
const WIKI_DIR = path.join(REPO_ROOT, 'wiki')
const GH_WIKI_DIR = process.env.GH_WIKI_DIR || ''

const BASE_URL = 'https://antwerpdesignsionity.github.io/Ionity-assets-2027-foward/'
const REPO_URL = 'https://github.com/AntwerpDesignsIonity/Ionity-assets-2027-foward'
const GH_WIKI_URL = `${REPO_URL}/wiki`

const catalog = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'assets.json'), 'utf8'))
const ecosystem = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'metadata', 'ecosystem-registry.json'), 'utf8'))

const COLLECTION_DESCRIPTIONS = {
  brand: 'Canonical Ionity Global & AEDI logos, marks, product marks, swatches, design tokens, music & brand clips.',
  'business-pack': 'Curated 12-folder press & partner kit (logos, marks, favicons, social, team, portfolios, motion, brand system, terminal, vectors, modern formats).',
  licenses: 'Deduplicated licenses, Policy 986 AED, AED 900/990, EULAs, SECURITY.md, PRIVACY.md & CITATION.cff from all public repos.',
  metadata: 'Consolidated manifests, ionity-metadata, Meta-Data-AEDI, org profiles, SEO snippets & ecosystem-registry.json.',
  themes: 'Ionity CSS design system (ionity-css-and-theme), color variables & cross-repo UI themes.',
  'media/images': 'Non-duplicate PNG, JPG, WEBP & AVIF product logos, artwork, banners & screenshots across 35 public repos.',
  'media/vectors': 'Non-duplicate SVG vector graphics, icons & diagrams across public Ionity repos.',
  'media/icons': 'Non-duplicate Windows .ico icons & web favicons across public Ionity apps.',
  'media/motion': 'Non-duplicate GIF, MP4 & WEBM animations and clips.',
  'media/documents': 'Non-duplicate PDF & DOCX standards, guides & specifications.',
  'media/fonts': 'Non-duplicate typography & font files.',
  'Ionity GIF': 'Official animated GIF stickers, WhatsApp/Telegram/Discord packs, emoji sets & Git LFS master archive.',
  '4k Walls': 'High-resolution 4K Ionity wallpapers & desktop backdrops.',
  card: 'Interactive digital business cards, QR codes, signatures & vCards for Johan, Ian, Dennis, Robin & William.',
  derivatives: 'Web-ready PNG, AVIF, PWA, favicon, ICO, poster & social-platform exports.',
  assets: 'Core web media, videos, audio clips & governance texts.',
  ansi: 'ANSI & ASCII terminal art banners, logos & shell scripts.',
  wiki: 'Indexable HTML & Markdown documentation mirroring the GitHub Wiki.',
  archives: 'Packaged media & asset archive bundles.',
  data: 'Official link registries & mirror JSON catalog.',
  process: 'Scope visualisations, briefings & architecture diagrams.',
  'Mario Sounds': 'Retro sound-effect assets.',
  root: 'Top-level portfolios, software standards PDFs, animated cards, banners & icons.',
  rag: 'Public RAG index deliverables: official vector brand marks & icons, 2027 templates (DOCX/PDF), playbooks, Codex Memoria book & illustrations.',
  archive: 'Unique files pulled from the other asset repositories (2026 canonical, JWVA, AEDI general, ionity-assets1, .ionity-assets, founder repo).',
  provenance: 'Machine-readable provenance: source repositories, per-file source→repo path maps and every skipped duplicate.',
}

function fmtBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`
  const units = ['KB', 'MB', 'GB']
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)) - 1, units.length - 1)
  return `${(bytes / 1024 ** (i + 1)).toFixed(i ? 1 : 0)} ${units[i]}`
}

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

const totalSizeStr = fmtBytes(catalog.total_bytes)
const collectionEntries = Object.entries(catalog.collections).sort(([, a], [, b]) => b.count - a.count)
const formatEntries = Object.entries(catalog.formats).sort(([, a], [, b]) => b - a).slice(0, 20)
const licenseAssets = catalog.assets.filter((a) => a.collection === 'licenses').sort((a, b) => a.path.localeCompare(b.path))
const reposSorted = [...ecosystem.repositories].sort((a, b) => a.kind.localeCompare(b.kind) || a.full_name.localeCompare(b.full_name))

const PAGES = [
  {
    slug: 'Home',
    navTitle: 'Home & Overview',
    title: 'Ionity Global (Pty) Ltd — Official Asset & Ecosystem Hub',
    description: 'Overview of Ionity Global (Pty) Ltd / AEDI official public digital asset, license, metadata, theme, and 35-repository ecosystem directory.',
    lead: 'Welcome to the canonical documentation hub for Ionity Global (Pty) Ltd (AEDI). Every verified brand mark, design token, license, metadata manifest, and non-duplicate product asset across 35+ public repositories lives here under Policy 986 AED.',
    htmlBody: () => `
      <div class="callout">
        <strong>Brand Disambiguation:</strong> <em>Ionity</em> here refers exclusively to <strong>Ionity Global (Pty) Ltd / Ionity (Pty) Ltd</strong> (<a href="https://www.ionity.today">www.ionity.today</a> · <a href="https://www.ionity.co.za">www.ionity.co.za</a>) based in Centurion, Gauteng, South Africa. It is <strong>not affiliated</strong> with the European EV-charging company at <code>ionity.com</code>.
      </div>
      <h2>Hub at a Glance</h2>
      <div class="table-scroll">
        <table>
          <thead><tr><th>Metric</th><th>Current Value</th><th>Source</th></tr></thead>
          <tbody>
            <tr><td><strong>Indexed Public Assets</strong></td><td>${catalog.asset_count.toLocaleString()} files (${totalSizeStr})</td><td><a href="../assets.json"><code>assets.json</code></a></td></tr>
            <tr><td><strong>Classified Collections</strong></td><td>${collectionEntries.length} folders</td><td><a href="../#collections">Browse Collections</a></td></tr>
            <tr><td><strong>Public Repos Audited</strong></td><td>${ecosystem.public_repos_audited} repositories (${ecosystem.summary.total_duplicates_skipped.toLocaleString()} exact duplicates skipped)</td><td><a href="Repository-Ecosystem.html">Repository Ecosystem</a></td></tr>
            <tr><td><strong>Consolidated Licenses</strong></td><td>${licenseAssets.length} unique license, policy &amp; security files</td><td><a href="../?col=licenses#catalog">Browse <code>licenses/</code></a></td></tr>
            <tr><td><strong>Digital Business Cards</strong></td><td>5 interactive cards + vCards (Johan, Ian, Dennis, Robin, William)</td><td><a href="../card/">Open <code>card/</code></a></td></tr>
            <tr><td><strong>Master Governance</strong></td><td>Policy 986 AED · License AED 900 · HARDLOCKED AED 990</td><td><a href="Brand-and-Licensing.html">Brand &amp; Licensing</a></td></tr>
          </tbody>
        </table>
      </div>
      <h2>Navigation Map</h2>
      <div class="table-scroll">
        <table>
          <thead><tr><th>Page</th><th>Purpose</th></tr></thead>
          <tbody>
            <tr><td><a href="../"><strong>Interactive Asset Directory</strong></a></td><td>Searchable visual gallery &amp; compact index table with lightbox previews, backdrop switcher &amp; one-click copy.</td></tr>
            <tr><td><a href="../index-assets.html"><strong>Asset Index (All Files)</strong></a></td><td>Every file in the repository (${catalog.asset_count.toLocaleString()}) grouped by collection, searchable &amp; filterable by format.</td></tr>
            <tr><td><a href="../index-navigation.html"><strong>Navigation Hub</strong></a></td><td>Branded navigation page: collections, portals, resources, socials &amp; forks.</td></tr>
            <tr><td><a href="Repository-Ecosystem.html"><strong>Repository Ecosystem</strong></a></td><td>Complete directory of all ${ecosystem.public_repos_audited} public Ionity Global &amp; Ionity-Global repositories consolidated into this hub.</td></tr>
            <tr><td><a href="Asset-Catalog.html"><strong>Asset Catalog &amp; Classifications</strong></a></td><td>Folder-by-folder breakdown, format counts, raw/Pages/LFS URL contracts &amp; JSON schema.</td></tr>
            <tr><td><a href="Brand-and-Licensing.html"><strong>Brand &amp; Licensing</strong></a></td><td>Official color palette, logo usage rules, Policy 986 AED &amp; consolidated license index.</td></tr>
            <tr><td><a href="AI-and-Agent-Access.html"><strong>AI &amp; Agent Access</strong></a></td><td>How AI assistants, MCP tools, and CI pipelines query <code>assets.json</code>, <code>ecosystem-registry.json</code> &amp; <code>llms.txt</code>.</td></tr>
            <tr><td><a href="IoT.html"><strong>IoT &amp; Edge AI Ecosystem</strong></a></td><td>How these assets connect to Ionity Global's Edge AI, AIoT, IO // WAY gateway &amp; industrial IoT hardware.</td></tr>
            <tr><td><a href="SEO-and-Indexing.html"><strong>SEO &amp; Google Indexing</strong></a></td><td>Schema.org <code>@graph</code>, Open Graph, sitemap, crawlers &amp; brand authority setup.</td></tr>
            <tr><td><a href="Official-Links.html"><strong>Official Links &amp; Identity</strong></a></td><td>Verified websites, ORCID <code>0009-0005-7181-0347</code>, GitHub orgs &amp; social channels.</td></tr>
          </tbody>
        </table>
      </div>
      <h2>Citation</h2>
      <pre><code>Ionity Global (Pty) Ltd / AEDI (2026). Official Public Digital Asset, Metadata &amp; License Directory.
Author: Johan Wilhelm van Antwerp (ORCID: 0009-0005-7181-0347).
URL: ${BASE_URL}
Repository: ${REPO_URL}
Governance: Policy 986 AED | Building Tomorrow, Today.</code></pre>
    `,
    mdBody: () => `# Ionity Global (Pty) Ltd — Official Asset & Ecosystem Hub

> **Brand Disambiguation:** *Ionity* here refers exclusively to **Ionity Global (Pty) Ltd / Ionity (Pty) Ltd** (https://www.ionity.today · https://www.ionity.co.za) in Centurion, Gauteng, South Africa. It is **not affiliated** with the European EV-charging company at \`ionity.com\`.

Welcome to the canonical public hub for **Ionity Global (Pty) Ltd / AEDI** — consolidating **${catalog.asset_count.toLocaleString()} indexed files (${totalSizeStr})** across **${collectionEntries.length} classified collections** and **${ecosystem.public_repos_audited} public Ionity repositories** (${ecosystem.summary.total_duplicates_skipped.toLocaleString()} exact duplicates automatically skipped via Git SHA & SHA-256).

## Hub at a Glance

| Resource | Link |
|---|---|
| **Hosted Interactive Directory (GitHub Pages)** | ${BASE_URL} |
| **Indexable HTML Documentation** | ${BASE_URL}wiki/Home.html |
| **GitHub Wiki** | ${GH_WIKI_URL} |
| **Full JSON Catalog (\`${catalog.asset_count.toLocaleString()}\` assets)** | ${BASE_URL}assets.json |
| **35-Repo Ecosystem Provenance** | ${BASE_URL}metadata/ecosystem-registry.json |
| **Digital Business Cards** | ${BASE_URL}card/ |
| **AI Discovery Guide (\`llms.txt\`)** | ${BASE_URL}llms.txt |

## Wiki Guide Map

- [[Index]] - Complete asset index: every file grouped by collection (searchable HTML at index-assets.html)
- [[Navigation]] - Branded navigation hub: collections, portals, resources, socials & forks
- [[Repository-Ecosystem]] - All ${ecosystem.public_repos_audited} public Ionity Global repositories audited & consolidated
- [[Asset-Catalog]] - Full ${collectionEntries.length}-collection folder taxonomy, formats, URLs & \`assets.json\` schema
- [[Brand-and-Licensing]] — Official brand colors, logo rules, Policy 986 AED & ${licenseAssets.length} consolidated licenses
- [[AI-and-Agent-Access]] — Programmatic APIs, \`assets.json\`, \`ecosystem-registry.json\` & \`llms.txt\`
- [[IoT]] — Edge AI, AIoT, IO // WAY gateway & industrial IoT hardware stack
- [[SEO-and-Indexing]] — Schema.org \`@graph\`, Open Graph, XML sitemap & Google brand authority
- [[Official-Links]] — Verified domains, ORCID \`0009-0005-7181-0347\`, GitHub orgs & social profiles

## Citation

\`\`\`text
Ionity Global (Pty) Ltd / AEDI (2026). Official Public Digital Asset, Metadata & License Directory.
Author: Johan Wilhelm van Antwerp (ORCID: 0009-0005-7181-0347).
URL: ${BASE_URL}
Repository: ${REPO_URL}
Governance: Policy 986 AED | Building Tomorrow, Today.
\`\`\`
`,
  },

  {
    slug: 'Repository-Ecosystem',
    navTitle: 'Repository Ecosystem',
    title: 'Ionity Global — Public Repository Ecosystem Registry',
    description: `Complete directory of all ${ecosystem.public_repos_audited} public Ionity Global (Pty) Ltd and Ionity-Global repositories consolidated into the master asset hub.`,
    lead: `Every public Ionity Global & Ionity-Global repository was audited using deterministic Git blob SHA and SHA-256 content hashing. ${ecosystem.summary.imported_unique_files} unique non-duplicate licenses, metadata manifests, CSS themes, and media assets were consolidated per classification while ${ecosystem.summary.total_duplicates_skipped.toLocaleString()} exact duplicates were cleanly omitted.`,
    htmlBody: () => `
      <div class="callout">
        <strong>Privacy &amp; Provenance Guarantee:</strong> Only <strong>public</strong> Ionity-owned repositories were scanned. Private repositories and third-party upstream forks are strictly excluded. Full machine-readable provenance lives in <a href="../metadata/ecosystem-registry.json"><code>metadata/ecosystem-registry.json</code></a>.
      </div>
      <h2>All ${reposSorted.length} Audited Public Repositories</h2>
      <div class="table-scroll">
        <table>
          <thead><tr><th>Repository</th><th>Role</th><th>Unique Files Imported</th><th>Duplicates Skipped</th><th>Description</th></tr></thead>
          <tbody>
            ${reposSorted.map((r) => `
              <tr>
                <td><a href="${esc(r.url)}" target="_blank" rel="noreferrer"><strong>${esc(r.full_name)}</strong></a><br><a href="../?q=${encodeURIComponent(r.slug)}#catalog">Filter assets →</a></td>
                <td><code>${esc(r.kind)}</code></td>
                <td>${r.imported_files.length} (${fmtBytes(r.imported_bytes)})</td>
                <td>${r.deduplicated_files}</td>
                <td>${esc(r.description || 'Ionity Global public repository')}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `,
    mdBody: () => `# Ionity Global — Public Repository Ecosystem Registry

Every **public** Ionity-owned repository across \`Ionity-Global-Pty-Ltd\` and \`Ionity-Global\` was audited via Git blob SHA and SHA-256 content hashing (strictly excluding private repos and third-party forks):

- **Public repositories audited:** ${ecosystem.public_repos_audited}
- **Unique non-duplicate files consolidated:** ${ecosystem.summary.imported_unique_files} (${fmtBytes(ecosystem.summary.imported_bytes)})
- **Exact duplicates skipped:** ${ecosystem.summary.total_duplicates_skipped.toLocaleString()}
- **Machine-readable manifest:** [\`metadata/ecosystem-registry.json\`](${BASE_URL}metadata/ecosystem-registry.json)

| Repository | Role | Unique Imported | Duplicates Skipped | Description |
|---|---|---|---|---|
${reposSorted.map((r) => `| [${r.full_name}](${r.url}) | \`${r.kind}\` | ${r.imported_files.length} (${fmtBytes(r.imported_bytes)}) | ${r.deduplicated_files} | ${(r.description || 'Ionity Global public repository').replace(/\|/g, '\\|')} |`).join('\n')}
`,
  },

  {
    slug: 'Asset-Catalog',
    navTitle: 'Asset Catalog & Folders',
    title: 'Asset Catalog & Classification Folder Map',
    description: `Complete classification map of all ${catalog.asset_count.toLocaleString()} indexed files across ${collectionEntries.length} collections in AntwerpDesignsIonity/Ionity-assets-2027-foward.`,
    lead: 'Every asset in this repository is organized into deterministic classification folders and indexed in assets.json with direct GitHub Pages, Raw, Git LFS, and GitHub source URLs.',
    htmlBody: () => `
      <h2>Classified Collections (${collectionEntries.length})</h2>
      <div class="table-scroll">
        <table>
          <thead><tr><th>Classification Folder</th><th>Files</th><th>Total Size</th><th>Purpose</th></tr></thead>
          <tbody>
            ${collectionEntries.map(([col, info]) => `
              <tr>
                <td><a href="../?col=${encodeURIComponent(col)}#catalog"><code>${esc(col === 'root' ? '/' : `${col}/`)}</code></a></td>
                <td>${info.count.toLocaleString()}</td>
                <td>${fmtBytes(info.bytes)}</td>
                <td>${esc(COLLECTION_DESCRIPTIONS[col] || `Assets in ${col}/`)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      <h2>Top File Formats</h2>
      <div class="table-scroll">
        <table>
          <thead><tr><th>Format</th><th>Indexed Files</th><th>Direct Filter</th></tr></thead>
          <tbody>
            ${formatEntries.map(([fmt, count]) => `
              <tr>
                <td><code>.${esc(fmt)}</code></td>
                <td>${count.toLocaleString()}</td>
                <td><a href="../?fmt=${encodeURIComponent(fmt)}#catalog">Browse .${esc(fmt.toUpperCase())} files →</a></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      <h2>Canonical URL Patterns</h2>
      <pre><code># GitHub Pages (CDN-backed, recommended for web embeds &amp; docs)
${BASE_URL}&lt;encoded-path&gt;

# Raw GitHub bytes (standard files &lt;= 100 MB)
https://raw.githubusercontent.com/AntwerpDesignsIonity/Ionity-assets-2027-foward/main/&lt;encoded-path&gt;

# Git LFS direct binary download (files &gt; 100 MB, e.g. Ionity-Stickers-Emojis-ALL.zip)
https://media.githubusercontent.com/media/AntwerpDesignsIonity/Ionity-assets-2027-foward/main/&lt;encoded-path&gt;

# GitHub source view
${REPO_URL}/blob/main/&lt;encoded-path&gt;</code></pre>
      <h2>Regenerating the Index</h2>
      <pre><code>node scripts/generate-catalog.mjs
node scripts/build-wiki.mjs</code></pre>
    `,
    mdBody: () => `# Asset Catalog & Classification Folder Map

Every file in [\`AntwerpDesignsIonity/Ionity-assets-2027-foward\`](${REPO_URL}) is classified and indexed in [\`assets.json\`](${BASE_URL}assets.json) (**${catalog.asset_count.toLocaleString()} files · ${totalSizeStr}**).

## Classified Collections (${collectionEntries.length})

| Classification | Files | Size | Browse Live | Purpose |
|---|---:|---:|---|---|
${collectionEntries.map(([col, info]) => `| \`${col === 'root' ? '/' : `${col}/`}\` | ${info.count.toLocaleString()} | ${fmtBytes(info.bytes)} | [Filter →](${BASE_URL}?col=${encodeURIComponent(col)}#catalog) | ${COLLECTION_DESCRIPTIONS[col] || `Assets in ${col}/`} |`).join('\n')}

## URL Contracts

- **GitHub Pages:** \`${BASE_URL}<encoded-path>\`
- **Raw GitHub:** \`https://raw.githubusercontent.com/AntwerpDesignsIonity/Ionity-assets-2027-foward/main/<encoded-path>\`
- **Git LFS Media (> 100 MB):** \`https://media.githubusercontent.com/media/AntwerpDesignsIonity/Ionity-assets-2027-foward/main/<encoded-path>\`
- **JSON Catalog:** \`${BASE_URL}assets.json\` (schema: \`${BASE_URL}assets.schema.json\`)

## Regenerating

\`\`\`console
node scripts/generate-catalog.mjs
node scripts/build-wiki.mjs
\`\`\`
`,
  },

  {
    slug: 'Brand-and-Licensing',
    navTitle: 'Brand & Licensing',
    title: 'Brand Identity, Design Tokens & Policy 986 AED Licensing',
    description: 'Official Ionity Global (Pty) Ltd / AEDI color palette, logo usage rules, Policy 986 AED, AED 900/990, Apache/MIT/CC license map, and all consolidated license files.',
    lead: 'Policy 986 AED governs all internal and external relations of Ionity Global (Pty) Ltd / AEDI by default. Below are the official visual identity rules, license matrix, and consolidated license documents pulled across all public repositories.',
    htmlBody: () => `
      <h2>Official Brand Colors (Design Tokens v1.1.0)</h2>
      <div class="swatch-row">
        <div class="swatch"><div class="swatch-chip" style="background:#00d2ff"></div><div class="swatch-meta"><strong>#00D2FF</strong><span>Ionity Electric Cyan</span></div></div>
        <div class="swatch"><div class="swatch-chip" style="background:#00d4b8"></div><div class="swatch-meta"><strong>#00D4B8</strong><span>Ionity Accent Teal</span></div></div>
        <div class="swatch"><div class="swatch-chip" style="background:#5746e3"></div><div class="swatch-meta"><strong>#5746E3</strong><span>Ionity Indigo Purple</span></div></div>
        <div class="swatch"><div class="swatch-chip" style="background:#0b0d12"></div><div class="swatch-meta"><strong>#0B0D12</strong><span>Obsidian Surface</span></div></div>
        <div class="swatch"><div class="swatch-chip" style="background:#0d1b2a"></div><div class="swatch-meta"><strong>#0D1B2A</strong><span>Ionity Deep Navy</span></div></div>
      </div>
      <p>Full machine-readable tokens live in <a href="../?col=brand#catalog"><code>brand/tokens/</code></a> and <a href="../?col=themes#catalog"><code>themes/</code></a> (CSS, SCSS, JSON, TypeScript, YAML, GPL).</p>
      <h2>Logo Usage Rules</h2>
      <ul>
        <li>Use official marks from <a href="../?col=brand#catalog"><code>brand/logos/</code></a>, <code>brand/marks/</code>, or <a href="../?col=business-pack#catalog"><code>business-pack/01-logos/</code></a> without recolouring, stretching, rotating, or adding unapproved effects.</li>
        <li>Maintain clear space equal to at least the height of the letter "I" around the mark. Prefer transparent PNG or SVG on dark backgrounds.</li>
        <li>Team business cards and personal signatures identify named individuals and are <strong>not</strong> general-purpose brand marks.</li>
      </ul>
      <h2>Licence Matrix (Policy 986 AED)</h2>
      <div class="table-scroll">
        <table>
          <thead><tr><th>Scope</th><th>Licence</th><th>Coverage</th></tr></thead>
          <tbody>
            <tr><td><strong>Default Governance</strong></td><td><strong>Policy 986 AED &amp; License AED 900</strong></td><td>Master governance policy — All Rights Reserved unless explicitly stated otherwise.</td></tr>
            <tr><td><strong>Hardware &amp; Integrations</strong></td><td><strong>HARDLOCKED v1.13 (AED 990)</strong></td><td>Edge hardware, firmware, SBC/MCU nodes, gateways &amp; proprietary integrations (zero-cost for education/students).</td></tr>
            <tr><td><strong>Directory Site Code</strong></td><td><strong>MIT License</strong></td><td>Asset directory web UI (<code>index.html</code>, <code>styles.css</code>, <code>app.js</code>, <code>scripts/</code>) under root <code>LICENSE</code>.</td></tr>
            <tr><td><strong>Stated Web / Artwork</strong></td><td><strong>Apache-2.0 / CC BY-NC-SA 4.0</strong></td><td>Web illustrations, docs, and media where explicitly marked as Apache-2.0 or CC BY-NC-SA 4.0.</td></tr>
          </tbody>
        </table>
      </div>
      <h2>Consolidated Licenses &amp; Policies Across All Public Repos (${licenseAssets.length} Unique Files)</h2>
      <div class="table-scroll">
        <table>
          <thead><tr><th>Path in Hub</th><th>Size</th><th>Inspect</th></tr></thead>
          <tbody>
            ${licenseAssets.map((a) => `
              <tr>
                <td><code>${esc(a.path)}</code></td>
                <td>${fmtBytes(a.bytes)}</td>
                <td><a href="${esc(a.github_url)}" target="_blank" rel="noreferrer">GitHub ↗</a> · <a href="${esc(a.raw_url)}" target="_blank" rel="noreferrer">Raw</a></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      <h2>Attribution Line</h2>
      <pre><code>© 2018-2026 Antwerp Designs | Ionity Global (Pty) Ltd — All Rights Reserved — TM2 · Policy 986 AED · https://www.ionity.today</code></pre>
    `,
    mdBody: () => `# Brand Identity, Design Tokens & Policy 986 AED Licensing

**Policy 986 AED** governs all internal and external relations of **Ionity Global (Pty) Ltd / AEDI** by default. Current published terms: https://www.ionity.today/license.html · Enquiries: \`ai@ionity.today\`.

## Official Colours (Design Tokens v1.1.0)

| Token | Hex | Role |
|---|---|---|
| \`--ionity-brand-cyan\` | \`#00D2FF\` | Primary electric cyan |
| \`--ionity-brand-teal\` | \`#00D4B8\` | Secondary teal accent |
| \`--ionity-brand-purple\` | \`#5746E3\` | Brand indigo highlight |
| \`--ionity-surface-bg\` | \`#0B0D12\` | Obsidian dark surface |
| \`--ionity-surface-bg-legacy\` | \`#0D1B2A\` | Deep Ionity navy |

## Licence Matrix

| Scope | Licence |
|---|---|
| Default Governance | **Policy 986 AED** & **License AED 900** (All Rights Reserved) |
| Hardware, Firmware & Gateways | **HARDLOCKED v1.13 (AED 990)** (zero-cost for students/education) |
| Directory UI Code (\`index.html\`, \`app.js\`, \`styles.css\`, \`scripts/\`) | **MIT License** |
| Stated Open Code & Brand Media | **Apache License 2.0** / **CC BY-NC-SA 4.0** where explicitly stated |

## Consolidated Licenses Across All Public Repos (${licenseAssets.length} Unique Files)

Full deduplicated index: [\`licenses/INDEX.md\`](${REPO_URL}/blob/main/licenses/INDEX.md) · [Browse interactively →](${BASE_URL}?col=licenses#catalog)

## Attribution

\`\`\`text
© 2018-2026 Antwerp Designs | Ionity Global (Pty) Ltd — All Rights Reserved — TM2 · Policy 986 AED · https://www.ionity.today
\`\`\`
`,
  },

  {
    slug: 'AI-and-Agent-Access',
    navTitle: 'AI & Agent Access',
    title: 'AI, LLM & Automated Pipeline Access Guide',
    description: 'How AI coding agents, MCP servers, LLMs, and CI/CD pipelines query Ionity Global assets.json, ecosystem-registry.json, JSON Schema, and llms.txt.',
    lead: 'Ionity Assets is machine-readable by design. AI agents, RAG pipelines, and build scripts can discover, verify, and pull any official Ionity Global asset in one HTTP request.',
    htmlBody: () => `
      <h2>Authoritative Machine Endpoints</h2>
      <div class="table-scroll">
        <table>
          <thead><tr><th>Endpoint</th><th>Format</th><th>Use Case</th></tr></thead>
          <tbody>
            <tr><td><a href="../llms.txt"><code>llms.txt</code></a></td><td>Markdown</td><td>First-stop discovery guide for LLMs and autonomous agents.</td></tr>
            <tr><td><a href="../assets.json"><code>assets.json</code></a></td><td>JSON</td><td>Complete index of all ${catalog.asset_count.toLocaleString()} files with paths, collections, categories, sizes &amp; URLs.</td></tr>
            <tr><td><a href="../assets.schema.json"><code>assets.schema.json</code></a></td><td>JSON Schema 2020-12</td><td>Formal validation contract for <code>assets.json</code>.</td></tr>
            <tr><td><a href="../metadata/ecosystem-registry.json"><code>metadata/ecosystem-registry.json</code></a></td><td>JSON</td><td>Full provenance across all ${ecosystem.public_repos_audited} public Ionity repositories &amp; deduplication counts.</td></tr>
            <tr><td><a href="../sitemap.xml"><code>sitemap.xml</code></a></td><td>XML</td><td>Crawler index of every public HTML page, catalog, card, and documentation route.</td></tr>
          </tbody>
        </table>
      </div>
      <h2>Quick Recipes</h2>
      <h3>JavaScript / Node.js — Find Official SVG Logos</h3>
      <pre><code>const res = await fetch('${BASE_URL}assets.json');
const catalog = await res.json();
const svgLogos = catalog.assets.filter(a =&gt; a.collection === 'brand' &amp;&amp; a.format === 'svg');
console.log(svgLogos.map(a =&gt; ({ name: a.name, url: a.pages_url })));</code></pre>
      <h3>Python — Query Consolidated Licenses</h3>
      <pre><code>import urllib.request, json
data = json.loads(urllib.request.urlopen('${BASE_URL}assets.json').read())
licenses = [a for a in data['assets'] if a['collection'] == 'licenses']
print(f"Found {len(licenses)} unique license/policy files")</code></pre>
      <h3>curl + jq — List Top Collections</h3>
      <pre><code>curl -s '${BASE_URL}assets.json' | jq '.collections | to_entries | map({collection: .key, files: .value.count})'</code></pre>
    `,
    mdBody: () => `# AI, LLM & Automated Pipeline Access Guide

## Machine-Readable Endpoints

| Endpoint | URL |
|---|---|
| AI Entry Point (\`llms.txt\`) | ${BASE_URL}llms.txt |
| Complete Catalog (\`assets.json\`) | ${BASE_URL}assets.json |
| JSON Schema 2020-12 | ${BASE_URL}assets.schema.json |
| 35-Repo Provenance Manifest | ${BASE_URL}metadata/ecosystem-registry.json |
| XML Sitemap | ${BASE_URL}sitemap.xml |

## JavaScript Example

\`\`\`js
const catalog = await fetch('${BASE_URL}assets.json').then(r => r.json());
const svgLogos = catalog.assets.filter(a => a.collection === 'brand' && a.format === 'svg');
console.log(svgLogos.map(a => a.pages_url));
\`\`\`

## curl + jq Example

\`\`\`bash
curl -s '${BASE_URL}assets.json' | jq '.counts'
\`\`\`
`,
  },

  {
    slug: 'IoT',
    navTitle: 'IoT & Edge AI Ecosystem',
    title: 'Ionity Global — Edge AI, AIoT & Industrial IoT Ecosystem',
    description: 'Overview of Ionity Global (Pty) Ltd Edge AI, AIoT, IO // WAY gateway, ESP32/Raspberry Pi/Hailo hardware stack, and related public repositories.',
    lead: 'Ionity Global (Pty) Ltd is a South African Native-AI & Industrial IoT engineering company — building energy-efficient sensor-to-server systems from Centurion, Gauteng for manufacturing, logistics, and heavy industry.',
    htmlBody: () => `
      <h2>Core Capabilities (Sensor → Server)</h2>
      <div class="table-scroll">
        <table>
          <thead><tr><th>Domain</th><th>Scope</th></tr></thead>
          <tbody>
            <tr><td><strong>AIoT &amp; Edge Systems</strong></td><td>Sensing, device fleets, Wi-Fi CSI &amp; mmWave human presence sensing, low-latency control, rugged edge nodes.</td></tr>
            <tr><td><strong>Industrial Telemetry &amp; AI/ML</strong></td><td>Operational data capture (DAQ), predictive maintenance (PdM), condition monitoring (CMS), energy &amp; power-saving units.</td></tr>
            <tr><td><strong>Zero-Trust Industrial Networks</strong></td><td>SCADA integration, digital-twin architectures, secure cloud-to-edge continuity.</td></tr>
            <tr><td><strong>AEDi Native-AI Fabric</strong></td><td>On-premises &amp; hybrid AI agents, MCP orchestration, RAG knowledge systems keeping sensitive operational data in-house.</td></tr>
            <tr><td><strong>Windows &amp; Developer Tooling</strong></td><td>FANZi by Ionity (AI thermal intelligence &amp; fan/RGB studio), ProGramerly, Ionity Control Center (iCC), Ionity Bench, WISP.</td></tr>
          </tbody>
        </table>
      </div>
      <h2>Hardware Stack</h2>
      <div class="table-scroll">
        <table>
          <thead><tr><th>Layer</th><th>Typical Platforms</th></tr></thead>
          <tbody>
            <tr><td><strong>Sense &amp; Control</strong></td><td>ESP32 / ESP32-S3 MCUs, Raspberry Pi Pico 2W, 24 GHz mmWave &amp; Wi-Fi CSI presence sensors</td></tr>
            <tr><td><strong>Edge Compute</strong></td><td>Raspberry Pi, Hailo AI accelerators, UNIHIKER K10 edge nodes, rugged industrial nodes</td></tr>
            <tr><td><strong>Gateways</strong></td><td>IO // WAY Gateway (<a href="https://www.ionity.today/gateway.html" target="_blank" rel="noreferrer">ionity.today/gateway.html</a>), PicoLink</td></tr>
            <tr><td><strong>Server &amp; Cloud</strong></td><td>Local GPU edge servers, Azure &amp; Google Cloud data lakes</td></tr>
          </tbody>
        </table>
      </div>
      <p>Hardware, firmware, and proprietary integrations are governed by the <strong>HARDLOCKED v1.13 (AED 990)</strong> license under <a href="Brand-and-Licensing.html">Policy 986 AED</a>. See <a href="Repository-Ecosystem.html">Repository Ecosystem</a> for all public IoT &amp; software repositories.</p>
    `,
    mdBody: () => `# Ionity Global — Edge AI, AIoT & Industrial IoT Ecosystem

Ionity Global (Pty) Ltd builds **energy-efficient Edge AI, secure industrial IoT, digital twins, and Native-AI software** engineered in Centurion, Gauteng, South Africa.

## Sensor → Server Architecture

| Layer | Platforms & Capabilities |
|---|---|
| **Sense & Control** | ESP32 / ESP32-S3, Raspberry Pi Pico 2W, 24 GHz mmWave + Wi-Fi CSI sensing |
| **Edge Compute** | Raspberry Pi, Hailo accelerators, UNIHIKER K10 (\`ionity-k10-edge\`), \`Ionity-EDGE-VIEW\` |
| **Gateways** | **IO // WAY** Gateway (https://www.ionity.today/gateway.html), \`picolink\` |
| **AI & Software** | **AEDi** AI fabric (Agents + MCP + RAG), **FANZi by Ionity**, **ProGramerly**, **Ionity Central**, **MojaMind** |

All hardware, firmware & integrations are governed by **HARDLOCKED v1.13 (AED 990)** under [[Brand-and-Licensing]] (Policy 986 AED).
`,
  },

  {
    slug: 'SEO-and-Indexing',
    navTitle: 'SEO & Google Indexing',
    title: 'SEO, Schema.org Structured Data & Google Brand Authority',
    description: 'Complete SEO architecture for Ionity Global (Pty) Ltd — Schema.org @graph, Open Graph, XML sitemap, crawlers, GitHub topics, and Google brand disambiguation.',
    lead: 'This hub is engineered for maximum organic discoverability on Google, Bing, and AI search engines while cleanly disambiguating Ionity Global (Pty) Ltd (ionity.today / ionity.co.za) from unrelated brands.',
    htmlBody: () => `
      <h2>Implemented SEO &amp; Brand Authority Signals</h2>
      <div class="table-scroll">
        <table>
          <thead><tr><th>Signal</th><th>Location</th><th>SEO Benefit</th></tr></thead>
          <tbody>
            <tr><td><strong>Schema.org <code>@graph</code> JSON-LD</strong></td><td><code>index.html</code> &amp; all <code>wiki/*.html</code></td><td>Links <code>Organization</code>, <code>Person</code> (ORCID), <code>WebSite</code> (<code>SearchAction</code>), <code>DataCatalog</code>, <code>Dataset</code>, <code>FAQPage</code> &amp; <code>BreadcrumbList</code> into Google's Knowledge Graph.</td></tr>
            <tr><td><strong>Indexable Static HTML Wiki</strong></td><td><code>wiki/*.html</code> (8 pages)</td><td>Zero-JS semantic HTML pages rich in Ionity Global, AEDI, South Africa, and product keywords (GitHub Wiki is <code>noindex</code> on many crawlers; Pages HTML is 100% indexed!).</td></tr>
            <tr><td><strong>Open Graph &amp; Twitter Cards</strong></td><td>All HTML pages + <code>card/</code></td><td>High-CTR branded social cards using official <code>Ionity_Banner.png</code> &amp; digital card previews.</td></tr>
            <tr><td><strong>Crawler &amp; Discovery Files</strong></td><td><code>sitemap.xml</code>, <code>robots.txt</code>, <code>llms.txt</code>, <code>humans.txt</code>, <code>.well-known/security.txt</code>, <code>site.webmanifest</code></td><td>Explicitly welcomes Googlebot, Googlebot-Image, Bingbot, GPTBot, ClaudeBot, PerplexityBot &amp; Google-Extended.</td></tr>
            <tr><td><strong>35-Repo Cross-Link Network</strong></td><td><a href="Repository-Ecosystem.html"><code>wiki/Repository-Ecosystem.html</code></a></td><td>Strong semantic entity graph connecting FANZi, ProGramerly, Book of Code, WISP, MojaMind, IoT repos &amp; websites back to Ionity Global (Pty) Ltd.</td></tr>
            <tr><td><strong>GitHub Repository Topics</strong></td><td><code>AntwerpDesignsIonity/Ionity-assets-2027-foward</code></td><td>Curated public topics boost both GitHub search ranking and Google's repository snippets.</td></tr>
          </tbody>
        </table>
      </div>
      <h2>Recommended Google Search Console Actions</h2>
      <ol>
        <li>In <strong>Google Search Console</strong>, add the property <code>${BASE_URL}</code> (HTML tag or meta verification) and submit <code>${BASE_URL}sitemap.xml</code>.</li>
        <li>Link <code>${BASE_URL}</code> from the footer/press links of <code>https://www.ionity.today</code> and <code>https://www.ionity.co.za</code> to create strong bidirectional domain authority.</li>
        <li>Keep <code>sameAs</code> URLs synchronized across <code>ionity.today</code>, <code>ionity.co.za</code>, LinkedIn, YouTube, ORCID, and this hub so Google merges all signals into one unified <strong>Ionity Global (Pty) Ltd</strong> Knowledge Panel.</li>
      </ol>
    `,
    mdBody: () => `# SEO, Schema.org Structured Data & Google Brand Authority

This hub is architected to maximize **Ionity Global (Pty) Ltd / AEDI** visibility on Google Search, Google Images, Bing, and AI answer engines while clearly disambiguating \`ionity.today\` / \`ionity.co.za\` from \`ionity.com\`.

## Implemented Signals

- **Rich Schema.org \`@graph\` JSON-LD:** \`Organization\` + \`Person\` (ORCID \`0009-0005-7181-0347\`) + \`WebSite\` (\`SearchAction\`) + \`DataCatalog\` + \`Dataset\` + \`FAQPage\` + \`BreadcrumbList\` + \`TechArticle\` across all HTML pages.
- **Full Open Graph & Twitter/X Cards** + geo metadata (\`ZA-GP\`, Centurion, Gauteng, South Africa).
- **Complete Discovery Suite:** [\`sitemap.xml\`](${BASE_URL}sitemap.xml), [\`robots.txt\`](${BASE_URL}robots.txt), [\`llms.txt\`](${BASE_URL}llms.txt), [\`humans.txt\`](${BASE_URL}humans.txt), [\`.well-known/security.txt\`](${BASE_URL}.well-known/security.txt), [\`site.webmanifest\`](${BASE_URL}site.webmanifest).
- **Indexable HTML Wiki** mirroring the GitHub Wiki so every guide and all 35 public repositories are fully crawlable by Googlebot.
- **GitHub Repository Topics** configured on \`AntwerpDesignsIonity/Ionity-assets-2027-foward\`.

## Next Step in Google Search Console

Submit \`${BASE_URL}sitemap.xml\` in Google Search Console and link this hub from \`www.ionity.today\` and \`www.ionity.co.za\` for bidirectional domain authority.
`,
  },

  {
    slug: 'Official-Links',
    navTitle: 'Official Links & Contacts',
    title: 'Official Links, Verified Identity & Digital Cards',
    description: 'Verified official links, websites, ORCID 0009-0005-7181-0347, GitHub organizations, digital business cards, and social profiles for Ionity Global (Pty) Ltd and Johan Wilhelm van Antwerp.',
    lead: 'Verified canonical links for Ionity Global (Pty) Ltd, AEDI, and Founder Johan Wilhelm van Antwerp. Machine-readable registries also live in ionity-links.json and data/links/.',
    htmlBody: () => `
      <h2>Websites &amp; Hosted Hubs</h2>
      <div class="table-scroll">
        <table>
          <thead><tr><th>Site</th><th>Verified URL</th></tr></thead>
          <tbody>
            <tr><td><strong>Primary Website</strong></td><td><a href="https://www.ionity.today" target="_blank" rel="noreferrer">https://www.ionity.today</a></td></tr>
            <tr><td><strong>South Africa Reference Site</strong></td><td><a href="https://www.ionity.co.za" target="_blank" rel="noreferrer">https://www.ionity.co.za</a></td></tr>
            <tr><td><strong>Master Asset Directory (GitHub Pages)</strong></td><td><a href="${BASE_URL}">${BASE_URL}</a></td></tr>
            <tr><td><strong>Interactive Digital Business Cards</strong></td><td><a href="../card/">Johan</a> · <a href="../card/ian/">Ian</a> · <a href="../card/dennis/">Dennis</a> · <a href="../card/robin/">Robin</a> · <a href="../card/william/">William</a></td></tr>
          </tbody>
        </table>
      </div>
      <h2>GitHub Organizations &amp; Identity</h2>
      <div class="table-scroll">
        <table>
          <thead><tr><th>Profile</th><th>URL</th></tr></thead>
          <tbody>
            <tr><td><strong>Ionity Global (Pty) Ltd (Primary Org)</strong></td><td><a href="https://github.com/Ionity-Global-Pty-Ltd" target="_blank" rel="noreferrer">https://github.com/Ionity-Global-Pty-Ltd</a></td></tr>
            <tr><td><strong>Ionity Global (Ecosystem Org)</strong></td><td><a href="https://github.com/Ionity-Global" target="_blank" rel="noreferrer">https://github.com/Ionity-Global</a></td></tr>
            <tr><td><strong>Antwerp Ecosystem Designs Ionity</strong></td><td><a href="https://github.com/Antwerp-Ecosystem-Designs-Ionity" target="_blank" rel="noreferrer">https://github.com/Antwerp-Ecosystem-Designs-Ionity</a></td></tr>
            <tr><td><strong>Founder GitHub &amp; Sponsors</strong></td><td><a href="https://github.com/AntwerpDesignsIonity" target="_blank" rel="noreferrer">@AntwerpDesignsIonity</a> · <a href="https://github.com/sponsors/AntwerpDesignsIonity" target="_blank" rel="noreferrer">Sponsors</a></td></tr>
            <tr><td><strong>Founder ORCID</strong></td><td><a href="https://orcid.org/0009-0005-7181-0347" target="_blank" rel="noreferrer">0009-0005-7181-0347</a></td></tr>
          </tbody>
        </table>
      </div>
      <h2>Direct Contact &amp; Social</h2>
      <div class="table-scroll">
        <table>
          <thead><tr><th>Channel</th><th>Handle / URL</th></tr></thead>
          <tbody>
            <tr><td><strong>Email</strong></td><td><code>info@ionity.today</code> · <code>ai@ionity.today</code> · <code>johan@ionity.today</code></td></tr>
            <tr><td><strong>Phone</strong></td><td><code>+27 646 999 877</code> (Centurion, Gauteng, South Africa)</td></tr>
            <tr><td><strong>LinkedIn</strong></td><td><a href="https://www.linkedin.com/in/ionity" target="_blank" rel="noreferrer">linkedin.com/in/ionity</a> · <a href="https://www.linkedin.com/in/johanvanantwerp" target="_blank" rel="noreferrer">linkedin.com/in/johanvanantwerp</a></td></tr>
            <tr><td><strong>YouTube</strong></td><td><a href="https://www.youtube.com/@Ionityglobal" target="_blank" rel="noreferrer">youtube.com/@Ionityglobal</a></td></tr>
            <tr><td><strong>X / Bluesky / Stack Overflow</strong></td><td><a href="https://x.com/JohanAntwerp" target="_blank" rel="noreferrer">@JohanAntwerp</a> · <a href="https://bsky.app/profile/antwerpdesigns.bsky.social" target="_blank" rel="noreferrer">Bluesky</a> · <a href="https://stackoverflow.com/users/30675785/johan-wilhelm-van-antwerp" target="_blank" rel="noreferrer">Stack Overflow</a></td></tr>
          </tbody>
        </table>
      </div>
    `,
    mdBody: () => `# Official Links, Verified Identity & Digital Cards

- **Primary Website:** https://www.ionity.today
- **Reference Website:** https://www.ionity.co.za
- **Master Asset Directory:** ${BASE_URL}
- **Digital Business Cards:** [Johan](${BASE_URL}card/) · [Ian](${BASE_URL}card/ian/) · [Dennis](${BASE_URL}card/dennis/) · [Robin](${BASE_URL}card/robin/) · [William](${BASE_URL}card/william/)
- **GitHub Organisations:** [Ionity-Global-Pty-Ltd](https://github.com/Ionity-Global-Pty-Ltd) · [Ionity-Global](https://github.com/Ionity-Global) · [Antwerp-Ecosystem-Designs-Ionity](https://github.com/Antwerp-Ecosystem-Designs-Ionity) · [@AntwerpDesignsIonity](https://github.com/AntwerpDesignsIonity)
- **ORCID:** [0009-0005-7181-0347](https://orcid.org/0009-0005-7181-0347)
- **Contact:** \`info@ionity.today\` · \`ai@ionity.today\` · \`johan@ionity.today\` · \`+27 646 999 877\` (Centurion, Gauteng, South Africa)
- **Social:** [LinkedIn (Ionity)](https://www.linkedin.com/in/ionity) · [LinkedIn (Founder)](https://www.linkedin.com/in/johanvanantwerp) · [YouTube @Ionityglobal](https://www.youtube.com/@Ionityglobal) · [X @JohanAntwerp](https://x.com/JohanAntwerp) · [Bluesky](https://bsky.app/profile/antwerpdesigns.bsky.social) · [Stack Overflow](https://stackoverflow.com/users/30675785/johan-wilhelm-van-antwerp)

> *Ionity* refers exclusively to **Ionity Global (Pty) Ltd** (\`www.ionity.today\` / \`www.ionity.co.za\`) and is **not affiliated** with \`ionity.com\`.
`,
  },

  {
    slug: 'Asset-Index',
    navTitle: 'Asset Index (All Files)',
    title: 'Asset Index \u2014 Every File in the Ionity Assets Repository',
    description: 'Complete searchable index of every file in the unified Ionity Global (Pty) Ltd / AEDI assets repository, grouped by classified collection with direct Pages, raw and GitHub links.',
    lead: 'The complete asset index: every file in the repository, grouped by classified collection. Use the search box and format filter to find any asset; click a filename to open it on GitHub Pages.',
    htmlBody: () => `
      <div class="callout">
        <strong>${catalog.asset_count.toLocaleString()} indexed files</strong> across <strong>${collectionEntries.length} classified collections</strong> (${totalSizeStr} total). Prefer the richer standalone page: <a href="${BASE_URL}index-assets.html">open the full Asset Index</a>.
      </div>
      <h2>Collections</h2>
      <div class="table-scroll"><table>
        <thead><tr><th>Collection</th><th>Files</th><th>Size</th></tr></thead>
        <tbody>
          ${collectionEntries.map(([col, info]) => `<tr><td><a href="${BASE_URL}index-assets.html#g-${col.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}"><code>${esc(col === 'root' ? '/' : col + '/')}</code></a></td><td>${info.count.toLocaleString()}</td><td>${fmtBytes(info.bytes)}</td></tr>`).join('\n          ')}
        </tbody>
      </table></div>
      <h2>All Files</h2>
      <p>See <a href="${BASE_URL}index-assets.html">index-assets.html</a> for the full searchable listing of all ${catalog.asset_count.toLocaleString()} assets, or fetch <a href="../assets.json"><code>assets.json</code></a> for the machine-readable catalog.</p>
    `,
    mdBody: () => `# Asset Index \u2014 Every File in the Ionity Assets Repository

> **${catalog.asset_count.toLocaleString()} indexed files** across **${collectionEntries.length} classified collections** (${totalSizeStr} total).

- **Full searchable index (HTML):** ${BASE_URL}index-assets.html
- **Machine-readable catalog:** ${BASE_URL}assets.json
- **Branded navigation hub:** ${BASE_URL}index-navigation.html

## Collections

| Collection | Files | Size |
|---|---:|---:|
${collectionEntries.map(([col, info]) => `| [${col === 'root' ? '/' : col + '/'}](${BASE_URL}index-assets.html#g-${col.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}) | ${info.count.toLocaleString()} | ${fmtBytes(info.bytes)} |`).join('\n')}

> The complete per-file listing lives in [${BASE_URL}index-assets.html](${BASE_URL}index-assets.html) and is generated from \`assets.json\` by \`node scripts/build-index.mjs\`.
`,
  },

  {
    slug: 'Navigation',
    navTitle: 'Navigation Hub',
    title: 'Navigation Hub \u2014 Ionity Assets',
    description: 'Branded navigation hub for the unified Ionity Global (Pty) Ltd / AEDI assets repository \u2014 jump to any collection, portal, resource, social channel or fork.',
    lead: 'One branded page to reach everything in the Ionity assets ecosystem: collections, documentation, catalogs, cards, official channels and forks.',
    htmlBody: () => `
      <div class="table-scroll"><table>
        <thead><tr><th>Section</th><th>Link</th></tr></thead>
        <tbody>
          <tr><td><strong>Branded Navigation (live)</strong></td><td><a href="${BASE_URL}index-navigation.html">${BASE_URL}index-navigation.html</a></td></tr>
          <tr><td><strong>Asset Index</strong></td><td><a href="${BASE_URL}index-assets.html">${BASE_URL}index-assets.html</a></td></tr>
          <tr><td><strong>Interactive Directory</strong></td><td><a href="${BASE_URL}">${BASE_URL}</a></td></tr>
          <tr><td><strong>Repository</strong></td><td><a href="${REPO_URL}" target="_blank" rel="noreferrer">${REPO_URL}</a></td></tr>
        </tbody>
      </table></div>
      <p>Open the <a href="${BASE_URL}index-navigation.html"><strong>branded Navigation hub</strong></a> for the full card-based map of every collection, portal, resource and fork.</p>
    `,
    mdBody: () => `# Navigation Hub \u2014 Ionity Assets

- **Branded navigation (live):** ${BASE_URL}index-navigation.html
- **Asset index:** ${BASE_URL}index-assets.html
- **Interactive directory:** ${BASE_URL}
- **Repository:** ${REPO_URL}
- **assets.json:** ${BASE_URL}assets.json
`,
  },
]

function renderHtmlPage(page, idx) {
  const canonical = `${BASE_URL}wiki/${page.slug}.html`
  const prev = idx > 0 ? PAGES[idx - 1] : null
  const next = idx < PAGES.length - 1 ? PAGES[idx + 1] : null

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: page.title,
        description: page.description,
        url: canonical,
        dateModified: '2026-12-15',
        inLanguage: 'en-ZA',
        author: {
          '@type': 'Person',
          name: 'Johan Wilhelm van Antwerp',
          url: 'https://orcid.org/0009-0005-7181-0347',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Ionity Global (Pty) Ltd',
          url: 'https://www.ionity.today/',
          logo: {
            '@type': 'ImageObject',
            url: `${BASE_URL}brand/logos/ionity-global-logo-primary.png`,
          },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ionity Global', item: 'https://www.ionity.today/' },
          { '@type': 'ListItem', position: 2, name: 'Ionity Assets Directory', item: BASE_URL },
          { '@type': 'ListItem', position: 3, name: 'Documentation Wiki', item: `${BASE_URL}wiki/Home.html` },
          { '@type': 'ListItem', position: 4, name: page.navTitle, item: canonical },
        ],
      },
    ],
  }

  return `<!doctype html>
<html lang="en-ZA">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${esc(page.title)} | Ionity Global Assets Wiki</title>
    <meta name="description" content="${esc(page.description)}">
    <meta name="author" content="Johan Wilhelm van Antwerp — Ionity Global (Pty) Ltd">
    <meta name="robots" content="index, follow, max-image-preview:large">
    <meta name="theme-color" content="#0b0d12">
    <link rel="canonical" href="${canonical}">
    <link rel="icon" href="../ionity_logo.ico">
    <meta property="og:type" content="article">
    <meta property="og:site_name" content="Ionity Global (Pty) Ltd — Official Assets">
    <meta property="og:title" content="${esc(page.title)}">
    <meta property="og:description" content="${esc(page.description)}">
    <meta property="og:url" content="${canonical}">
    <meta property="og:image" content="${BASE_URL}Ionity_Banner.png">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(page.title)}">
    <meta name="twitter:description" content="${esc(page.description)}">
    <meta name="twitter:image" content="${BASE_URL}Ionity_Banner.png">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Syne:wght@600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="wiki.css">
    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  </head>
  <body>
    <div class="brand-accent-bar" aria-hidden="true"></div>
    <header class="masthead">
      <a class="brand" href="../" aria-label="Ionity Assets Directory">
        <img src="../Ionity_Global_Pty_LTD_Transparrent_optimized_1000.png" alt="Ionity Global (Pty) Ltd">
        <span class="brand-badge">Wiki Hub</span>
      </a>
      <nav aria-label="Primary navigation">
        <a href="../">Asset Directory</a>
        <a href="../#collections">Collections</a>
        <a href="Repository-Ecosystem.html"${page.slug === 'Repository-Ecosystem' ? ' class="nav-active"' : ''}>Ecosystem</a>
        <a href="Home.html"${page.slug === 'Home' ? ' class="nav-active"' : ''}>Wiki Docs</a>
        <a href="../card/">Digital Cards</a>
        <a href="${GH_WIKI_URL}/${page.slug}" target="_blank" rel="noreferrer">GitHub Wiki</a>
        <a class="github-link" href="${REPO_URL}" target="_blank" rel="noreferrer">GitHub ↗</a>
      </nav>
    </header>

    <div class="wiki-shell">
      <aside class="wiki-sidebar" aria-label="Documentation navigation">
        <p class="sidebar-heading">Documentation Guides</p>
        <ul class="sidebar-nav">
          ${PAGES.map((p) => `<li><a href="${p.slug}.html"${p.slug === page.slug ? ' class="active" aria-current="page"' : ''}>${esc(p.navTitle)}</a></li>`).join('\n          ')}
        </ul>
        <hr class="sidebar-divider">
        <p class="sidebar-heading">Direct Portals</p>
        <div class="sidebar-quick">
          <a href="../">← Interactive Asset Directory</a>
          <a href="../?col=licenses#catalog">Licenses &amp; Policy (${licenseAssets.length})</a>
          <a href="../?col=metadata#catalog">Metadata &amp; SEO</a>
          <a href="../?col=themes#catalog">CSS Themes &amp; Tokens</a>
          <a href="../card/">Digital Business Cards ↗</a>
          <a href="../assets.json">assets.json (Machine API)</a>
          <a href="../metadata/ecosystem-registry.json">ecosystem-registry.json</a>
          <a href="${GH_WIKI_URL}" target="_blank" rel="noreferrer">GitHub Wiki Mirror ↗</a>
        </div>
      </aside>

      <main class="wiki-article">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="../">Ionity Assets</a>
          <span aria-hidden="true">/</span>
          <a href="Home.html">Wiki</a>
          <span aria-hidden="true">/</span>
          <span>${esc(page.navTitle)}</span>
        </nav>

        <h1>${esc(page.title)}</h1>
        <p class="wiki-lead">${esc(page.lead)}</p>
        ${page.htmlBody()}

        <nav class="pager" aria-label="Pagination">
          ${prev ? `<a href="${prev.slug}.html"><span>← Previous</span><strong>${esc(prev.navTitle)}</strong></a>` : '<div></div>'}
          ${next ? `<a class="next" href="${next.slug}.html"><span>Next →</span><strong>${esc(next.navTitle)}</strong></a>` : '<div></div>'}
        </nav>
      </main>
    </div>

    <footer>
      © 2018–2026 Antwerp Designs | Ionity Global (Pty) Ltd — All Rights Reserved — TM2 ·
      <a href="Brand-and-Licensing.html">Policy 986 AED</a> ·
      <a href="https://www.ionity.today" target="_blank" rel="noreferrer">ionity.today</a> ·
      <a href="https://www.ionity.co.za" target="_blank" rel="noreferrer">ionity.co.za</a> ·
      Not affiliated with ionity.com.
    </footer>
  </body>
</html>
`
}

fs.mkdirSync(WIKI_DIR, { recursive: true })

for (let i = 0; i < PAGES.length; i++) {
  const p = PAGES[i]
  const md = `${p.mdBody().trim()}\n\n---\n*Ionity Global (Pty) Ltd · AEDI · Policy 986 AED · (c) 2018–2026 Antwerp Designs — All Rights Reserved — TM2 · [Hosted Directory](${BASE_URL}) · Not affiliated with ionity.com.*\n`
  fs.writeFileSync(path.join(WIKI_DIR, `${p.slug}.md`), md)
  fs.writeFileSync(path.join(WIKI_DIR, `${p.slug}.html`), renderHtmlPage(p, i))
  if (GH_WIKI_DIR && fs.existsSync(GH_WIKI_DIR)) {
    fs.writeFileSync(path.join(GH_WIKI_DIR, `${p.slug}.md`), md)
  }
}

// Write wiki/index.html redirect + wiki/README.md
fs.writeFileSync(
  path.join(WIKI_DIR, 'index.html'),
  `<!doctype html><html lang="en-ZA"><head><meta charset="UTF-8"><title>Ionity Global — Documentation Wiki</title><link rel="canonical" href="${BASE_URL}wiki/Home.html"><meta http-equiv="refresh" content="0; url=Home.html"><meta name="robots" content="noindex"></head><body><a href="Home.html">Ionity Global — Documentation Wiki</a></body></html>\n`,
)

fs.writeFileSync(
  path.join(WIKI_DIR, 'README.md'),
  `# Ionity Global Assets Documentation Wiki\n\nBrowse the styled HTML hub at ${BASE_URL}wiki/Home.html or the GitHub Wiki at ${GH_WIKI_URL}.\n\n${PAGES.map((p) => `- [${p.navTitle}](${p.slug}.md) ([HTML](${BASE_URL}wiki/${p.slug}.html))`).join('\n')}\n`,
)

// Sync GitHub Wiki _Sidebar.md & _Footer.md + clean obsolete old pages if GH_WIKI_DIR is set
if (GH_WIKI_DIR && fs.existsSync(GH_WIKI_DIR)) {
  const sidebar = `### Ionity Global Assets Hub

- [[Home]]
- [[Index|Asset Index (All Files)]]
- [[Navigation|Navigation Hub]]
- [[Repository-Ecosystem|Repository Ecosystem (${ecosystem.public_repos_audited} Repos)]]
- [[Asset-Catalog|Asset Catalog & Folders]]
- [[Brand-and-Licensing|Brand & Policy 986 AED]]
- [[AI-and-Agent-Access|AI & Agent Access]]
- [[IoT|IoT & Edge AI Ecosystem]]
- [[SEO-and-Indexing|SEO & Google Indexing]]
- [[Official-Links|Official Links & Contacts]]

---

### Live Portals
- [Hosted Assets Directory](${BASE_URL})
- [Indexable HTML Docs](${BASE_URL}wiki/Home.html)
- [Digital Business Cards](${BASE_URL}card/)
- [\`assets.json\` Catalog](${BASE_URL}assets.json)
- [\`ecosystem-registry.json\`](${BASE_URL}metadata/ecosystem-registry.json)
- [\`llms.txt\`](${BASE_URL}llms.txt)
- [ionity.today](https://www.ionity.today) · [ionity.co.za](https://www.ionity.co.za)
`
  const footer = `Ionity Global (Pty) Ltd · AEDI · Policy 986 AED · Building Tomorrow, Today. · [Hosted Directory](${BASE_URL}) · [ionity.today](https://www.ionity.today) · Not affiliated with ionity.com.`
  fs.writeFileSync(path.join(GH_WIKI_DIR, '_Sidebar.md'), sidebar)
  fs.writeFileSync(path.join(GH_WIKI_DIR, '_Footer.md'), `${footer}\n`)

  // Keep old wiki slugs redirecting cleanly instead of 404ing external links!
  const redirects = {
    'Using-the-Catalog.md': `# Using the Catalog\n\nThis guide moved to [[Asset-Catalog]] and the interactive [Hosted Assets Directory](${BASE_URL}).\n`,
    'Licensing-and-Attribution.md': `# Licensing and Attribution\n\nThis guide moved to [[Brand-and-Licensing]].\n`,
    'Maintaining-the-Catalog.md': `# Maintaining the Catalog\n\nSee [[Asset-Catalog]] for regeneration commands (\`node scripts/generate-catalog.mjs\` and \`node scripts/build-wiki.mjs\`).\n`,
  }
  for (const [file, body] of Object.entries(redirects)) {
    fs.writeFileSync(path.join(GH_WIKI_DIR, file), body)
  }
  console.log(`Synced ${PAGES.length} wiki pages + _Sidebar.md + _Footer.md + redirects into ${GH_WIKI_DIR}`)
}

console.log(`Built ${PAGES.length} HTML + Markdown documentation pages in ${WIKI_DIR}.`)
