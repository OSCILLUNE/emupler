# Notices and licensing inventory: candidate exact configured build

Original in-file notices are retained. The complete upstream main license and authors file are under amiberry/. This inventory identifies license texts and notices; it is not legal advice or authorization to publish.

- Amiberry / UAE and the direct libretro core: upstream GPL v3 licensing, with per-file author/grant notices; corresponding source is distributed as source, with build scripts, patch history and pinned dependencies.
- libco (higan-emu/byuu): ISC; see amiberry/libretro/libco/LICENSE and architecture source.
- libretro-common: original MIT and other per-file grants/credits retained in the selected headers and source; pin is in README-OFFLINE.md.
- Lhasa: ISC, see amiberry/external/lhasa/COPYING.md plus decoder source notices.
- Original LZX: GPL-3.0-or-later; see amiberry/src/archivers/lzx/lzx.cpp and main GNU GPL text.
- WRP / libxad is not compiled or distributed in this candidate. The WRP source directory and registration are absent.
- FloppyBridge startup wrapper: Robert Smith, 2021–2023. Public-domain Unlicense dedication and requested credit in amiberry/external/floppybridge/src/floppybridge_lib.cpp. No external DLL or shared library included.
- 7-Zip/LZMA SDK subset: Igor Pavlov; source headers retain the original public-domain notices where supplied.
- xDMS: public-domain source notices retained; kjmp2: permissive attribution notice is retained in the source.
- MAME CD CHD subset: BSD-3-Clause; Aaron Giles, Vas Crabb, Olivier Galibert, R. Belmont, Couriersud and Miodrag Milanovic as attributed on individual included files. See notices/BSD-3-Clause.txt and notices/per-file-markers.tsv together with source headers. Four companion headers lack their own marker; their compiled companion implementation or enclosing upstream component carries the documented notices. Colin Plumb's MD5 is public domain and retained in source; it is not an allocated object of the stripped core.
- dr_flac: decoded by the selected MAME FLAC adapter using the same pinned header, with upstream public-domain/MIT-0 alternatives and acknowledgments retained under amiberry/libretro/dr_flac.h. Exactly one implementation is compiled. No external libFLAC.
- utf8proc: JuliaStrings/utf8proc 2.6.1 original MIT and Unicode 13.0.0 data permission collected in notices/UTF8PROC-2.6.1-LICENSE.md. Retained in source even where only debug/nonallocated sections were present in prior map.
- nlohmann JSON: single-header MIT source retains author and third-party comments/notice. Exact upstream v3.11.3 MIT grant text is in notices/Nlohmann-JSON-v3.11.3-LICENSE.MIT (https://raw.githubusercontent.com/nlohmann/json/v3.11.3/LICENSE.MIT).
- zlib: see zlib/LICENSE and original notices.
- Dear ImGui headers retained where used, under MIT; see amiberry/external/imgui/LICENSE.txt.
- Software-accuracy SoftFloat/FPSP backend omitted from this native-only trial, including its tables. Existing native FPU code/credits remain in the source. No claim is made about historical FPSP grant.
- Toolchain: toolchain runtime notices included for Zig, LLVM libc++, libc++abi and libunwind, plus glibc notices. Dynamically needed on the target: libc.so.6, libm.so.6. Compiler runtime and glibc nonshared dependencies are ordinary pinned toolchain parts rather than emulator-specific blobs.

No additional rights to system BIOS files, AROS binaries, WHDLoad, games or third-party assets are implied.
