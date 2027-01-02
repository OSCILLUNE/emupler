# Studio / Player — linked toolchain and notices

The shared AArch64 application was built with Zig 0.17.1 and targets GNU libc ABI 2.34. The target needs system libc and libm dynamically; those shared libraries are not distributed here. The exact stock build's retained compiler runtime comes from Zig's compiler_rt_zcu.o. Editable sources are in Zig 0.17.1's compiler_rt.zig and compiler_rt/ tree, with standard-library source dependencies; the attached recipe records the exact toolchain. Retained math functions include ports whose source headers identify musl, licensed under MIT. Preserve Zig's full MIT notice and the verbatim musl COPYRIGHT (including its named upstream attributions).

The AArch64 startup entry point links Zig 0.17.1's vendored glibc sysdeps/aarch64/start.S. Its source header grants unlimited permission to link/distribute the compiled file in another program, with LGPL 2.1 or later applying otherwise. Do not equate the target ABI number with the source version. Keep the Zig vendored glibc LICENSES with the exact source cross-reference. FFmpeg sources and licenses are identified separately.

These inputs do not include a retail ROM or BIOS. For source companion names, checksums and availability, see the source index and Downloads.

Exact editable toolchain source addendum archive SHA-256: 660233b022af5bc5a77f8d66457b3e0a000cdb7b1d0a0608187b682c6abce202. See the accompanying source index.
