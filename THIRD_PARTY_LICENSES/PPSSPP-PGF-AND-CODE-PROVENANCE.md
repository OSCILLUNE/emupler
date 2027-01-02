## 0.2.1 scope: restored PSP and replacement dialog font
The current core is 5225c79a901149163aa3e12c49cc0075fe04a101e07507ab8004fc22e0241006 (PPSSPP 2.0.1). Prior core and companion identities quoted below apply to earlier versions only. Use the exact final matched source map and relink kit for this build; never use the older archive alone. The code attributions and scoped license notices remain in effect. The dialog font is the new independent OFL EMU Dialog 24, not the historical PPGe raster atlas or the proprietary font files. See PPGe-EMU-Dialog-24/FONT-NOTICES.txt, both upstream OFL texts and the Unifont original COPYING.

Historical component notice follows; build labels, hashes and source locators refer to that snapshot only:

# EMUPLER-S: PPSSPP attribution and font boundary

Applies to the AArch64 PPSSPP core SHA-256 `ab2ca330be096e8f327c6eddbdd2a763f609e7ff94b55a2e1138e6790ebf4230`. Preserve the source headers, all applicable license texts and the matching corresponding-source/relink materials.

- **PPSSPP:** Henrik Rydgård and contributors; [PPSSPP v2.0.1 exact snapshot](https://github.com/hrydgard/ppsspp/tree/267700baf996270cbc17dc8df31d6f817f6a25b2). This PPSSPP combination follows GPL version 3, with each component's applicable terms retained.
- **PGF font handling code:** PPSSPP's `Core/Font/PGF.cpp` and `PGF.h` credit the JPCSP project for material adapted into the PSP font implementation. The [JPCSP PGF source](https://github.com/jpcsp/jpcsp/blob/master/src/jpcsp/format/PGF.java) is GPL version 3 or later. Preserve PPSSPP's embedded attribution and source files, including its `Core/HLE/sceFont.cpp`. The two compiled font-related objects are parser/HLE code. This attribution does not cover or authorize distribution of font files: no PGF fonts, Sony firmware, font pack, commercial ROM or BIOS are supplied. Not all titles render text the same without their expected font resources.
- **xBRZ:** Zenju's image scaler is included as compiled C++ code. Preserve its exact source notices and applicable MAME-linking exception text; the author's [xBRZ project](https://sourceforge.net/projects/xbrz/) identifies GPLv3. This notice does not add a standalone Arcade emulator.
- **PSPSDK, libretro, linked libraries, and toolchain:** keep the bundled project/per-file copyright, exceptions and permissions. This includes the LGPL FFmpeg/ATRAC component notices and modified-library relink instructions. Do not mix the PPSSPP-specific FFmpeg 3.0.2 with Studio/Player's separate FFmpeg 7.1.

The full [GNU GPL version 3](../LICENSE) text is included at the root of this
archive and in the matching PPSSPP source companion. This reference does not
replace the component-specific notices or change their license terms.

See [the exact xBRZ copyright and exception notice](PPSSPP-XBRZ.txt),
retained from the pinned PPSSPP source. The exception is not used as a permission
for any other linked component.
