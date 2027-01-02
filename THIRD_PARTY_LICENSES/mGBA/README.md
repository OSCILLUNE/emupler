# mGBA: exact .60 component notices

Core SHA-256: `7efb5d62d67381d90211534cbb3da48ae79879c4c2c955696017d0f8cb369f21`. See the [source index](../EMUPLER-0.2.0-SOURCE-INDEX.md).

The [file-level compiled-source list](COMPILED-SOURCE-SCOPE.tsv) records exact archived paths and digests, including the linked MPL-2.0 palette table in `mgba/src/gb/overrides.c`. Preserve the source headers and the [MPL text](MPL-2.0.txt). The included Blip_Buffer and inih objects have their own [Blip notice](Blip-Buffer-LGPL-2.1-or-later.txt), [LGPL text](LGPL-2.1.txt) and [inih terms](inih-BSD-3-Clause.txt). The API MIT notice applies specifically to the header. Desktop GUI fonts and SQLite are not linked and are not listed as shipped components.

To replace Blip, extract the exact mGBA companion. First run `JOBS=2 sh build-mgba.sh ./stock-build` using Zig 0.17.1, LLVM 23.1.5, GNU Make and CMake 3.31.6. Then edit `mgba/src/third-party/blip_buf/blip_buf.c` (plus its header if needed) in a separate extracted working copy and run `JOBS=2 sh build-mgba.sh ./modified-build`; use the resulting libretro ELF, not the original. The kit README explains the requirements. The existing independent local relink verified replacement of the Blip object. The indexed companion remains local staging.
