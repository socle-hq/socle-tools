'use strict'

// Run by release.yml: prints the notes of a release page from .github/release-notes.md, with the
// version's section of CHANGELOG.md on top (what users read first), a link to every change since
// the previous version, and the release of the bundled sources. Fails when CHANGELOG.md has no
// section for the version, so a version is never published without its notes.
//
//   node scripts/release-notes.js <version> <sources url> <owner/repo> [previous tag]
//   node scripts/release-notes.js --check <version>

const fs = require('node:fs')
const path = require('node:path')

const ROOT = path.join(__dirname, '..')

function changelogSection(changelog, version) {
  const lines = changelog.split(/\r?\n/)
  const start = lines.findIndex((line) => line.trim() === `## ${version}`)
  if (start === -1) {
    throw new Error(`CHANGELOG.md has no "## ${version}" section: add what is new before releasing.`)
  }
  const rest = lines.slice(start + 1)
  const end = rest.findIndex((line) => line.startsWith('## '))
  const section = (end === -1 ? rest : rest.slice(0, end)).join('\n').trim()
  if (section.length === 0) {
    throw new Error(`The "## ${version}" section of CHANGELOG.md is empty.`)
  }
  return section
}

function releaseNotes({ template, changelog, version, sources, repo, previousTag }) {
  let changes = changelogSection(changelog, version)
  if (previousTag) {
    changes += `\n\n[Every change since ${previousTag}](https://github.com/${repo}/compare/${previousTag}...v${version})`
  }
  return template
    .replaceAll('{{CHANGES}}', changes)
    .replaceAll('{{VERSION}}', version)
    .replaceAll('{{SOURCES}}', sources)
}

function read(file) {
  return fs.readFileSync(path.join(ROOT, file), 'utf8')
}

function main(args) {
  if (args[0] === '--check' && args[1]) {
    changelogSection(read('CHANGELOG.md'), args[1])
    return
  }
  const [version, sources, repo, previousTag] = args
  if (!version || !sources || !repo) {
    throw new Error('Usage: release-notes.js <version> <sources url> <owner/repo> [previous tag]')
  }
  const notes = releaseNotes({
    template: read('.github/release-notes.md'),
    changelog: read('CHANGELOG.md'),
    version,
    sources,
    repo,
    previousTag,
  })
  process.stdout.write(notes)
}

module.exports = { changelogSection, releaseNotes }

if (require.main === module) {
  try {
    main(process.argv.slice(2))
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  }
}
