# Atari-5200: exact .60 paired source

Core SHA-256: `18160d31abd49d014ae4e671b05709b91df658ebeba82c485c83502830dba86c`. See the [source index](../EMUPLER-0.2.0-SOURCE-INDEX.md).

The self-contained core/firmware source capsule has the exact a5200 source pin and the preferred Altirra 3.20 SuperKernel 5200 assembly files with shared editable font data and its required 1 KiB font input. It lacks unrelated Atari800 BASIC and contains no stock Atari firmware or game images. The [Altirra permission notice](Altirra-5200-PERMISSION.txt) is retained. The source of MADS 2.1.9 and its license are carried as optional build-tool inputs, without upstream examples or prebuilts.

Use Zig 0.17.1, LLVM 23.1.5 (llvm-strip), GNU Make, Bash, Python 3 and MADS 2.1.9. With MADS on PATH or selected by the MADS environment variable, run `bash rebuild.sh` from a fresh extraction. It assembles the 5200 replacement, checks equality to the C input, then builds and compares the stripped Linux AArch64 core. The 2 KiB replacement has SHA-256 `c329b5a04abce2c7aa55869286f2fcf1af98436c523dc4e8d10de5e65b630094`. Exact equality is a build check, not a separate grant for the a5200-specific wrapper. That wrapper’s scope and the recipient/public source offer remain open.
