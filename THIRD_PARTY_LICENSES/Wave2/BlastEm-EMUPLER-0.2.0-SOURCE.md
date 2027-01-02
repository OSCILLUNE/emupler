# BlastEm in EMUPLER 0.2.0: exact binary and source

This notice applies to `emupler/runtime/cores/blastem_libretro.so`, SHA-256
`83406e754c2ca465c458780a1769ab3e6bcce5658a25de20ea23f0a8d819f7f9`.
Upstream: [libretro/blastem, b910633a2564a167939891c1c66b8b8de0c6f22f](https://github.com/libretro/blastem/tree/b910633a2564a167939891c1c66b8b8de0c6f22f).

- The BlastEm program carries the upstream GPL version 3 or later notice. Preserve the GPL text and the component-specific Libretro API (MIT), libchdr, LZMA SDK, zlib, and dr_flac terms. The latter is provided in `BlastEm-dr_flac-license-from-exact-header.txt` from the exact retained header; applicable file-specific notices remain in the companion source.
- EMUPLER carries the prior libretro-only LaserActive font and display exclusion, described by `BlastEm-patch.txt`. On December 20, 2026 EMUPLER also omitted six cartridge map override blocks from the compiled `rom.db`. Names and all other records are retained. The final editable `rom.db` has SHA-256 `efac068b9dc25f1f9ce112f2367394b5cae4590b71fa7598fdc2a0bc40817b41`. This core does not read a replacement `rom.db` from the SD card.
- The matching source archive, SHA-256 `9b0245064cedab1f23a92b2469c97777003d654b3537c0af6655dacab76fc57a`, includes the exact modified sources and build scripts, the preferred editable CPU DSL and generator, exact generated C/H needed for bit-identical replay, and the final data input. The obsolete six map blocks, firmware, games and compiled objects are not included. Running the included rebuild script in a fresh directory reproduced the above binary from all 95 freshly compiled objects.
- Before distribution, list this exact companion and checksum on the release Downloads page and verify that a recipient can download it alongside the binary archive. This local source binding is not itself a public source offer or a license claim about other EMUPLER components.

Prepared filename: `emupler-blastem-corresponding-source.zip`; see the source index.
