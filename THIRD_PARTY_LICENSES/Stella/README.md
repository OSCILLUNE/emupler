# Stella: exact .60 core and companion

Core SHA-256: `40a4c444f59cf49296d315cd40fcd2fc8a8ff86a06864dcb85b7d65e44755d3e`.

See the [source index](../EMUPLER-0.2.0-SOURCE-INDEX.md) for the corresponding source filename and digest. Those are local staging references, not a public source offer.

The linked AtariNTSC object incorporates Shay Green's filter derived from nes_ntsc. See [the AtariNTSC notice](Stella-AtariNTSC-LGPL-2.1-or-later.txt) and [LGPL text](LGPL-2.1.txt). Keep the [nlohmann JSON 3.11.2 MIT text](Stella-JSON-3.11.2-LICENSE.MIT), [vendored attributions](Stella-JSON-vendored-attributions.txt), and the accompanying CC0 and Apache texts. Retain the Stella project, RSA/Thilo, libretro API, FSNode and OSystem notices included in this directory.

The exact stock rebuild link map records linked inputs from libc++.a, libc++abi.a, libunwind.a and libcompiler_rt.a (compiler_rt_zcu.o). See the retained Zig 0.17.1 [runtime notice](Zig-0.17.1-compiler-rt-LICENSE.txt) and component texts for [libc++](Zig-libcxx-LICENSE.TXT), [libc++abi](Zig-libcxxabi-LICENSE.TXT) and [libunwind](Zig-libunwind-LICENSE.TXT). This statement describes the observed inputs, not every file in those archives.

For AtariNTSC relinking, extract the Stella source companion and run `bash ./rebuild.sh` with Zig 0.17.1, LLVM 23.1.5 llvm-ar and llvm-strip, GNU Make, Bash, Python 3 and shasum. Check the stock output against the digest above. In a separate extracted working copy edit `source/src/common/tv_filters/AtariNTSC.cxx` (and its header if needed) and run `MODIFIED_SOURCE=1 bash ./rebuild.sh`; the replacement is `work/stella2023_libretro.so`. The corresponding source kit README provides full steps. A separate local one-object relink confirmed replacement of AtariNTSC; that test ELF is not included here. The finalized recipient install/source offer is not part of this package update.

The [linked runtime inventory](LINKED-RUNTIME.tsv) binds exact C++ runtime archive members to the shared Zig source supplement. The [compiler runtime inventory](COMPILER-RT-RETAINED.txt) identifies retained sections and checks source files in the separate linked Zig toolchain supplement. Retained sin/cos/exp code has musl-derived ports; [retain the full musl copyright](Zig-musl-COPYRIGHT.txt). Both companion archives and checksums are listed in the [source index](../EMUPLER-0.2.0-SOURCE-INDEX.md).
