## 0.2.1 scope: restored PSP and replacement dialog font
The current core is 5225c79a901149163aa3e12c49cc0075fe04a101e07507ab8004fc22e0241006 (PPSSPP 2.0.1). Prior core and companion identities quoted below apply to earlier versions only. Use the exact final matched source map and relink kit for this build; never use the older archive alone. The code attributions and scoped license notices remain in effect. The dialog font is the new independent OFL EMU Dialog 24, not the historical PPGe raster atlas or the proprietary font files. See PPGe-EMU-Dialog-24/FONT-NOTICES.txt, both upstream OFL texts and the Unifont original COPYING.

Historical component notice follows; build labels, hashes and source locators refer to that snapshot only:

# PPSSPP bundled libkirk — attribution and license scope

Private QA candidate, EMUPLER 0.2.1.1. Applies only to this PPSSPP core (SHA-256 `ab2ca330be096e8f327c6eddbdd2a763f609e7ff94b55a2e1138e6790ebf4230`), built from PPSSPP 2.0.1 commit `267700baf996270cbc17dc8df31d6f817f6a25b2`. Preserve original headers, notices, disclaimers, source and relink materials. The source companion is `EMUPLER-S-0.2.0-PSP-corresponding-source-and-relink.tar.zst`, SHA-256 `9f80cda4f2c18ba4365793d5b0cbf6f69f624698a3e97b9113e158c9e56a0a72`. Paths below refer to `psp-source-relink/source/PPSSPP/` in that archive.

| Exact source | Attribution and observed terms |
|---|---|
| `ext/libkirk/kirk_engine.c`, `kirk_engine.h` | Draan, with coyotebean, Davee, hitchhikr, kgsws, liquidzigong, Mathieulh, Proxima and SilverSpring credited; explicit GPL version 3 or later header. |
| `ext/libkirk/AES.c` | Vincent Rijmen, Antoon Bosselaers, Paulo Barreto; explicit public-domain statement with warranty/liability disclaimer and OpenBSD revision attribution. Preserve the exact header in `PPSSPP-LIBKIRK-AES.txt` and in source. |
| `ext/libkirk/bn.c`, `ec.c` | Copyright 2007–2022 Segher Boessenkool, explicit GPL version 2 or 3. Preserve exact headers, including modification notes. GPL version 3 route selected for the combination. |
| `ext/libkirk/SHA1.c` | Header credits David Ireland (DI Management Services Pty Limited; November 2000), adapted from A.M. Kuchling's Python Cryptography Toolkit version 1.0.0 (1995), based on earlier SHA code by Peter Gutmann. The exact archived file has no express separate license grant. The adjacent header does not supply a separate grant. |
| `ext/libkirk/amctrl.c` | Header credits tpu. The exact archived file has no express separate license grant. The adjacent header does not supply a separate grant. |

All six implementation files have matching object recipes in the companion `source-object-commands.json` and corresponding archived link object members. The complete files, not merely this attribution summary, are supplied in the source companion. The component is used in the PPSSPP GPLv3 combination; the rights-chain question for SHA1.c and amctrl.c is not resolved solely by that project-level choice.

Upstream owner Henrik Rydgård's response of 31 December 2026 in [PPSSPP issue #23697](https://github.com/hrydgard/ppsspp/issues/23697#issuecomment-8249229409) supports using PPSSPP's license for the early contributions, but expresses an assumption about the authors' intent and his own perspective. It is not an express license grant by every original author, proof of assignment, or a blanket permission to redistribute all components. This notice preserves provenance; it does not purport to add a license or alter the original files. The private QA candidate may be evaluated; public distribution of the PSP-containing build remains subject to rights-chain/legal review of these two exact files (or independently verified alternative with matching corresponding source). No proprietary BIOS, firmware, fonts or commercial games are included in this PSP runtime.
