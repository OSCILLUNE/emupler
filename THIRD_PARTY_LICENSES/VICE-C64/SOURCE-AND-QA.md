# C64 candidate: VICE x64 + Open ROMs (QA)
- VICE: https://github.com/libretro/vice-libretro/tree/cd72607de795d70fee50b77b8ada053c7847ef55
  GPL-2.0-or-later headers (including reSID); the added original EMUPLER S
  font and port changes are GPL-3.0-or-later. Retain all notices.
  Do not distribute the upstream archive as corresponding source as-is:
  original C64 and drive firmware exists in vice/data and include/embedded.
  USE_EMBEDDED is off. Neither embedded object is built. No legacy font
  array is used. Retain the generated font and preferred source generator.
- Open ROMs: https://github.com/MEGA65/open-roms/tree/ad178dbe4d48cd6a317737a8e0e7e662f7e33d32
  The three chosen generic images represent independent BASIC, KERNAL and
  character ROM, distributed under LGPL-3.0-or-later with the project's
  additional notices including MIT for identified Microsoft BASIC sources.
  No hybrid KERNAL or optional alternate font. VICE expects historical
  filenames; the byte content is the separately shipped replacements.
  No drive firmware is bundled. The generic KERNAL does not match the
  seven stock VICE IEC/tape trap signatures. No original drive ROM is included. D64 software-PRG import or user ROM drive are supported separately; tape is out of scope.
- zlib: https://github.com/madler/zlib/releases/tag/v1.4
  Replaces the old vendored 1.2.7. Legacy MiniZip, Info-ZIP and 7-Zip
  objects are omitted from this build; no ZIP/7z archive extraction.
  Only .CRT, .PRG, .D64 and validated .M3U playlists are routed.
- The runtime source companion contains the matching source, build instructions
  and notices. This does not claim that the exact final archive was tested on
  physical MPC Sample or grant additional rights.
