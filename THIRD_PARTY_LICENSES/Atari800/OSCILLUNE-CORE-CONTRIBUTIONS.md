# OSCILLUNE original contributions for this Atari800 combination

The OSCILLUNE rights holder granted an additional GPL-2.0-or-later permission, on 2 January 2027, for the following **own contributions only**: original EMUPLER replacement glyphs (the alphanumeric source and independently authored punctuation), the original local Atari800 native-keyboard adaptation, the original project trim changes, and original cart metadata cleanup. The pre-existing GPL-3.0-or-later grant remains effective. Third-party and inherited upstream code, firmware, fonts, and other material are excluded from this grant; original upstream/per-file terms and credits remain.

The two exact replacement-font files now carry GPL-2.0-or-later SPDX identifiers; the corresponding generated-file additions in the local trim patch use the same markers. These are license labels only; all 2,048 font bytes, graphics, firmware, engine and control behavior remain unchanged. The table's alphanumeric glyphs regenerate from the original project glyph source (each seven-bit-row value shifted left two positions and padded with a blank eighth row; lowercase uses the same uppercase shapes). The punctuation is the project's separately authored 30 entries. The retained native mapper is a derivative of the upstream GPLv2 adapter: nothing in this notice purports to relicense the inherited implementation or grant a subsequent GPL version on anyone else's behalf. Its full original source and the pinned upstream comparator remain present.

Exact original and current source hashes, relative to this kit:

| File | Original SHA-256 | Current SHA-256 |
| --- | --- | --- |
| `source/libretro/emupler_font.i` | `fce803f00f52e21947eacd2c13d24de2de23ecf0f25e5f4f46651c31d0ee9423` | `b4c44ded411fd81f2323fe83471d27bcd300d1c71c14b3caa27b690c81574fcc` |
| `source/libretro/emupler_pixel_source.h` | `46ac32ec7a6eb2229bea652697089c22c69772ff7a575c9c34b494796c5307da` | `f60737ee20ca0579918712ea955c50a9059de83804fd5fd0314f422f3afb848b` |
| `build-records/native-keyboard-mapper.c` | `cc8fdf1bba8b250afc32420c898a0308a72bfdf13bcdfd48be7a70a9cf147077` | `cc8fdf1bba8b250afc32420c898a0308a72bfdf13bcdfd48be7a70a9cf147077` |
| `build-records/atari800-trim.patch` | `28280b070a0d4d818374e0238b3381a0eba36f14f9890f7f8486ccdac9f2a900` | `081ec797f365a6cc75ea545d12d386a867798b30b6121fa3c275123b82cffe85` |
| `build-records/remove-cart-metadata.py` | `19e157c053dc8ff4ee6938544e25c48d253f2b01af74ca43a6935e2b52200ea5` | `19e157c053dc8ff4ee6938544e25c48d253f2b01af74ca43a6935e2b52200ea5` |

The shipped core combines the retained upstream adapter under GPL version 2, engine portions under their original GPL-2.0-or-later, and the newly compatible project contributions under the version 2 option of GPL-2.0-or-later. Other components retain their distinct licenses. This is not a blanket grant or claim regarding independently distributed cores, unlinked optional platforms, proprietary firmware, or the user's media.

See COPYING-GPL-2.txt for GPLv2. Two dormant upstream Raspberry Pi files in this broader source tree retain their own GPL-3.0-or-later terms: source/atari800/src/atari_rpi.c and source/atari800/src/gles2/video.c. They credit the Portable ZX-Spectrum contributors, are **not** compiled or linked in the exact ARM64 libretro build, and remain unchanged. COPYING-GPL-3.txt contains their separate GPLv3 license text.
