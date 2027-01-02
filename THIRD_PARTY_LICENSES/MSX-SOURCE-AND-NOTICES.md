# Micro MSX1, Micro MSX2+ and C-BIOS

The MSX library selects its core by folder. Cartridges under `emupler/roms/msx/` or its `MSX1/` folder open Micro MSX1; cartridges in the `MSX2/` folder open Micro MSX2+. Press DATA to launch. SHIFT is not needed. Supported input is plain unbanked 16 or 32 KiB cartridge images; disk and tape are outside scope.

The exact .60 core binaries are listed below. Both source replays matched after stripping debug sections; raw debug bytes are not identical. See the [source index](EMUPLER-0.2.0-SOURCE-INDEX.md) for the corresponding companions' full checksums and the recipes in those archives. The five firmware images are C-BIOS 0.29a with independent assembly replay, not OEM BIOS ROMs.

| Exact artifact | SHA-256 | Source companion |
|---|---|---|
| `emupler/runtime/cores/micromsx1_libretro.so` | `1f52e040573c58a295e10a3b6dab77564575122d521de9b0b1f99d56d7f25912` | `emupler-micro-msx1-corresponding-source.tar.gz` |
| `emupler/runtime/cores/micromsx2_libretro.so` | `9b80ac7165764b0e2927ca0e6b8a3f84d28312bb63ca47270375d8222f0543be` | `emupler-micro-msx2plus-corresponding-source.tar.gz` |
| `emupler/system/cbios_logo_msx1.rom` | `8ad88a4653e26bdbd4c38329fe0a115846e9aa0866b0ac1fe1dd2c260c9932b3` | `cbios_0.29a.orig.tar.gz` |
| `emupler/system/cbios_logo_msx2+.rom` | `cc89b76cbf87ee87ab6c84dbd26e3bad014d8bd30a1f1bbe0629d2f39a1ab87b` | `cbios_0.29a.orig.tar.gz` |
| `emupler/system/cbios_main_msx1.rom` | `921d35edf143f1fde8e53570f92f85e05854610d6a5ea76cce881f2f9040cd9c` | `cbios_0.29a.orig.tar.gz` |
| `emupler/system/cbios_main_msx2+.rom` | `f65adce74b52836f1e2a54d2f7e269859baa688b61c18bafbcf7496adfb440e3` | `cbios_0.29a.orig.tar.gz` |
| `emupler/system/cbios_sub.rom` | `95db258195d1dea673b3826a8ef3d4b747f87f93587ae66e137acd2e39c3c0f1` | `cbios_0.29a.orig.tar.gz` |

Retain the [Micro MSX1 MIT text](MSX1/MICRO-MSXX1-MIT.txt), its [Zig notice](MSX1/ZIG-0.17.1.txt) and retained libc++, libc++abi and libunwind texts in MSX1, and both cores' [C-BIOS BSD-2-Clause](MSX1/C-BIOS-0.29a-BSD-2-Clause.txt). The MSX2+ [core](MSX2/MICRO-MSX2-MIT.txt), [adapter](MSX2/ADAPTER-MIT.txt), [API header](MSX2/LIBRETRO-MIT.txt), AY8910, Z80 and LZ4 notices are separately retained in MSX2. The common full toolchain attribution texts in the installer remain intact; do not infer that every bundled toolchain component contributes to both cores.
