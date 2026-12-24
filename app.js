/* ============================================================================
 * IONITY GLOBAL (PTY) LTD — OFFICIAL DIGITAL ASSET DIRECTORY APP
 * ============================================================================ */

const $ = (selector, root = document) => root.querySelector(selector)
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)]

const grid = $('#asset-grid')
const tableWrap = $('#asset-table-wrap')
const tbody = $('#asset-tbody')
const searchInput = $('#search')
const clearSearchBtn = $('#clear-search')
const filtersEl = $('#filters')
const activeChipsEl = $('#active-chips')
const collectionSelect = $('#collection-select')
const formatSelect = $('#format-select')
const sortSelect = $('#sort-select')
const collectionsGrid = $('#collections-grid')
const toggleCollectionsBtn = $('#toggle-collections')
const resultCount = $('#result-count')
const emptyState = $('#empty-state')
const resetFiltersBtn = $('#reset-filters-btn')
const paginationBar = $('#pagination-bar')
const paginationMeta = $('#pagination-meta')
const loadMoreBtn = $('#load-more')
const loadMoreBigBtn = $('#load-more-big')
const template = $('#asset-template')
const themeToggle = $('#theme-toggle')
const toastEl = $('#toast')

// Modal elements
const modal = $('#inspector-modal')
const modalTitle = $('#modal-title')
const modalFormat = $('#modal-format')
const modalStage = $('#modal-stage')
const modalDims = $('#modal-dims')
const modalPath = $('#modal-path')
const modalCollection = $('#modal-collection')
const modalCategory = $('#modal-category')
const modalSize = $('#modal-size')
const modalDownload = $('#modal-download')
const modalOpenRaw = $('#modal-open-raw')
const modalGithub = $('#modal-github')
const modalPrev = $('#modal-prev')
const modalNext = $('#modal-next')
const modalClose = $('#modal-close')

const INLINE_IMAGE_MAX_BYTES = 8 * 1024 * 1024 // 8 MB guard so 98 MB 4K files load on-demand
const TEXT_PREVIEW_FORMATS = new Set([
  'txt', 'md', 'json', 'yml', 'yaml', 'css', 'scss', 'js', 'mjs', 'ts',
  'ps1', 'py', 'sh', 'cmd', 'xml', 'vcf', 'cff', 'gpl', 'webmanifest', 'ans', 'b64',
])

const CATEGORY_LABELS = {
  all: 'All',
  image: 'Images',
  video: 'Videos',
  audio: 'Audio',
  document: 'Documents',
  code: 'Code',
  metadata: 'Metadata',
  archive: 'Archives',
  other: 'Other',
}

const COLLECTION_META = {
  brand: { title: 'Brand Identity', desc: 'Official Ionity Global & AEDI logos, marks, swatches, tokens, clips & music.' },
  'business-pack': { title: 'Business Pack', desc: 'Curated 12-folder press, partner, logo, vector, team & portfolio kit.' },
  licenses: { title: 'Licenses & Policy', desc: 'Consolidated, deduplicated licenses, Policy 986 AED, EULAs, SECURITY & CITATION files.' },
  metadata: { title: 'Metadata & Registries', desc: 'Cross-repo manifests, Meta-Data-AEDI, org profiles, SEO metadata & ecosystem registry.' },
  themes: { title: 'CSS Themes & Tokens', desc: 'Ionity CSS design system, color palettes, CSS variables & cross-repo themes.' },
  'media/images': { title: 'Product & Web Images', desc: 'Non-duplicate PNG, JPG, WEBP & AVIF logos, artwork & screenshots across 35 public repos.' },
  'media/vectors': { title: 'Product Vectors (SVG)', desc: 'Scalable SVG product marks, diagrams & interface icons consolidated across repos.' },
  'media/icons': { title: 'App Icons & Favicons', desc: 'Unique Windows .ico icons & web favicons across public Ionity apps.' },
  'media/motion': { title: 'Motion & Video Clips', desc: 'Deduplicated GIF, MP4 & WEBM demos and animated product assets.' },
  'media/documents': { title: 'Standards & Documents', desc: 'Consolidated PDF & DOCX manuals, standards & technical documents.' },
  'media/fonts': { title: 'Typography & Fonts', desc: 'Bundled TTF, OTF & WOFF2 brand font files.' },
  'Ionity GIF': { title: 'Ionity GIF & Stickers', desc: 'Animated stickers, WhatsApp, Telegram & Discord packs, emojis & master ZIP.' },
  '4k Walls': { title: '4K Wallpapers', desc: 'High-resolution desktop backdrops and brand scenes.' },
  card: { title: 'Digital Cards', desc: 'Interactive HTML business cards, QR codes, signatures & vCards.' },
  derivatives: { title: 'Web & Social Derivatives', desc: 'Sized PNG, AVIF, PWA, favicon, ICO, poster & social exports.' },
  assets: { title: 'Core Media & Licenses', desc: 'Primary media assets, videos, audio clips & governance texts.' },
  ansi: { title: 'ANSI & Terminal Art', desc: 'Retro ANSI/ASCII logos, banners & terminal scripts.' },
  wiki: { title: 'Documentation Wiki', desc: 'Indexable HTML & Markdown brand, Ecosystem, IoT, SEO & Policy 986 AED docs.' },
  archives: { title: 'Archives', desc: 'Packaged media and asset archive bundles.' },
  data: { title: 'Data & Link Registries', desc: 'Official verified links, manifests & machine metadata.' },
  process: { title: 'Process & Briefings', desc: 'Scope visualisations, briefings & architecture mindmaps.' },
  'Mario Sounds': { title: 'Sound Effects', desc: 'Retro sound-effect assets.' },
  root: { title: 'Root Highlights', desc: 'Top-level portfolios, software standards, animated cards, banners & icons.' },
}

const COLLECTION_ORDER = Object.keys(COLLECTION_META)

let catalog = []
let catalogMeta = null
let currentMatches = []
let activeIndex = -1
let toastTimer = null

const state = {
  query: '',
  category: 'all',
  collection: 'all',
  format: 'all',
  sort: 'featured',
  view: 'grid',
  previewBg: 'checker',
  visibleCount: 48,
}

/* ── Helpers ── */
function encodePath(filePath) {
  return filePath.split('/').map(encodeURIComponent).join('/')
}

function localUrlFor(asset) {
  return asset.lfs ? asset.raw_url : `./${encodePath(asset.path)}`
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes < 1024) return `${bytes || 0} B`
  const units = ['KB', 'MB', 'GB', 'TB']
  const idx = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)) - 1, units.length - 1)
  const value = bytes / (1024 ** (idx + 1))
  return `${value >= 100 ? value.toFixed(0) : value.toFixed(idx ? 1 : 0)} ${units[idx]}`
}

function collectionLabel(col) {
  return COLLECTION_META[col]?.title ?? col
}

function showToast(message) {
  toastEl.textContent = message
  toastEl.hidden = false
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { toastEl.hidden = true }, 2200)
}

async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    ta.remove()
  }
  showToast(`Copied ${label}`)
}

function featuredScore(asset) {
  const p = asset.path
  const n = asset.name.toLowerCase()
  if (n === '_folder.yml' || (n === 'readme.md' && asset.collection === 'derivatives')) return 95
  if (/^[0-9a-f]{16,}/i.test(n) || /^123123/.test(n) || /^adasd/.test(n)) return 90
  if (p.startsWith('brand/logos/') && asset.category === 'image') return 1
  if (p.startsWith('brand/marks/') && asset.category === 'image') return 2
  if (p.startsWith('brand/product-marks/') && asset.category === 'image') return 3
  if (p.startsWith('brand/icons/') && asset.category === 'image') return 4
  if (p.startsWith('business-pack/01-logos/') && asset.category === 'image') return 5
  if (p.startsWith('business-pack/06-documents/') && asset.format === 'pdf') return 6
  if (p.startsWith('card/') && (n === 'card.gif' || n === 'card.jpg' || n === 'index.html')) return 7
  if (p.startsWith('Ionity GIF/preview/') && asset.category === 'image') return 8
  if (p.startsWith('4k Walls/') && asset.category === 'image') return 9
  if (asset.collection === 'root' && (asset.format === 'pdf' || asset.format === 'gif' || n.includes('ionity') || n.includes('aedi'))) return 10
  if (p.startsWith('brand/')) return 12
  if (p.startsWith('business-pack/')) return 15
  if (p.startsWith('media/vectors/') || p.startsWith('media/images/')) return 18
  if (p.startsWith('Ionity GIF/') && asset.category === 'image') return 20
  if (p.startsWith('themes/') || p.startsWith('licenses/') || p.startsWith('metadata/')) return 22
  if (p.startsWith('assets/') && (asset.category === 'image' || asset.category === 'video' || asset.category === 'audio')) return 24
  if (p.startsWith('derivatives/posters/') || p.startsWith('derivatives/social/')) return 30
  if (asset.category === 'image') return 40
  if (asset.category === 'video' || asset.category === 'audio') return 45
  if (asset.category === 'document') return 50
  if (asset.category === 'code') return 55
  if (asset.category === 'archive') return 60
  return 70
}

/* ── URL & Theme State ── */
function initTheme() {
  const saved = localStorage.getItem('ionity-assets-theme')
  const theme = saved === 'light' || saved === 'dark' ? saved : 'dark'
  document.documentElement.dataset.theme = theme
}

themeToggle.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
  document.documentElement.dataset.theme = next
  localStorage.setItem('ionity-assets-theme', next)
})

function readUrlState() {
  const params = new URLSearchParams(location.search)
  if (params.has('q')) state.query = params.get('q') || ''
  if (params.has('cat')) state.category = params.get('cat') || 'all'
  if (params.has('col')) state.collection = params.get('col') || 'all'
  if (params.has('fmt')) state.format = params.get('fmt') || 'all'
  if (params.has('sort')) state.sort = params.get('sort') || 'featured'
  if (params.get('view') === 'table') state.view = 'table'
}

function syncUrlState() {
  const params = new URLSearchParams()
  if (state.query) params.set('q', state.query)
  if (state.category !== 'all') params.set('cat', state.category)
  if (state.collection !== 'all') params.set('col', state.collection)
  if (state.format !== 'all') params.set('fmt', state.format)
  if (state.sort !== 'featured') params.set('sort', state.sort)
  if (state.view !== 'grid') params.set('view', state.view)
  const qs = params.toString()
  const nextUrl = `${location.pathname}${qs ? `?${qs}` : ''}${location.hash}`
  history.replaceState(null, '', nextUrl)
}

/* ── Filtering & Sorting ── */
function computeMatches() {
  const tokens = state.query.trim().toLowerCase().split(/\s+/).filter(Boolean)

  const filtered = catalog.filter((asset) => {
    if (state.category !== 'all' && asset.category !== state.category) return false
    if (state.collection !== 'all' && asset.collection !== state.collection) return false
    if (state.format !== 'all' && asset.format !== state.format) return false
    if (tokens.length) {
      for (const tok of tokens) {
        if (!asset._search.includes(tok)) return false
      }
    }
    return true
  })

  switch (state.sort) {
    case 'name-asc':
      filtered.sort((a, b) => a.name.localeCompare(b.name))
      break
    case 'name-desc':
      filtered.sort((a, b) => b.name.localeCompare(a.name))
      break
    case 'size-desc':
      filtered.sort((a, b) => b.bytes - a.bytes)
      break
    case 'size-asc':
      filtered.sort((a, b) => a.bytes - b.bytes)
      break
    case 'format':
      filtered.sort((a, b) => a.format.localeCompare(b.format) || a.name.localeCompare(b.name))
      break
    default:
      filtered.sort((a, b) => a._rank - b._rank || a.path.localeCompare(b.path))
      break
  }

  return filtered
}

/* ── Render Collections Bento ── */
function renderCollections() {
  const colMap = catalogMeta?.collections ?? {}
  const keys = Object.keys(colMap).sort((a, b) => {
    const ia = COLLECTION_ORDER.indexOf(a)
    const ib = COLLECTION_ORDER.indexOf(b)
    if (ia !== -1 && ib !== -1) return ia - ib
    if (ia !== -1) return -1
    if (ib !== -1) return 1
    return colMap[b].count - colMap[a].count
  })

  collectionsGrid.replaceChildren(...keys.map((key) => {
    const meta = COLLECTION_META[key] ?? { title: key, desc: `Files inside ${key}/` }
    const info = colMap[key]
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = `collection-card${state.collection === key ? ' active' : ''}`
    btn.dataset.collection = key
    btn.innerHTML = `
      <div class="collection-top">
        <span class="collection-name"></span>
        <span class="collection-count"></span>
      </div>
      <p class="collection-desc"></p>
      <div class="collection-foot"></div>
    `
    $('.collection-name', btn).textContent = meta.title
    $('.collection-count', btn).textContent = info.count.toLocaleString()
    $('.collection-desc', btn).textContent = meta.desc
    $('.collection-foot', btn).textContent = `${key === 'root' ? '/' : `${key}/`} · ${formatBytes(info.bytes)}`
    btn.addEventListener('click', () => {
      state.collection = state.collection === key ? 'all' : key
      state.visibleCount = pageSize()
      collectionSelect.value = state.collection
      render()
      $('#catalog').scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
    return btn
  }))
}

function populateSelects() {
  const colMap = catalogMeta?.collections ?? {}
  const colKeys = Object.keys(colMap).sort((a, b) => colMap[b].count - colMap[a].count)
  collectionSelect.replaceChildren(
    new Option(`All collections (${colKeys.length})`, 'all'),
    ...colKeys.map((k) => new Option(`${collectionLabel(k)} (${colMap[k].count.toLocaleString()})`, k)),
  )

  const fmtMap = catalogMeta?.formats ?? {}
  const fmtKeys = Object.keys(fmtMap).sort((a, b) => fmtMap[b] - fmtMap[a])
  formatSelect.replaceChildren(
    new Option(`All formats (${fmtKeys.length})`, 'all'),
    ...fmtKeys.map((f) => new Option(`.${f.toUpperCase()} (${fmtMap[f].toLocaleString()})`, f)),
  )

  searchInput.value = state.query
  clearSearchBtn.hidden = !state.query
  collectionSelect.value = colMap[state.collection] ? state.collection : 'all'
  formatSelect.value = fmtMap[state.format] ? state.format : 'all'
  sortSelect.value = state.sort
}

function renderCategoryTabs() {
  const counts = { all: catalog.length, ...(catalogMeta?.counts ?? {}) }
  const order = ['all', 'image', 'video', 'audio', 'document', 'code', 'metadata', 'archive', 'other']
  const keys = order.filter((k) => counts[k] > 0)

  filtersEl.replaceChildren(...keys.map((cat) => {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.role = 'tab'
    btn.dataset.category = cat
    btn.className = state.category === cat ? 'active' : ''
    btn.setAttribute('aria-selected', String(state.category === cat))
    btn.innerHTML = `${CATEGORY_LABELS[cat] ?? cat} <span>${counts[cat].toLocaleString()}</span>`
    btn.addEventListener('click', () => {
      state.category = cat
      state.visibleCount = pageSize()
      render()
    })
    return btn
  }))
}

function renderActiveChips() {
  const chips = []
  if (state.query) {
    chips.push({ label: `Search: "${state.query}"`, clear: () => { state.query = ''; searchInput.value = ''; clearSearchBtn.hidden = true } })
  }
  if (state.collection !== 'all') {
    chips.push({ label: `Collection: ${collectionLabel(state.collection)}`, clear: () => { state.collection = 'all'; collectionSelect.value = 'all' } })
  }
  if (state.category !== 'all') {
    chips.push({ label: `Type: ${CATEGORY_LABELS[state.category] ?? state.category}`, clear: () => { state.category = 'all' } })
  }
  if (state.format !== 'all') {
    chips.push({ label: `Format: .${state.format.toUpperCase()}`, clear: () => { state.format = 'all'; formatSelect.value = 'all' } })
  }

  if (!chips.length) {
    activeChipsEl.hidden = true
    activeChipsEl.replaceChildren()
    return
  }

  activeChipsEl.hidden = false
  const nodes = chips.map((chip) => {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'filter-chip'
    btn.textContent = `${chip.label} ×`
    btn.addEventListener('click', () => {
      chip.clear()
      state.visibleCount = pageSize()
      render()
    })
    return btn
  })

  if (chips.length > 1) {
    const clearAll = document.createElement('button')
    clearAll.type = 'button'
    clearAll.className = 'filter-chip filter-chip--clear'
    clearAll.textContent = 'Reset all'
    clearAll.addEventListener('click', resetAllFilters)
    nodes.push(clearAll)
  }

  activeChipsEl.replaceChildren(...nodes)
}

function resetAllFilters() {
  state.query = ''
  state.category = 'all'
  state.collection = 'all'
  state.format = 'all'
  state.visibleCount = pageSize()
  searchInput.value = ''
  clearSearchBtn.hidden = true
  collectionSelect.value = 'all'
  formatSelect.value = 'all'
  render()
}

function pageSize() {
  return state.view === 'table' ? 100 : 48
}

/* ── Card & Row Builders ── */
function setImageWithFallback(imgEl, asset) {
  const primary = localUrlFor(asset)
  imgEl.src = primary
  imgEl.alt = asset.name
  imgEl.onerror = () => {
    if (imgEl.dataset.fallbackDone) return
    imgEl.dataset.fallbackDone = '1'
    if (asset.raw_url && imgEl.src !== asset.raw_url) {
      imgEl.src = asset.raw_url
    }
  }
}

function createCard(asset, matchIdx) {
  const card = template.content.firstElementChild.cloneNode(true)
  const previewBtn = $('.preview', card)
  const img = $('img', card)
  const placeholder = $('.preview-placeholder', card)
  const phIcon = $('.placeholder-icon', card)
  const phLabel = $('.placeholder-label', card)
  const phSub = $('.placeholder-sub', card)
  const formatBadge = $('.format-badge', card)
  const lfsBadge = $('.lfs-badge', card)

  formatBadge.textContent = asset.format
  lfsBadge.hidden = !asset.lfs

  const canInlineImage = asset.category === 'image' && asset.bytes <= INLINE_IMAGE_MAX_BYTES
  if (canInlineImage) {
    img.hidden = false
    placeholder.hidden = true
    setImageWithFallback(img, asset)
  } else {
    img.hidden = true
    placeholder.hidden = false
    phIcon.dataset.cat = asset.category
    if (asset.category === 'image') {
      phIcon.textContent = '4K'
      phLabel.textContent = 'High-Res Asset'
      phSub.textContent = `${formatBytes(asset.bytes)} · Click to preview`
    } else if (asset.category === 'video') {
      phIcon.textContent = '▶'
      phLabel.textContent = `${asset.format.toUpperCase()} Video`
      phSub.textContent = `${formatBytes(asset.bytes)} · Click to play`
    } else if (asset.category === 'audio') {
      phIcon.textContent = '♪'
      phLabel.textContent = `${asset.format.toUpperCase()} Audio`
      phSub.textContent = `${formatBytes(asset.bytes)} · Click to listen`
    } else {
      phIcon.textContent = asset.format.slice(0, 4).toUpperCase()
      phLabel.textContent = CATEGORY_LABELS[asset.category] ?? asset.category
      phSub.textContent = asset.lfs ? `Git LFS · ${formatBytes(asset.bytes)}` : formatBytes(asset.bytes)
    }
  }

  const nameEl = $('.asset-name', card)
  nameEl.textContent = asset.name
  nameEl.title = asset.name

  const pathEl = $('.path', card)
  pathEl.textContent = asset.path
  pathEl.title = asset.path

  $('.size', card).textContent = formatBytes(asset.bytes)

  const openModal = () => openInspector(matchIdx)
  previewBtn.addEventListener('click', openModal)
  $('.inspect-btn', card).addEventListener('click', openModal)

  $('.copy-button', card).addEventListener('click', () => {
    copyText(asset.raw_url, 'raw URL')
  })

  const dl = $('.download-link', card)
  dl.href = asset.raw_url
  dl.setAttribute('download', asset.name)
  $('.source-link', card).href = asset.github_url

  return card
}

function createTableRow(asset, matchIdx) {
  const tr = document.createElement('tr')
  const canInlineImage = asset.category === 'image' && asset.bytes <= INLINE_IMAGE_MAX_BYTES

  tr.innerHTML = `
    <td>
      <div class="table-asset-cell">
        <div class="table-thumb"></div>
        <button type="button" class="table-name-btn">
          <strong></strong>
          <small></small>
        </button>
      </div>
    </td>
    <td><span class="pill-tag"></span></td>
    <td><span class="pill-tag"></span></td>
    <td class="mono"></td>
    <td class="num"></td>
    <td class="num">
      <div class="table-actions">
        <button type="button" class="t-copy">Copy URL</button>
        <a class="t-dl" download>Download</a>
        <a class="t-gh" target="_blank" rel="noreferrer">GitHub ↗</a>
      </div>
    </td>
  `

  const thumb = $('.table-thumb', tr)
  if (canInlineImage) {
    const img = document.createElement('img')
    img.loading = 'lazy'
    img.decoding = 'async'
    setImageWithFallback(img, asset)
    thumb.appendChild(img)
  } else {
    thumb.textContent = asset.format.slice(0, 4).toUpperCase()
  }

  const nameBtn = $('.table-name-btn', tr)
  $('strong', nameBtn).textContent = asset.name
  $('small', nameBtn).textContent = asset.path
  nameBtn.addEventListener('click', () => openInspector(matchIdx))

  const pills = $$('.pill-tag', tr)
  pills[0].textContent = collectionLabel(asset.collection)
  pills[1].textContent = CATEGORY_LABELS[asset.category] ?? asset.category
  tr.children[3].textContent = `.${asset.format}${asset.lfs ? ' (LFS)' : ''}`
  tr.children[4].textContent = formatBytes(asset.bytes)

  $('.t-copy', tr).addEventListener('click', () => copyText(asset.raw_url, 'raw URL'))
  const dl = $('.t-dl', tr)
  dl.href = asset.raw_url
  dl.setAttribute('download', asset.name)
  $('.t-gh', tr).href = asset.github_url

  return tr
}

/* ── Main Render ── */
function render() {
  syncUrlState()

  // Sync collection card highlights and category tab active states
  $$('.collection-card', collectionsGrid).forEach((el) => {
    el.classList.toggle('active', el.dataset.collection === state.collection)
  })
  $$('button', filtersEl).forEach((btn) => {
    const isActive = btn.dataset.category === state.category
    btn.classList.toggle('active', isActive)
    btn.setAttribute('aria-selected', String(isActive))
  })
  $$('[data-view]').forEach((btn) => btn.classList.toggle('active', btn.dataset.view === state.view))
  $$('.toolbar [data-bg]').forEach((btn) => btn.classList.toggle('active', btn.dataset.bg === state.previewBg))
  grid.dataset.previewBg = state.previewBg

  renderActiveChips()

  currentMatches = computeMatches()
  const totalBytes = currentMatches.reduce((sum, a) => sum + a.bytes, 0)
  resultCount.textContent = `${currentMatches.length.toLocaleString()} ${currentMatches.length === 1 ? 'asset' : 'assets'} · ${formatBytes(totalBytes)}`

  const visible = currentMatches.slice(0, state.visibleCount)
  grid.setAttribute('aria-busy', 'false')

  if (!currentMatches.length) {
    grid.hidden = true
    tableWrap.hidden = true
    emptyState.hidden = false
    paginationBar.hidden = true
    return
  }

  emptyState.hidden = true
  if (state.view === 'table') {
    grid.hidden = true
    tableWrap.hidden = false
    tbody.replaceChildren(...visible.map((asset, i) => createTableRow(asset, i)))
  } else {
    tableWrap.hidden = true
    grid.hidden = false
    grid.replaceChildren(...visible.map((asset, i) => createCard(asset, i)))
  }

  const remaining = currentMatches.length - visible.length
  if (remaining > 0) {
    paginationBar.hidden = false
    paginationMeta.textContent = `Showing ${visible.length.toLocaleString()} of ${currentMatches.length.toLocaleString()} matching assets`
    loadMoreBtn.textContent = `Show ${Math.min(pageSize(), remaining)} more`
    loadMoreBigBtn.hidden = remaining <= pageSize()
    loadMoreBigBtn.textContent = `+${Math.min(240, remaining)} more`
  } else {
    paginationBar.hidden = true
  }
}

/* ── Inspector Lightbox Modal ── */
async function openInspector(matchIdx) {
  if (matchIdx < 0 || matchIdx >= currentMatches.length) return
  activeIndex = matchIdx
  const asset = currentMatches[matchIdx]

  modalTitle.textContent = asset.name
  modalFormat.textContent = asset.lfs ? `${asset.format} · LFS` : asset.format
  modalPath.textContent = asset.path
  modalCollection.textContent = `${collectionLabel(asset.collection)} (${asset.collection === 'root' ? '/' : `${asset.collection}/`})`
  modalCategory.textContent = CATEGORY_LABELS[asset.category] ?? asset.category
  modalSize.textContent = `${formatBytes(asset.bytes)} (${asset.bytes.toLocaleString()} bytes)`
  modalDims.textContent = `Asset ${matchIdx + 1} of ${currentMatches.length.toLocaleString()}`

  modalDownload.href = asset.raw_url
  modalDownload.setAttribute('download', asset.name)
  modalOpenRaw.href = asset.lfs ? asset.raw_url : (asset.pages_url || asset.raw_url)
  modalGithub.href = asset.github_url

  modalPrev.disabled = matchIdx <= 0
  modalNext.disabled = matchIdx >= currentMatches.length - 1

  renderModalStage(asset)
  if (!modal.open) modal.showModal()
}

async function renderModalStage(asset) {
  modalStage.replaceChildren()
  const src = localUrlFor(asset)

  if (asset.category === 'image') {
    const img = document.createElement('img')
    img.alt = asset.name
    setImageWithFallback(img, asset)
    img.addEventListener('load', () => {
      if (img.naturalWidth && img.naturalHeight) {
        modalDims.textContent = `${img.naturalWidth.toLocaleString()} × ${img.naturalHeight.toLocaleString()} px · ${formatBytes(asset.bytes)}`
      }
    })
    modalStage.appendChild(img)
    return
  }

  if (asset.category === 'video') {
    const video = document.createElement('video')
    video.controls = true
    video.autoplay = true
    video.muted = true
    video.loop = true
    video.playsInline = true
    video.src = src
    video.onerror = () => {
      if (!video.dataset.fallback && video.src !== asset.raw_url) {
        video.dataset.fallback = '1'
        video.src = asset.raw_url
      }
    }
    video.addEventListener('loadedmetadata', () => {
      if (video.videoWidth) {
        modalDims.textContent = `${video.videoWidth} × ${video.videoHeight} px · ${Math.round(video.duration || 0)}s`
      }
    })
    modalStage.appendChild(video)
    return
  }

  if (asset.category === 'audio') {
    const wrap = document.createElement('div')
    wrap.className = 'modal-fallback-box'
    wrap.innerHTML = `<strong>${asset.name}</strong><p>${asset.format.toUpperCase()} Audio · ${formatBytes(asset.bytes)}</p>`
    const audio = document.createElement('audio')
    audio.controls = true
    audio.src = src
    audio.onerror = () => {
      if (!audio.dataset.fallback && audio.src !== asset.raw_url) {
        audio.dataset.fallback = '1'
        audio.src = asset.raw_url
      }
    }
    wrap.appendChild(audio)
    modalStage.appendChild(wrap)
    return
  }

  if (asset.format === 'pdf' || asset.format === 'html') {
    const iframe = document.createElement('iframe')
    iframe.src = src
    iframe.title = asset.name
    modalStage.appendChild(iframe)
    return
  }

  if (TEXT_PREVIEW_FORMATS.has(asset.format) && asset.bytes <= 512 * 1024) {
    const pre = document.createElement('pre')
    pre.textContent = 'Loading preview…'
    modalStage.appendChild(pre)
    try {
      const res = await fetch(src)
      if (!res.ok) throw new Error(res.statusText)
      const text = await res.text()
      pre.textContent = text.length > 65536 ? `${text.slice(0, 65536)}\n\n… (truncated preview — download file for full content)` : text
    } catch {
      pre.textContent = 'Unable to load inline preview. Use "Open Direct" or "View on GitHub".'
    }
    return
  }

  const box = document.createElement('div')
  box.className = 'modal-fallback-box'
  box.innerHTML = `
    <strong>${asset.name}</strong>
    <p>${asset.lfs ? 'Git LFS Archive' : `${asset.format.toUpperCase()} File`} · ${formatBytes(asset.bytes)}</p>
    <p>Inline preview is not available for this binary format. Download or open it directly on GitHub.</p>
  `
  modalStage.appendChild(box)
}

function closeInspector() {
  modalStage.querySelectorAll('video, audio').forEach((media) => media.pause())
  modal.close()
}

modalClose.addEventListener('click', closeInspector)
modalPrev.addEventListener('click', () => openInspector(activeIndex - 1))
modalNext.addEventListener('click', () => openInspector(activeIndex + 1))
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeInspector()
})

$$('#modal-bg-switch button').forEach((btn) => {
  btn.addEventListener('click', () => {
    modalStage.dataset.previewBg = btn.dataset.bg
    $$('#modal-bg-switch button').forEach((b) => b.classList.toggle('active', b === btn))
  })
})

$$('.copy-chip').forEach((btn) => {
  btn.addEventListener('click', () => {
    const asset = currentMatches[activeIndex]
    if (!asset) return
    const mode = btn.dataset.copy
    const pagesUrl = asset.pages_url || asset.raw_url
    if (mode === 'raw') copyText(asset.raw_url, 'raw URL')
    else if (mode === 'pages') copyText(pagesUrl, 'GitHub Pages URL')
    else if (mode === 'md') {
      const snippet = asset.category === 'image' ? `![${asset.name}](${asset.raw_url})` : `[${asset.name}](${asset.raw_url})`
      copyText(snippet, 'Markdown snippet')
    } else if (mode === 'html') {
      const snippet = asset.category === 'image'
        ? `<img src="${asset.raw_url}" alt="${asset.name}" loading="lazy">`
        : `<a href="${asset.raw_url}">${asset.name}</a>`
      copyText(snippet, 'HTML snippet')
    }
  })
})

/* ── Event Wiring ── */
let searchDebounce = null
searchInput.addEventListener('input', () => {
  clearSearchBtn.hidden = !searchInput.value
  clearTimeout(searchDebounce)
  searchDebounce = setTimeout(() => {
    state.query = searchInput.value
    state.visibleCount = pageSize()
    render()
  }, 90)
})

clearSearchBtn.addEventListener('click', () => {
  searchInput.value = ''
  clearSearchBtn.hidden = true
  state.query = ''
  state.visibleCount = pageSize()
  render()
  searchInput.focus()
})

collectionSelect.addEventListener('change', () => {
  state.collection = collectionSelect.value
  state.visibleCount = pageSize()
  render()
})

formatSelect.addEventListener('change', () => {
  state.format = formatSelect.value
  state.visibleCount = pageSize()
  render()
})

sortSelect.addEventListener('change', () => {
  state.sort = sortSelect.value
  state.visibleCount = pageSize()
  render()
})

$$('.toolbar [data-bg]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.previewBg = btn.dataset.bg
    render()
  })
})

$$('[data-view]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.view = btn.dataset.view
    state.visibleCount = pageSize()
    render()
  })
})

$$('#quick-jumps button').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.query = ''
    searchInput.value = ''
    clearSearchBtn.hidden = true
    state.category = 'all'
    state.collection = btn.dataset.col || 'all'
    state.format = btn.dataset.fmt || 'all'
    collectionSelect.value = state.collection
    formatSelect.value = state.format
    state.visibleCount = pageSize()
    render()
    $('#catalog').scrollIntoView({ behavior: 'smooth', block: 'start' })
  })
})

toggleCollectionsBtn.addEventListener('click', () => {
  const collapsed = collectionsGrid.classList.toggle('collapsed')
  toggleCollectionsBtn.setAttribute('aria-expanded', String(!collapsed))
  toggleCollectionsBtn.textContent = collapsed ? 'Expand' : 'Collapse'
})

resetFiltersBtn.addEventListener('click', resetAllFilters)
loadMoreBtn.addEventListener('click', () => { state.visibleCount += pageSize(); render() })
loadMoreBigBtn.addEventListener('click', () => { state.visibleCount += 240; render() })

document.addEventListener('keydown', (event) => {
  if (modal.open) {
    if (event.key === 'ArrowLeft') { event.preventDefault(); openInspector(activeIndex - 1) }
    else if (event.key === 'ArrowRight') { event.preventDefault(); openInspector(activeIndex + 1) }
    return
  }
  if (event.key === '/' && document.activeElement !== searchInput && document.activeElement?.tagName !== 'SELECT') {
    event.preventDefault()
    searchInput.focus()
  }
})

/* ── Bootstrap ── */
initTheme()
readUrlState()

try {
  const response = await fetch('assets.json')
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const data = await response.json()
  catalogMeta = data
  catalog = data.assets.map((asset) => {
    const collection = asset.collection || (asset.path.includes('/') ? asset.path.slice(0, asset.path.indexOf('/')) : 'root')
    const enriched = {
      ...asset,
      collection,
      _search: `${asset.name} ${asset.path} ${collection} ${asset.category} ${asset.format}`.toLowerCase(),
    }
    enriched._rank = featuredScore(enriched)
    return enriched
  })

  // Hydrate hero stats
  $('#stat-assets').textContent = (data.asset_count ?? catalog.length).toLocaleString()
  $('#stat-collections').textContent = Object.keys(data.collections ?? {}).length.toLocaleString()
  $('#stat-formats').textContent = Object.keys(data.formats ?? {}).length.toLocaleString()
  $('#stat-size').textContent = formatBytes(data.total_bytes ?? catalog.reduce((s, a) => s + a.bytes, 0))

  if (data.generated_at) {
    const dateStr = new Date(data.generated_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
    $('#catalog-updated').textContent = `Updated ${dateStr}`
  }

  populateSelects()
  renderCollections()
  renderCategoryTabs()
  render()
} catch (error) {
  grid.setAttribute('aria-busy', 'false')
  resultCount.textContent = 'Catalog unavailable'
  emptyState.hidden = false
  $('strong', emptyState).textContent = 'Unable to load assets.json'
  $('span', emptyState).textContent = 'Check that assets.json is served alongside index.html, or browse the GitHub repository directly.'
  console.error(error)
}
