# Pinned sources of the sidecars that deps.yml builds (docs/dev/ARCHITECTURE.md §8). Every archive
# is checked against its SHA-256 before use, and republished unchanged in the deps-<date> release
# next to the binaries built from it. x264 has no releases: it is pinned to a commit of its stable
# branch and republished as a `git archive` of that commit.
#
# Read by fetch-sources.sh and scripts/update-sidecar-manifest.js (`<BINARY>_VERSION`): plain
# `NAME=value` lines only.

FFMPEG_VERSION=9.1
FFMPEG_URL=https://ffmpeg.org/releases/ffmpeg-9.1.tar.xz
FFMPEG_SHA256=1a4d394ae63d190a526cd052eb4415c156b5c5e2df37efab41a7de0b8fde2433

X264_COMMIT=b35605ace3ddf7c1a5d67a2eb553f034aef41d55
X264_GIT=https://code.videolan.org/videolan/x264.git

LIBVPX_VERSION=1.17.0
LIBVPX_URL=https://github.com/webmproject/libvpx/archive/refs/tags/v1.17.0.tar.gz
LIBVPX_SHA256=1020f184046187baa2985dbde38e0691f49c44088bca7a1842b0236c6081dc0a

LAME_VERSION=3.100
LAME_URL=https://downloads.sourceforge.net/project/lame/lame/3.100/lame-3.100.tar.gz
LAME_SHA256=ddfe36cab873794038ae2c1210557ad34857a4b6bdc515785d1da9e175b1da1e

OPUS_VERSION=1.6.1
OPUS_URL=https://downloads.xiph.org/releases/opus/opus-1.6.1.tar.gz
OPUS_SHA256=6ffcb593207be92584df15b32466ed64bbec99109f007c82205f0194572411a1

LIBOGG_VERSION=1.3.6
LIBOGG_URL=https://downloads.xiph.org/releases/ogg/libogg-1.3.6.tar.xz
LIBOGG_SHA256=5c8253428e181840cd20d41f3ca16557a9cc04bad4a3d04cce84808677fa1061

LIBVORBIS_VERSION=1.3.7
LIBVORBIS_URL=https://downloads.xiph.org/releases/vorbis/libvorbis-1.3.7.tar.xz
LIBVORBIS_SHA256=b33cc4934322bcbf6efcbacf49e3ca01aadbea4114ec9589d1b1e9d20f72954b

DAV1D_VERSION=1.5.5
DAV1D_URL=https://downloads.videolan.org/pub/videolan/dav1d/1.5.5/dav1d-1.5.5.tar.xz
DAV1D_SHA256=ca96b1d0ba3f01f55de7231d775892b64994ba061aaeeaaa4f662a390b3abf9e

QPDF_VERSION=12.4.4
QPDF_URL=https://github.com/qpdf/qpdf/releases/download/v12.4.4/qpdf-12.4.4.tar.gz
QPDF_SHA256=a01a144904e591f075ffb9e9e559efb52996279badd88ac46d662d3bbc5e36ef

ZLIB_VERSION=1.4
ZLIB_URL=https://github.com/madler/zlib/releases/download/v1.4/zlib-1.4.tar.xz
ZLIB_SHA256=4f11c512053d7bab8d9e9b89bde3575add3e4c50a383b42ef6cb837035fc5a7c

LIBJPEG_TURBO_VERSION=3.2.2
LIBJPEG_TURBO_URL=https://github.com/libjpeg-turbo/libjpeg-turbo/releases/download/3.2.2/libjpeg-turbo-3.2.2.tar.gz
LIBJPEG_TURBO_SHA256=6d47c2b56790451c118a7a5d6a905c7a0f0ca51ba7adeaf5321f576d95ed385a

# libheif and its HEVC decoder libde265 are linked into the app itself (deps/libraries.json), built
# by vcpkg at VCPKG_COMMIT with the patches of that commit's ports; AV1 goes through the dav1d
# above, the same version vcpkg builds. These are the archives vcpkg downloads (its ports pin their
# SHA-512); the deps-<date> release republishes them with the ports, so the source matches the
# library in the app. CI and every development computer build libheif from this commit.
VCPKG_COMMIT=db20020a4860fff83f4345c0f67f24eba553b7d7
VCPKG_GIT=https://github.com/microsoft/vcpkg.git

LIBHEIF_VERSION=1.23.7
LIBHEIF_URL=https://github.com/strukturag/libheif/archive/refs/tags/v1.23.7.tar.gz
LIBHEIF_SHA256=90e389caad285ca4946461d56d1c115e56bcbb5141d9038050282af91064fbc7

LIBDE265_VERSION=1.1.3
LIBDE265_URL=https://github.com/strukturag/libde265/archive/refs/tags/v1.1.3.tar.gz
LIBDE265_SHA256=189baa08fd6d2dd34db099de411bd6b2e6bd5eb88e81236a3d0fa3826b9715c4
