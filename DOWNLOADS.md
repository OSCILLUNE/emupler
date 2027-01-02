# EMUPLER 0.2.1 downloads

Find EMUPLER releases on [GitHub Releases](https://github.com/OSCILLUNE/emupler/releases). Obtain the matching installer, corresponding source and checksum manifest for the same version.

| File | Approximate size | Purpose |
| --- | ---: | --- |
| `emupler-0.2.1.zip` | 111 MB | Complete SD card installation, including the five original bundled games |
| `emupler-0.2.1-corresponding-source.zip` | 185 MB | Matching editable materials, source, notices and rebuild/relink instructions (do not copy it to your SD card) |
| Game notices | Included | Exact game-image terms, scope and checksums included with the installer and matching companion |
| `SHA256SUMS.txt` | — | Checksum manifest of the exact published files |

Use the sizes and SHA-256 values supplied beside the corresponding release files. Do not mix files or checksums from different versions.

## Verify the download before installing

1. Download the installer and accompanying checksum file from the same release. Save the independently supplied SHA-256 for the installer; the checksum file is not a substitute for checking its provenance.
2. On macOS, run `shasum -a 256 emupler-0.2.1.zip` in the folder containing the download. On Linux, run `sha256sum emupler-0.2.1.zip`. On Windows PowerShell, run `Get-FileHash -Algorithm SHA256 -LiteralPath 'emupler-0.2.1.zip'`. Compare the complete result to the independently supplied checksum; stop if they differ.
3. Extract the verified ZIP on your computer and copy every extracted file into the appropriate empty SD installation directory. See the [standalone installation](MANUAL.md#standalone-installation--empty-backed-up-card) or [adding EMUPLER to Antonio](MANUAL.md#add-emupler-to-an-existing-antonio-atb-card). Do not copy the ZIP itself or an extra parent folder, and do not merge old installations.
4. Verify all entries in `SD-SHA256SUMS` from the exact selected SD installation directory, and compare the copied manifest's SHA-256 to the manifest in the verified extraction. Follow the [manual's checksum steps](MANUAL.md#verify-the-copied-files) including the Windows procedure. A missing file, empty manifest or mismatch is a failed check; reinstall from the complete verified archive rather than patching individual files.

## Source and notices

The corresponding-source companion is for recipients to inspect, rebuild, modify and relink the applicable software; it includes the exact component notices, binary-source crosswalk, source kits and recipe/tool for modified local builds, including required integrity-pin/manifest updates. It is not an SD payload. Preserve the applicable component and game-image notices. See [licenses](LICENSES.md) and [game-image terms](GAMES-LICENSE.txt).
