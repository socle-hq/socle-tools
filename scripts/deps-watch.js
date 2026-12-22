'use strict'

// Watches the upstream releases of what the app ships or downloads, apart from yt-dlp which has its
// own workflow (yt-dlp-watch.yml): for each one newer than its pin in deps/, opens an issue, or
// updates the open one, so the maintainer decides when to update (docs/dev/BRANCHES-AND-RELEASES.md,
// Technical releases). Nothing is updated here. Tags are read with `git ls-remote`, which needs no
// token.
//
//   node scripts/deps-watch.js            prints what is newer, changes nothing
//   node scripts/deps-watch.js --issues   also opens or updates the issues (needs GH_TOKEN)

const { execFileSync } = require('node:child_process')
const fs = require('node:fs')
const path = require('node:path')
const { ROOT } = require('./licenses.js')

const SOURCES = 'deps/sources.sh'
const LIBRARIES = 'deps/libraries.json'
const DENO = 'deps/deno.json'

// x264 (a commit of its stable branch) and LAME (no release since 3.100) have no tags to compare.
const WATCHED = [
  {
    name: 'FFmpeg',
    pin: SOURCES,
    key: 'FFMPEG_VERSION',
    git: 'https://github.com/FFmpeg/FFmpeg.git',
    tag: /^n(\d+\.\d+(?:\.\d+)?)$/,
  },
  {
    name: 'qpdf',
    pin: SOURCES,
    key: 'QPDF_VERSION',
    git: 'https://github.com/qpdf/qpdf.git',
    tag: /^v(\d+\.\d+\.\d+)$/,
  },
  {
    name: 'libvpx',
    pin: SOURCES,
    key: 'LIBVPX_VERSION',
    git: 'https://github.com/webmproject/libvpx.git',
    tag: /^v(\d+\.\d+\.\d+)$/,
  },
  {
    name: 'Opus',
    pin: SOURCES,
    key: 'OPUS_VERSION',
    git: 'https://github.com/xiph/opus.git',
    tag: /^v(\d+\.\d+(?:\.\d+)?)$/,
  },
  {
    name: 'libogg',
    pin: SOURCES,
    key: 'LIBOGG_VERSION',
    git: 'https://github.com/xiph/ogg.git',
    tag: /^v(\d+\.\d+\.\d+)$/,
  },
  {
    name: 'libvorbis',
    pin: SOURCES,
    key: 'LIBVORBIS_VERSION',
    git: 'https://github.com/xiph/vorbis.git',
    tag: /^v(\d+\.\d+\.\d+)$/,
  },
  {
    name: 'dav1d',
    pin: SOURCES,
    key: 'DAV1D_VERSION',
    git: 'https://code.videolan.org/videolan/dav1d.git',
    tag: /^(\d+\.\d+\.\d+)$/,
  },
  {
    name: 'zlib',
    pin: SOURCES,
    key: 'ZLIB_VERSION',
    git: 'https://github.com/madler/zlib.git',
    tag: /^v(\d+\.\d+(?:\.\d+){0,2})$/,
  },
  {
    name: 'libjpeg-turbo',
    pin: SOURCES,
    key: 'LIBJPEG_TURBO_VERSION',
    git: 'https://github.com/libjpeg-turbo/libjpeg-turbo.git',
    tag: /^(\d+\.\d+\.\d+)$/,
  },
  {
    name: 'libheif',
    pin: SOURCES,
    key: 'LIBHEIF_VERSION',
    git: 'https://github.com/strukturag/libheif.git',
    tag: /^v(\d+\.\d+\.\d+)$/,
  },
  {
    name: 'libde265',
    pin: SOURCES,
    key: 'LIBDE265_VERSION',
    git: 'https://github.com/strukturag/libde265.git',
    tag: /^v(\d+\.\d+\.\d+)$/,
  },
  {
    name: 'PDFium',
    pin: LIBRARIES,
    git: 'https://github.com/bblanchon/pdfium-binaries.git',
    tag: /^chromium\/(\d+)$/,
  },
  { name: 'Deno', pin: DENO, git: 'https://github.com/denoland/deno.git', tag: /^v(\d+\.\d+\.\d+)$/ },
]

function sourceVersions(text) {
  const versions = {}
  for (const line of text.split(/\r?\n/)) {
    const match = /^([A-Z0-9_]+)=(.*)$/.exec(line.trim())
    if (match) versions[match[1]] = match[2]
  }
  return versions
}

// The PDFium pin is the Chromium branch of its build (`.../releases/tag/chromium/8125`).
function pdfiumBranch(libraries) {
  const pdfium = libraries.libraries.find((library) => library.name === 'PDFium')
  const match = /chromium\/(\d+)$/.exec(pdfium?.build ?? '')
  if (!match) throw new Error(`${LIBRARIES}: no PDFium build pinned to a chromium/<branch> release`)
  return match[1]
}

function pinnedVersion(entry, files) {
  if (entry.pin === LIBRARIES) return pdfiumBranch(JSON.parse(files[LIBRARIES]))
  if (entry.pin === DENO) return JSON.parse(files[DENO]).version
  const version = sourceVersions(files[SOURCES])[entry.key]
  if (!version) throw new Error(`${SOURCES}: no ${entry.key}`)
  return version
}

function compareVersions(a, b) {
  const left = a.split('.').map(Number)
  const right = b.split('.').map(Number)
  for (let i = 0; i < Math.max(left.length, right.length); i += 1) {
    const difference = (left[i] ?? 0) - (right[i] ?? 0)
    if (difference !== 0) return Math.sign(difference)
  }
  return 0
}

// `git ls-remote --tags` prints "<sha>\trefs/tags/<tag>", and annotated tags again with "^{}".
function latestVersion(lsRemote, tagPattern) {
  let latest = null
  for (const line of lsRemote.split(/\r?\n/)) {
    const tag = (line.split('\t')[1] ?? '').replace(/^refs\/tags\//, '').replace(/\^\{\}$/, '')
    const match = tagPattern.exec(tag)
    if (match && (latest === null || compareVersions(match[1], latest) > 0)) latest = match[1]
  }
  return latest
}

function issueTitle(name) {
  return `deps: update ${name}`
}

function issueBody({ name, pinned, latest, pin }) {
  return [
    `${name} ${latest} is out; the app pins ${pinned} (\`${pin}\`).`,
    '',
    'A new version can change its options or its API, so the update is a pull request of its own: the lead agent reads the release notes (breaking changes, security fixes), adapts the code if needed, and CI plus a test release check every system before anything ships. Steps: "Technical releases" in `docs/dev/BRANCHES-AND-RELEASES.md`.',
    '',
    'Close this issue to skip this version: a new issue opens only for a newer one.',
  ].join('\n')
}

// One issue per dependency. An open issue is kept up to date (an edit sends no notification); a
// closed issue that already names the latest version means the maintainer skipped it.
function issueAction(issue, latest) {
  if (!issue) return 'create'
  if (issue.body.includes(` ${latest} is out;`)) return 'none'
  return issue.state === 'OPEN' ? 'update' : 'create'
}

function gh(args) {
  return execFileSync('gh', args, { encoding: 'utf8' })
}

function findIssue(title) {
  const listed = gh([
    'issue',
    'list',
    '--state',
    'all',
    '--search',
    `"${title}" in:title`,
    '--json',
    'number,title,state,body',
    '--limit',
    '20',
  ])
  const matching = JSON.parse(listed).filter((issue) => issue.title === title)
  return matching.find((issue) => issue.state === 'OPEN') ?? matching[0] ?? null
}

function fileIssue(update) {
  const title = issueTitle(update.name)
  const issue = findIssue(title)
  const action = issueAction(issue, update.latest)
  if (action === 'create') gh(['issue', 'create', '--title', title, '--body', issueBody(update)])
  if (action === 'update') gh(['issue', 'edit', String(issue.number), '--body', issueBody(update)])
}

function main(args) {
  const withIssues = args.includes('--issues')
  const files = {}
  for (const pin of [SOURCES, LIBRARIES, DENO]) files[pin] = fs.readFileSync(path.join(ROOT, pin), 'utf8')
  for (const entry of WATCHED) {
    const pinned = pinnedVersion(entry, files)
    const tags = execFileSync('git', ['ls-remote', '--tags', '--', entry.git], { encoding: 'utf8' })
    const latest = latestVersion(tags, entry.tag)
    if (latest === null) throw new Error(`${entry.name}: no release tag found at ${entry.git}`)
    if (compareVersions(latest, pinned) <= 0) continue
    console.log(`${entry.name}: ${pinned} -> ${latest}`)
    if (withIssues) fileIssue({ name: entry.name, pinned, latest, pin: entry.pin })
  }
}

if (require.main === module) {
  try {
    main(process.argv.slice(2))
  } catch (error) {
    console.error(error.message)
    process.exit(1)
  }
}

module.exports = {
  WATCHED,
  compareVersions,
  issueAction,
  issueBody,
  latestVersion,
  pinnedVersion,
  sourceVersions,
}
