# Modified Amiberry source and dates

This package contains a modified Amiberry v8.5.0 build for EMUPLER. It is not the upstream release. Copyright and license notices are retained in the original files. See [GNU GPL v3](amiberry/LICENSE), [component notices](NOTICE-LEDGER.md), and the included [patches](patches/).

- **2026-12-18 to 2026-12-19:** narrowed Linux AArch64/libretro profile and compiled dependencies; explicit CD32 read-only CHD support and CD32 PVD identification. These changes are described in the existing offline README and recorded in the supplied patches.
- **2026-12-19:** expose native on-screen keyboard state and linear row-wrap to the EMUPLER frontend. The exact upstream-facing edits are in `patches/amiberry-native-osk.patch` and `patches/wrap-amiga.patch`.
- **2026-12-20:** omit the optional Warp/WRP decoder and its libxad-derived source, registrations and dispatch. Three modified source/build files are named in `patches/nowarp-CD32.patch`. The CD32 CHD path and native keyboard overlays remain.
- **2026-12-20 documentation revision:** identify the exact packaged digest and distinguish it from the fresh stock rebuild and give explicit instructions for rebuilding from edited sources. This documentation revision does not change compiled inputs or the core ELF.

The delivered source is already patched and remains in editable form. See [offline rebuild instructions](README-OFFLINE.md) for the ordinary stock or modified build commands. No game, firmware or user data is needed to compile.

- **2026-12-20 native-only trial:** retain the pre-existing native FPU arithmetic implementation. Compile out the optional SoftFloat backend, including its FPSP-derived tables; accept prior softfloat configuration without activating the removed backend. This is separate from the .52 documentation-only archive.
