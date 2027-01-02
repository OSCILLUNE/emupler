# Nestopia NES core in EMUPLER 0.2.0 (build .60)

- Upstream pin: https://github.com/libretro/nestopia/tree/d071ee07c39b5501bb7de5122beae05e11649fc6.
- Local changes retain the disabled NSF route and exclusion of its glyph material, omit the imported palettes and embedded XML. Existing GPL and nes_ntsc LGPL texts apply to their respective files and remain unchanged.
- Stock palette is now computed Consumer. No database or palette file is bundled; an authorized NstDatabase.xml in the core system folder remains optional and may correct incomplete cartridge headers. The core retains external custom.pal (192 bytes), but EMUPLER does not expose a custom-palette selector.
- Packaged ELF SHA-256: 484307ff4eb66001a63e48e67f4828db61ca1ef172be55b8aab978cede657ffe.
- Matching local preferred source and relink recipe: emupler-nestopia-corresponding-source.tar.gz, SHA-256 0f845124863b9315fc69445abb0ef932aa8c9e501581fb6e51a6055b0f1d5e1e. See the source index and Downloads for availability.

## Attribution from the pinned upstream README

Nestopia JG (GPL-2.0-or-later): Martin Freij (2003–2008), Nestopia UE Contributors (2008–2018), Rupert Carmichael (2020–2026). nes_ntsc (LGPL-2.1-or-later): Shay Green (2006–2007). Per-file grants and retained notices remain with the corresponding source.
