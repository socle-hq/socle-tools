'use strict'

// Run by release.yml on every package a version publishes, once it is unpacked: each sidecar and
// PDFium inside must be byte for byte the pinned file (deps/sidecars.json, deps/libraries.json),
// since the app refuses to start a sidecar or load PDFium whose SHA-256 differs. A packaging tool
// that rewrites them (linuxdeploy sets the library path of every program in an AppImage) then
// stops the release instead of breaking a feature on the user's computer.
//
//   node scripts/check-bundled-files.js <target> <package name> <folder with the package unpacked>

const crypto = require('node:crypto')
const fs = require('node:fs')
const path = require('node:path')

const DEPS = path.join(__dirname, '..', 'deps')

// The file name and SHA-256 of each pinned file a package for `target` carries.
function pinnedFiles(target, sidecars, libraries) {
  const suffix = target.includes('windows') ? '.exe' : ''
  const programs = sidecars.sidecars.map((sidecar) => ({
    name: `${sidecar.binary}${suffix}`,
    sha256: requiredPin(sidecar.targets[target], sidecar.name, target).sha256,
  }))
  const shipped = libraries.libraries.filter((library) => library.targets)
  const libraryFiles = shipped.map((library) => {
    const pin = requiredPin(library.targets[target], library.name, target)
    return { name: path.basename(pin.member), sha256: pin.librarySha256 }
  })
  return [...programs, ...libraryFiles]
}

function requiredPin(pin, name, target) {
  if (!pin) throw new Error(`${name} has no pin for ${target}`)
  return pin
}

// The files of a package, without following links: a mounted .dmg links to /Applications.
function filesUnder(folder) {
  return fs.readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(folder, entry.name)
    if (entry.isDirectory()) return filesUnder(entryPath)
    return entry.isFile() ? [entryPath] : []
  })
}

function sha256(file) {
  return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex')
}

// One problem per pinned file missing from the package or present with other bytes.
function problems(pinned, files, packageName) {
  return pinned.flatMap((pin) => {
    const copies = files.filter((file) => path.basename(file) === pin.name)
    if (copies.length === 0) return [`${packageName}: ${pin.name} is missing`]
    return copies
      .filter((file) => sha256(file) !== pin.sha256.toLowerCase())
      .map((file) => `${packageName}: ${pin.name} differs from its pin (${file})`)
  })
}

function main([target, packageName, folder]) {
  if (!target || !packageName || !folder) {
    throw new Error('Usage: check-bundled-files.js <target> <package name> <folder>')
  }
  const readJson = (file) => JSON.parse(fs.readFileSync(path.join(DEPS, file), 'utf8'))
  const pinned = pinnedFiles(target, readJson('sidecars.json'), readJson('libraries.json'))
  const found = problems(pinned, filesUnder(folder), packageName)
  if (found.length > 0) {
    throw new Error(found.join('\n'))
  }
  console.log(`${packageName}: ${pinned.map((pin) => pin.name).join(', ')} match their pins`)
}

if (require.main === module) {
  try {
    main(process.argv.slice(2))
  } catch (error) {
    console.error(error.message)
    process.exit(1)
  }
}

module.exports = { filesUnder, pinnedFiles, problems }
