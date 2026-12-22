'use strict'

const test = require('node:test')
const assert = require('node:assert/strict')
const {
  WATCHED,
  compareVersions,
  issueAction,
  issueBody,
  latestVersion,
  pinnedVersion,
  sourceVersions,
} = require('./deps-watch.js')

const watched = (name) => WATCHED.find((entry) => entry.name === name)

const FILES = {
  'deps/sources.sh':
    '# comment\nFFMPEG_VERSION=8.1.4\nFFMPEG_URL=https://ffmpeg.org/releases/ffmpeg-8.1.4.tar.xz\nQPDF_VERSION=12.4.2\n',
  'deps/libraries.json': JSON.stringify({
    libraries: [
      { name: 'libheif', version: '1.23.7' },
      { name: 'PDFium', build: 'https://github.com/bblanchon/pdfium-binaries/releases/tag/chromium/8125' },
    ],
  }),
  'deps/deno.json': JSON.stringify({ name: 'Deno', version: '2.9.8' }),
}

test('reads the pinned version of a source, of PDFium and of Deno', () => {
  assert.equal(sourceVersions(FILES['deps/sources.sh']).QPDF_VERSION, '12.4.2')
  assert.equal(pinnedVersion(watched('FFmpeg'), FILES), '8.1.4')
  assert.equal(pinnedVersion(watched('PDFium'), FILES), '8125')
  assert.equal(pinnedVersion(watched('Deno'), FILES), '2.9.8')
})

test('fails loudly when a pin is missing', () => {
  assert.throws(() => pinnedVersion(watched('libvpx'), FILES), /no LIBVPX_VERSION/)
})

test('compares versions number by number, not as text', () => {
  assert.equal(compareVersions('8.1.10', '8.1.9'), 1)
  assert.equal(compareVersions('9.1', '8.1.4'), 1)
  assert.equal(compareVersions('1.4', '1.4.0'), 0)
  assert.equal(compareVersions('2.9.8', '2.10.0'), -1)
})

test('takes the highest release tag and ignores pre-releases and other tags', () => {
  const lsRemote = [
    'aaa\trefs/tags/n8.1.4',
    'bbb\trefs/tags/n9.1',
    'ccc\trefs/tags/n9.1^{}',
    'ddd\trefs/tags/n10.0-dev',
    'eee\trefs/tags/n9.2-rc1',
    'fff\trefs/tags/v99.0.0',
  ].join('\n')
  assert.equal(latestVersion(lsRemote, watched('FFmpeg').tag), '9.1')
  assert.equal(
    latestVersion('aaa\trefs/tags/chromium/8125\nbbb\trefs/tags/chromium/8218\n', watched('PDFium').tag),
    '8218',
  )
  assert.equal(latestVersion('', watched('Deno').tag), null)
})

test('opens an issue, keeps the open one up to date, and respects a skipped version', () => {
  const body = issueBody({ name: 'qpdf', pinned: '12.4.2', latest: '12.4.4', pin: 'deps/sources.sh' })
  assert.equal(issueAction(null, '12.4.4'), 'create')
  assert.equal(issueAction({ state: 'OPEN', body }, '12.4.4'), 'none')
  assert.equal(issueAction({ state: 'OPEN', body }, '12.4.5'), 'update')
  assert.equal(issueAction({ state: 'CLOSED', body }, '12.4.4'), 'none')
  assert.equal(issueAction({ state: 'CLOSED', body }, '12.4.5'), 'create')
})
