# EMUPLER-S / NeoPop: clean-font QA candidate only

The authenticated upstream NgpCraft path history has two font-author commits by Tixul:
b131f8afded5596d270111192071794e783a92b0 (2026-09-04, literal Latin pixels) and
d437cab7f26cad0d564bb886193f0b83c9348fec (2026-12-16, additional literal kana/symbols).
The latter is the pinned font source. The root LICENSE at that exact commit is MIT
and attributes copyright to tixul (2026); the full original notice is packaged as
LICENSE-NGPCRAFT-FONT-MIT.txt. The font documentation expressly distinguishes learning
the slot mapping from drawing the pixels independently. It leaves branded slots blank.
The provenance statements are author representations rather than independent observation
of their historical drawing process. The shape comparison is separate corroboration.

Primary sources at the exact font pin:
- https://github.com/Tixul/Ngpcraft_emulator/blob/d437cab7f26cad0d564bb886193f0b83c9348fec/hle_bios/font_glyphs.py
- https://github.com/Tixul/Ngpcraft_emulator/blob/d437cab7f26cad0d564bb886193f0b83c9348fec/hle_bios/README.md#the-font
- https://github.com/Tixul/Ngpcraft_emulator/blob/d437cab7f26cad0d564bb886193f0b83c9348fec/LICENSE
- https://github.com/Tixul/Ngpcraft_emulator/commits/main/hle_bios/font_glyphs.py

Beetle upstream: libretro/beetle-ngp-libretro, exact commit
a50d5ac288a81f2104ddf43195a4efdd15c72227. QA cross build keeps the same pin,
compiler/options and HLE install logic as the s5 baseline. We replace its unproven
legacy font initializer with a generated include, not a byte patch of the ELF.
Only the MIT literal font source and license were fetched into this candidate's
font inputs: no NgpCraft boot code, baked font, ROM, or BIOS binaries. The AST
parser does not execute downloaded Python. The generator reconstructs the documented
slot map, retains printable ASCII, kana/calendar ideographs and generic geometry,
and leaves 0x1C–0x1F blank. Beetle still emits 2bpp in its existing HLE syscall.

Evidence in logs/glyph-comparison.txt, logs/elf-font-proof.txt, logs/elf.txt:
245 nonempty cells, 2048 bytes, 2,879 changed pixels. Exact nonblank matches are
basic full cells/lines/bars, one arrow, and simple punctuation. No nontrivial
Latin letters or kana overlap exactly. Even one-pixel-shift normalization finds
only additional generic arrows and punctuation. Old full table, three long old
expressive table ranges and old four-tile branded logo bytes are absent from
the candidate ELF. The replacement table occurs exactly once. A host test
executes bios_install and checks the resulting BIOS buffer at 0x8DCF. The ELF
is AArch64 and uses GLIBC no later than 2.34.

The generated source archive contains the amended Beetle source, the original
MIT font definitions/license, regeneration script, and build/evidence files.
Only the font replacement is evaluated here. No compiled candidate has been
started in the VM or on physical MPC. No baseline, repo, card, VM, or release was modified.
