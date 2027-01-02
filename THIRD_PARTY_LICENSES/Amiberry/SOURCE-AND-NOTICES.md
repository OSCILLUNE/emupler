# Amiberry 8.5.0: exact core and corresponding source

This notice identifies the shipped build and source material; applicable component licenses govern redistribution. The existing native FPU implementation is retained; the optional SoftFloat/FPSP backend is omitted. FPU-dependent workloads and non-stock configurations are not guaranteed.

ELF: `emupler/runtime/cores/amiberry_libretro.so`, SHA-256 `02654476379ee03331437b78da9be263345c55c50c3141215b2d66acbc5fdb55`.
Exact source companion: `sources/amiberry-source.tar.gz`, SHA-256 `e80eb0cab4cb84141cb65162d3de2fb002ebf0f1a8f2f99aaeef86abb6cd617d`.
See CHANGE-NOTICE.md, the source's README-OFFLINE.md, and scoped component license texts. GPLv3 and applicable retained notices remain with this ZIP. The matching source and notices are in the runtime source companion listed in the release downloads.

The matching source member includes the exact upstream editable filesys.asm, filesys_helpers.asm and converter filesys.sh alongside the unchanged generated UAE guest filesystem byte table. The dual-licensed helper notice is preserved; see the bundled GPLv3 text and the source ledger. The matching historical standalone sinc generator and its GPLv2 COPYING are also included; no tool is linked into this ELF. Original generators were identified, not freshly run.
