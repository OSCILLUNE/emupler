# Supplemental linked-asset notices for the exact Amiberry core

Scope: 02654476379ee03331437b78da9be263345c55c50c3141215b2d66acbc5fdb55. The optional Warp decoder is not in this ELF; see CHANGE-NOTICE.md for the change.

- Libretro on-screen keyboard 8×8 VGA glyphs: Marcel Sondaar / International Business Machines, public domain per upstream SDL's explicit glyph notice. A reformatted subset of SDL's header representation (all 190 glyphs, identical data). Keep the original glyph credit and conservative SDL wrapper notice from SDL-Zlib-and-font-notice.txt (Sam Lantinga). Exact linked 1,520 bytes matched SDL 3.4.0 and in-tree data; SHA-256 b17e8983b9552a2243dfb55e8122ab880865e5001de409aad0e02204ed41a262.
- 5×7 LDP/statusline font: Dimitris Panokostas, original Amiberry change of Jan 28 2026 (commit 9097f5d1b99f88553632afde43cf7642df20f59c, PR #1775), under project GNU GPL v3 licensing. The exact table is newly added by the original focused commit, absent from its parent 8054f74c81af86d945434e91bfdfbdd0fca159e6, and byte-identical to linked glyph data. No third-party font reference or different per-file grant is recorded. Keep Amiberry authorship credit and GPL v3 text; do not describe this separate font as SDL/public-domain or WinUAE inherited. Exact linked 448-byte SHA-256 958a2f324a58dad40f1bca46980131ba9f5d8fb6263c816c8ffa81bc7f4422f1.

Primary records:
- https://raw.githubusercontent.com/libsdl-org/SDL/release-3.4.0/src/render/SDL_render_debug_font.h
- https://github.com/BlitterStudio/amiberry/pull/1775/commits/9097f5d1b99f88553632afde43cf7642df20f59c
- https://raw.githubusercontent.com/BlitterStudio/amiberry/9097f5d1b99f88553632afde43cf7642df20f59c/LICENSE
