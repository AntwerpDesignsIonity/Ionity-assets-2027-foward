// Build the manifest.json for the SPLITZ text protocol pack (brand/icons/splitz-text-protocol)
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const PACK = path.join(ROOT, 'brand', 'icons', 'splitz-text-protocol')
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)])

const files = walk(PACK)
  .map((p) => ({ p, rel: path.relative(PACK, p).split(path.sep).join('/') }))
  .filter((x) => x.rel !== 'manifest.json')
  .sort((a, b) => a.rel.localeCompare(b.rel))
  .map(({ p, rel }) => {
    const buf = fs.readFileSync(p)
    return { path: rel, bytes: buf.length, sha256: createHash('sha256').update(buf).digest('hex') }
  })

const manifest = {
  name: 'IONITY OFFICIAL — SPLITZ v0.5 Unified Alphanumeric & 5-Set Segment Protocol',
  slug: 'splitz-text-protocol',
  version: '0.5',
  updated: '2026-12-25',
  author: 'Johan Wilhelm van Antwerp | Ionity Global (Pty) Ltd | AEDI',
  governance: 'Policy 986 AED',
  license: 'AED 900',
  canonical_host: 'https://text.ionity.co.za',
  policy_id: '986aed',
  description: 'SPLITZ unified 1-9 alphanumeric contact-point stencil codec, POLICY-986aed 5-set (5-5-5-5-6) segment coordinates, stroke weights, Text-Stencil ANSI dialect and PUA encoding — plus the site manifests, schema, MCP definitions, font, specimen, wiki and unified icon pack.',
  endpoints: {
    site: 'https://text.ionity.co.za/',
    spec: 'https://text.ionity.co.za/ionity.schema.json',
    mcp_manifest: 'https://text.ionity.co.za/ionity.mcp.json',
    mcp_endpoint: 'https://text.ionity.co.za/api/mcp',
    discovery: 'https://text.ionity.co.za/.well-known/ionity-text.json',
    font: 'https://text.ionity.co.za/packs/SPLITZ-v0.5.ttf',
    wiki: 'https://text.ionity.co.za/wiki/',
    icon_pack: 'https://text.ionity.co.za/unified-icon-pack/',
  },
  counts: {
    total: files.length,
    icons: files.filter((f) => f.path.startsWith('icons/')).length,
    packs: files.filter((f) => f.path.startsWith('packs/')).length,
    site: files.filter((f) => f.path.startsWith('site/')).length,
    wiki: files.filter((f) => f.path.startsWith('wiki/')).length,
  },
  notes: [
    'branding/ionity-official-banner.svg and branding/ionity-official-lockup-dark.svg are referenced by the live icon-pack page but return HTTP 404 on text.ionity.co.za and index.ionity.co.za — not included.',
    'Fetched from https://text.ionity.co.za on 2026-12-25 (snapshot). Canonical source remains the live host.',
  ],
  files,
}

fs.writeFileSync(path.join(PACK, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n')
console.log(`manifest.json: ${files.length} files`)
