'use strict'

const assert = require('node:assert/strict')
const crypto = require('node:crypto')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const test = require('node:test')

const { filesUnder, pinnedFiles, problems } = require('./check-bundled-files.js')

const sha = (text) => crypto.createHash('sha256').update(text).digest('hex')

const SIDECARS = {
  sidecars: [
    { name: 'qpdf', binary: 'qpdf', targets: { 'x86_64-unknown-linux-gnu': { sha256: sha('qpdf') } } },
  ],
}
const LIBRARIES = {
  libraries: [
    { name: 'libheif' },
    {
      name: 'PDFium',
      targets: {
        'x86_64-unknown-linux-gnu': { member: 'lib/libpdfium.so', librarySha256: sha('pdfium') },
      },
    },
  ],
}

function unpackedPackage(files) {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'bundled-files-'))
  return Object.entries(files).map(([name, content]) => {
    const file = path.join(folder, name)
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, content)
    return file
  })
}

const pinned = pinnedFiles('x86_64-unknown-linux-gnu', SIDECARS, LIBRARIES)

test('the pinned files of a target are its sidecars and shipped libraries', () => {
  assert.deepEqual(
    pinned.map((pin) => pin.name),
    ['qpdf', 'libpdfium.so'],
  )
  const windows = {
    sidecars: [{ name: 'qpdf', binary: 'qpdf', targets: { 'x86_64-pc-windows-msvc': { sha256: 'ab' } } }],
  }
  assert.equal(pinnedFiles('x86_64-pc-windows-msvc', windows, { libraries: [] })[0].name, 'qpdf.exe')
})

test('a package with the pinned files unchanged passes', () => {
  const files = unpackedPackage({ 'usr/bin/qpdf': 'qpdf', 'usr/lib/app/libpdfium.so': 'pdfium' })
  assert.deepEqual(problems(pinned, files, 'AppImage'), [])
})

test('a sidecar rewritten by the packaging fails, naming the package and the file', () => {
  const files = unpackedPackage({
    'usr/bin/qpdf': 'qpdf with another library path',
    'lib/libpdfium.so': 'pdfium',
  })
  const found = problems(pinned, files, 'AppImage')
  assert.equal(found.length, 1)
  assert.match(found[0], /^AppImage: qpdf differs from its pin/)
})

test('a package without a pinned file fails', () => {
  const files = unpackedPackage({ 'usr/bin/qpdf': 'qpdf' })
  assert.deepEqual(problems(pinned, files, '.deb'), ['.deb: libpdfium.so is missing'])
})

test('a link out of the package, like the Applications link of a .dmg, is not followed', (t) => {
  const [qpdf, pdfium] = unpackedPackage({
    'Socle Tools.app/qpdf': 'qpdf',
    'Socle Tools.app/libpdfium.so': 'pdfium',
  })
  const folder = path.dirname(path.dirname(qpdf))
  const outside = unpackedPackage({ 'Other.app/qpdf': 'another qpdf' })[0]
  try {
    fs.symlinkSync(path.dirname(outside), path.join(folder, 'Applications'), 'dir')
  } catch (error) {
    t.skip(`links cannot be made here: ${error.code}`)
    return
  }
  assert.deepEqual(filesUnder(folder).sort(), [pdfium, qpdf].sort())
})

test('a target without a pin is refused', () => {
  assert.throws(() => pinnedFiles('riscv64gc-unknown-linux-gnu', SIDECARS, LIBRARIES), /qpdf has no pin/)
})
