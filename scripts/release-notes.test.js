'use strict'

const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { changelogSection, releaseNotes } = require('./release-notes.js')

const CHANGELOG = `# What's new

## 0.2.0

### New

- Turn a PDF into images.

## 0.1.0

### New

- First public version.
`

const TEMPLATE = '{{CHANGES}}\n\nGet `Socle-Tools_{{VERSION}}_x64-setup.exe`. Sources: {{SOURCES}}\n'

test('takes only the section of the version, without the next one', () => {
  assert.equal(changelogSection(CHANGELOG, '0.2.0'), '### New\n\n- Turn a PDF into images.')
  assert.equal(changelogSection(CHANGELOG, '0.1.0'), '### New\n\n- First public version.')
})

test('a version without a section stops the release with a clear message', () => {
  assert.throws(() => changelogSection(CHANGELOG, '0.3.0'), /no "## 0.3.0" section/)
})

test('an empty section stops the release', () => {
  assert.throws(() => changelogSection('## 0.3.0\n\n## 0.2.0\n- x\n', '0.3.0'), /is empty/)
})

test('the notes put what is new first, the version in file names and the sources link', () => {
  const notes = releaseNotes({
    template: TEMPLATE,
    changelog: CHANGELOG,
    version: '0.2.0',
    sources: 'https://example.org/deps',
    repo: 'owner/repo',
    previousTag: 'v0.1.0',
  })
  assert.ok(notes.startsWith('### New\n\n- Turn a PDF into images.'))
  assert.match(
    notes,
    /\[Every change since v0\.1\.0\]\(https:\/\/github\.com\/owner\/repo\/compare\/v0\.1\.0\.\.\.v0\.2\.0\)/,
  )
  assert.match(notes, /Socle-Tools_0\.2\.0_x64-setup\.exe/)
  assert.match(notes, /Sources: https:\/\/example\.org\/deps/)
  assert.doesNotMatch(notes, /\{\{/)
})

test('the first version has no link to a previous one', () => {
  const notes = releaseNotes({
    template: TEMPLATE,
    changelog: CHANGELOG,
    version: '0.1.0',
    sources: 'https://example.org/deps',
    repo: 'owner/repo',
  })
  assert.doesNotMatch(notes, /Every change since/)
})

test('the release notes template has a place for what is new', () => {
  const template = fs.readFileSync(path.join(__dirname, '..', '.github', 'release-notes.md'), 'utf8')
  assert.match(template, /\{\{CHANGES\}\}/)
})
