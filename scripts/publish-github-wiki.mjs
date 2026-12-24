#!/usr/bin/env node
// ----------------------------------------------------------------------------
// Publish the Ionity assets docs to the GitHub Wiki.
//
// The GitHub Wiki (.wiki.git) only exists after a signed-in user saves the
// first page at https://github.com/AntwerpDesignsIonity/Ionity-assets-2027-foward/wiki
// ("Create the first page"). After that, run this script to clone the wiki repo,
// sync every wiki/*.md page + _Sidebar + _Footer, and push.
//
// Usage:
//   node scripts/publish-github-wiki.mjs
//   (set GITHUB_TOKEN or rely on gh auth; wiki repo: <repo>.wiki.git)
// ----------------------------------------------------------------------------
import { execFileSync, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const REPO = 'AntwerpDesignsIonity/Ionity-assets-2027-foward'
const WIKI_REMOTE = `https://github.com/${REPO}.wiki.git`

function token() {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN
  try {
    return execFileSync('gh', ['auth', 'token'], { encoding: 'utf8' }).trim()
  } catch {
    return ''
  }
}

const tok = token()
if (!tok) {
  console.error('No token. Run `gh auth login` or set GITHUB_TOKEN.')
  process.exit(1)
}
const authed = WIKI_REMOTE.replace('https://', `https://x-access-token:${tok}@`)

const cloneDir = path.join(os.tmpdir(), 'ionity-assets-gh-wiki')
if (fs.existsSync(cloneDir)) fs.rmSync(cloneDir, { recursive: true, force: true })

console.log('Cloning wiki repo (it must exist — create the first page in the GitHub UI first) ...')
const clone = spawnSync('git', ['clone', authed, cloneDir], { encoding: 'utf8' })
if (clone.status !== 0) {
  console.error('Cannot clone the wiki repo:\n' + (clone.stderr || '').trim())
  console.error(`\nOpen https://github.com/${REPO}/wiki and click "Create the first page" (save any title), then re-run this script.`)
  process.exit(1)
}

console.log('Building wiki pages + syncing into the wiki repo ...')
execFileSync(process.execPath, ['scripts/build-wiki.mjs'], {
  cwd: process.cwd(),
  env: { ...process.env, GH_WIKI_DIR: cloneDir },
  stdio: 'inherit',
})

// keep the wiki clone clean of editor noise
for (const f of ['.DS_Store', 'Thumbs.db']) {
  const p = path.join(cloneDir, f)
  if (fs.existsSync(p)) fs.rmSync(p, { force: true })
}

const status = execFileSync('git', ['-C', cloneDir, 'status', '--porcelain'], { encoding: 'utf8' }).trim()
if (!status) {
  console.log('Wiki already up to date.')
  process.exit(0)
}
execFileSync('git', ['-C', cloneDir, 'add', '-A'])
execFileSync('git', ['-C', cloneDir, '-c', 'user.name=AntwerpDesignsIonity', '-c', 'user.email=ai@ionity.today',
  'commit', '-m', 'Sync Ionity assets wiki (index, navigation, docs)'], { stdio: 'inherit' })
execFileSync('git', ['-C', cloneDir, 'push', 'origin', 'HEAD'], { stdio: 'inherit' })
console.log(`Published wiki: https://github.com/${REPO}/wiki`)
