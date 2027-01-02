# Gearsystem .63 — scope of this build

This is the AArch64 GNU/Linux libretro core built from Gearsystem
b80cc6ef6f0483b956da5bee1c31ec7a3604eb85, with the EMUPLER PSG-only profile
and no bundled cartridge compatibility database. Exact stripped binary
SHA-256: f2c037f514ce403b65849b59e2a4c7d7521378c27c1649f8c3d6cfde92108f47.

The source is GPL-3.0-or-later where so marked; the license text and original
file headers remain. Blip_Buffer and Sms_Apu (Shay Green) have LGPL-2.1-or-later
notices; Stereo_Buffer retains its distinct GPL-2.0-or-later file notice.
The RetroArch libretro interface header is MIT, notice retained.
The bundled ZIP/deflate code is miniz, which supplies a zlib-style API;
this is not evidence that zlib itself is linked. Its exact source carries
the notices reproduced in miniz-NOTICES.txt. The ELF needs libc.so.6 and
libm.so.6 from the target system, not a separately shipped libc/libm/libz.
The linker invocation uses Zig 0.17.1 runtime support, C++/ABI/unwind
libraries and libc support; toolchain notices are included here and in the
source kit. Do not equate every linker input with retained object code.

This filtered build excludes the emu2413/YM2413 implementation (PSG only),
retail games, BIOS firmware, and the complete 348-entry imported/uncertain
cartridge metadata table. It retains the normal header/extension/size
defaults, CRC utility and explicit libretro system/region/timing/mapper
settings. ROMs previously auto-configured by the table may need explicit
overrides; this is not a universal compatibility claim.

The corresponding source companion supplies the exact editable sanitized
source, build flags, toolchain requirements, and LGPL replacement/relink
instructions. Publication and external recipient retrieval are not
established by these local notices.
