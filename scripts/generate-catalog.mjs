import { execFileSync } from 'node:child_process'
import { existsSync, statSync, writeFileSync } from 'node:fs'
import { basename, extname } from 'node:path'

const repo = 'AntwerpDesignsIonity/Ionity-assets-2027-foward'
const branch = 'main'
const homepage = 'https://antwerpdesignsionity.github.io/Ionity-assets-2027-foward/'

const excluded = new Set([
  '.nojekyll',
  '.gitattributes',
  '.gitignore',
  'LICENSE',
  'README.md',
  'assets.json',
  'assets.schema.json',
  'data/assets.json',
  'data/assets-schema.json',
  'data/package-lock.json',
  'package-lock.json',
  'index.html',
  'CATALOG.html',
  'llms.txt',
  'robots.txt',
  'sitemap.xml',
  'humans.txt',
  '.well-known/security.txt',
  'site.webmanifest',
  'styles.css',
  'app.js',
  'scripts/generate-catalog.mjs',
  'scripts/build-wiki.mjs',
])

const categories = {
  image: new Set(['.avif', '.gif', '.ico', '.jpeg', '.jpg', '.png', '.svg', '.webp']),
  video: new Set(['.mp4', '.mov', '.webm']),
  audio: new Set(['.mp3', '.wav', '.ogg', '.m4a']),
  document: new Set(['.pdf', '.doc', '.docx', '.md', '.vcf']),
  metadata: new Set(['.json', '.jsonl', '.yml', '.yaml', '.txt', '.b64', '.xml', '.webmanifest', '.cff', '.gpl', '.xmp']),
  code: new Set(['.css', '.scss', '.html', '.js', '.mjs', '.ts', '.ps1', '.py', '.sh', '.cmd']),
  archive: new Set(['.zip', '.tar', '.gz', '.7z', '.wastickers']),
}

function categoryFor(filePath) {
  const extension = extname(filePath).toLowerCase()
  if (!extension) {
    const base = basename(filePath).toLowerCase()
    if (/^(license|licence|copying|notice|eula)/.test(base)) return 'document'
  }
  return Object.entries(categories).find(([, extensions]) => extensions.has(extension))?.[0] ?? 'other'
}

function encodePath(filePath) {
  return filePath.split('/').map(encodeURIComponent).join('/')
}

function collectionFor(filePath) {
  const parts = filePath.split('/')
  if (parts.length === 1) return 'root'
  if (parts[0] === 'media' && parts.length >= 2) return `media/${parts[1]}`
  return parts[0]
}

function getLfsFiles() {
  try {
    const out = execFileSync('git', ['lfs', 'ls-files', '-n'], { encoding: 'utf8' })
    return new Set(out.split(/\r?\n/).map((line) => line.trim()).filter(Boolean))
  } catch {
    return new Set()
  }
}

const lfsFiles = getLfsFiles()

// Files too large for GitHub (the 706 MB sticker master archive) are published as
// GitHub Release assets instead of git blobs. They stay in the catalog so agents
// and humans can still find them, pointing at the release download URL.
const releaseTag = 'assets-2027'
const releaseAssets = new Map([
  [
    'Ionity GIF/Ionity-Stickers-Emojis-ALL.zip',
    {
      name: 'Ionity-Stickers-Emojis-ALL.zip',
      path: 'Ionity GIF/Ionity-Stickers-Emojis-ALL.zip',
      bytes: 706255275,
      url: `https://github.com/${repo}/releases/download/${releaseTag}/Ionity-Stickers-Emojis-ALL.zip`,
      page: `https://github.com/${repo}/releases/tag/${releaseTag}`,
    },
  ],
])

const paths = execFileSync('git', ['-c', 'core.quotepath=false', 'ls-files', '-z'], {
  encoding: 'utf8',
  maxBuffer: 64 * 1024 * 1024,
})
  .split('\0')
  .filter(Boolean)
  .filter((filePath) => !excluded.has(filePath))
  .filter((filePath) => existsSync(filePath))
  .sort((a, b) => a.localeCompare(b))

let totalBytes = 0
const counts = {}
const collections = {}
const formats = {}

const assets = paths.map((filePath) => {
  const encodedPath = encodePath(filePath)
  const extension = extname(filePath).slice(1).toLowerCase() || (categoryFor(filePath) === 'document' ? 'txt' : 'file')
  const name = filePath.split('/').at(-1)
  const category = categoryFor(filePath)
  const collection = collectionFor(filePath)
  const bytes = statSync(filePath).size
  const isLfs = lfsFiles.has(filePath)

  totalBytes += bytes
  counts[category] = (counts[category] ?? 0) + 1
  formats[extension] = (formats[extension] ?? 0) + 1
  if (!collections[collection]) collections[collection] = { count: 0, bytes: 0 }
  collections[collection].count += 1
  collections[collection].bytes += bytes

  const record = {
    id: filePath.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    name,
    path: filePath,
    collection,
    category,
    format: extension,
    bytes,
    raw_url: isLfs
      ? `https://media.githubusercontent.com/media/${repo}/${branch}/${encodedPath}`
      : `https://raw.githubusercontent.com/${repo}/${branch}/${encodedPath}`,
    pages_url: `${homepage}${encodedPath}`,
    github_url: `https://github.com/${repo}/blob/${branch}/${encodedPath}`,
  }

  if (isLfs) record.lfs = true
  return record
})

// Add the release-hosted large files (not in the git tree) to the catalog.
for (const rel of releaseAssets.values()) {
  const encodedPath = encodePath(rel.path)
  const extension = extname(rel.path).slice(1).toLowerCase()
  const category = categoryFor(rel.path)
  const collection = collectionFor(rel.path)
  totalBytes += rel.bytes
  counts[category] = (counts[category] ?? 0) + 1
  formats[extension] = (formats[extension] ?? 0) + 1
  if (!collections[collection]) collections[collection] = { count: 0, bytes: 0 }
  collections[collection].count += 1
  collections[collection].bytes += rel.bytes
  assets.push({
    id: rel.path.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    name: rel.name,
    path: rel.path,
    collection,
    category,
    format: extension,
    bytes: rel.bytes,
    raw_url: rel.url,
    pages_url: rel.page,
    github_url: rel.page,
    release: true,
  })
}

const sortedCounts = Object.fromEntries(Object.entries(counts).sort(([a], [b]) => a.localeCompare(b)))
const sortedCollections = Object.fromEntries(
  Object.entries(collections).sort(([, a], [, b]) => b.count - a.count),
)
const sortedFormats = Object.fromEntries(
  Object.entries(formats).sort(([, a], [, b]) => b - a),
)

const header = {
  schema: `${homepage}assets.schema.json`,
  name: 'Ionity Assets',
  description: 'Official public digital asset, metadata, license, and brand directory for Ionity Global (Pty) Ltd / AEDI.',
  repository: `https://github.com/${repo}`,
  homepage,
  generated_at: new Date().toISOString(),
  asset_count: assets.length,
  total_bytes: totalBytes,
  counts: sortedCounts,
  collections: sortedCollections,
  formats: sortedFormats,
}

const headerJson = JSON.stringify(header, null, 2).slice(0, -2)
const assetLines = assets.map((asset) => `    ${JSON.stringify(asset)}`).join(',\n')
const output = `${headerJson},\n  "assets": [\n${assetLines}\n  ]\n}\n`

writeFileSync('assets.json', output)
if (existsSync('data')) {
  writeFileSync('data/assets.json', output)
}

console.log(
  `Generated assets.json with ${assets.length.toLocaleString()} assets (${(totalBytes / (1024 ** 3)).toFixed(2)} GB) across ${Object.keys(sortedCollections).length} collections.`,
)
