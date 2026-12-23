# Downloads

**EMUPLER 0.2.0** for the **AKAI MPC Sample on firmware 1.4.0.8**. Other firmware versions are unverified. [Release page](https://github.com/OSCILLUNE/emupler/releases/tag/v0.2.0).

| File | Size | Description |
| --- | ---: | --- |
| [emupler-0.2.0.zip](https://github.com/OSCILLUNE/emupler/releases/download/v0.2.0/emupler-0.2.0.zip) | 104.1&nbsp;MB | SD card installation package |
| [emupler-0.2.0-corresponding-source.zip](https://github.com/OSCILLUNE/emupler/releases/download/v0.2.0/emupler-0.2.0-corresponding-source.zip) | 75.3&nbsp;MB | Matching runtime source, notices and rebuild/relink instructions |
| [emupler-0.2.0-game-notices.zip](https://github.com/OSCILLUNE/emupler/releases/download/v0.2.0/emupler-0.2.0-game-notices.zip) | 7.7&nbsp;KB | Bundled game-image hashes and third-party notices |
| [SHA256SUMS.txt](https://github.com/OSCILLUNE/emupler/releases/download/v0.2.0/SHA256SUMS.txt) | 286&nbsp;B | SHA-256 checksums for all three ZIPs |

The matching runtime source archive contains SOURCE-INDEX.md, BINARY-SOURCE-MAP.tsv and SOURCE-INPUTS.tsv, with the exact notices and instructions for rebuilding the application and relinking the Studio/Player media library.

**Earlier .67 QA checkpoint:** build `0.2.0.67` retains the shoulder-button changes and expands the recognized PlayStation CUE layouts, including local audio tracks. Sega CD retains the .66 disc format support. On physical MPC Sample (build .67), the owner confirmed Crash Team Racing save/load. That check does not cover every disc layout. On physical MPC Sample (build .67), the owner confirmed Sega CD save/load on a tested title. Lords of Thunder stopped after the logo; Sega CD remains Depends. The owner confirmed L/R on physical MPC Sample in SNES and Game Boy Advance titles. The PSX and CD32 mappings are documented, not a new shoulder-button hardware test for those systems. About displays the full four-part build identifier; the published version label remains `0.2.0`.

The release contains five original games: ArpeggiGator: The Swamp Sessions 1.3 (NES), SampleTERM: Hammer Repair (PlayStation), Magaretto: Encore Journey 10–25 (Super Nintendo), Magaretto Pocket (monochrome Game Boy), and HIT SPEED 5.19 (PlayStation, CHD).

The download is internal build 0.2.0.69. See the [final .69 physical and VM checks](RELEASE-NOTES-0.2.0.md#release-build-02069). On a physical MPC Sample running stock firmware 1.4.0.8, the owner confirmed About 0.2.0.69, two-press B3 exit from SNES and Game Boy, HIT SPEED CHD save, reopen and load, and Shift+B3 return to stock. These focused checks do not certify every core, game or firmware version. The preceding build 0.2.0.68 fixed spurious B3 exit errors on affected cores and included the updated NES and new DMG homebrew. The owner accepted both games on physical MPC Sample and confirmed that the SNES B3 error no longer appeared. See the [0.2.0.68 QA scope](RELEASE-NOTES-0.2.0.md#private-build-02068-b3-exit-verification). The public label remains 0.2.0; About reports 0.2.0.69. The preceding .68 B3 and homebrew checks are historical.

## SD card capacity and save states

Save states created in earlier private builds may not be recognized for Atari XL/XE, MSX1 or MSX2 because this release normalizes non-executable debug metadata for those cores. The old files are not deleted; cartridge saves and normal gameplay are unaffected.

The installer is about 100 MB to download (104.1 MB ZIP). The complete package occupies about 208 MB after extraction (about 213 MB allowing for typical 32 KiB allocation units). The EMUPLER application, runtime and documentation without the five games occupy about 144 MB. HIT SPEED is a 59.3 MB CHD; deleting only that optional ROM leaves about 148.2 MB. If you do not want any bundled games, the bundled game images total about 63.5 MB. Do not remove runtime files, notices or your existing MPC-Sample folder.

| SD card capacity | Guidance |
| --- | --- |
| 256 MB | Theoretical installation minimum on an empty, compatible card; not tested at this capacity. Little space remains for saving. |
| 512 MB | Practical for older systems and saves; check actual free space. |
| 1 GB+ | Recommended for CD-ROM games; allow extra space for disc images, saves and recordings. |
| 64 GB+ | Recommended for a large library of disc images, music and video. |

Installation was tested on a formatted 4 GB exFAT card. Use a card and filesystem supported by your MPC Sample. Capacity alone does not establish hardware compatibility. Leave at least 64 MB of usable free space for saves and working files when possible; large libraries and recordings require more.

### Save-state space

Save states are stored separately from ROMs in `emupler/state-s/`. Supported games have four slots; sizes depend on the emulator core and game. Examples are approximate decimal KB/MB, based on the pinned core's fixed state payload or existing QA measurements:

| System / example | Approx. per slot | Four slots |
| --- | ---: | ---: |
| NES — 240p Test Mini | 22 KB | 88 KB |
| Game Boy / Color — 240p Test Mini / Big2Small | 203 KB | 0.81 MB |
| Sega CD — tested CUE/ISO media | 1.05 MB | 4.28 MB |
| PlayStation — HIT SPEED / SampleTERM | 4.46 MB | 17.83 MB |

The PlayStation sizes follow the fixed PCSX-ReARMed serialization size, not a measurement from every game. SNES (including Magaretto), GBA, and other supported systems can have variable state sizes; no universal per-title size is promised. EMUPLER's save-store accepts payloads up to 32 MiB per slot (plus a small header) and writes a temporary replacement before overwriting an occupied slot. Four maximum-sized slots can consume roughly 134 MB per game, and replacing one can temporarily require another 34 MB. The limit is a ceiling, not a typical save size. In-game saves, additional ROMs, audio/video files and Studio recordings take extra space. Not every system supports save states.

## Verify the download before installing

Expected SHA-256 for the release assets:

```text
2ed753035025d7bd405a00b0164197b02fd314972c9591089d6a3e35501141e2  emupler-0.2.0.zip
28bd105d8c377f7f6de876794548285782caf82c5246b0fd28e63f41ce9022ee  emupler-0.2.0-corresponding-source.zip
eb958f5eef41ebf965c8ce1739647f8c98df096fc46896888f260de5fb1b6588  emupler-0.2.0-game-notices.zip
```

From the folder where you saved the ZIP, run the command for your computer:

| System | Command |
| --- | --- |
| macOS | `shasum -a 256 emupler-0.2.0.zip` |
| Windows (PowerShell) | `Get-FileHash -Algorithm SHA256 .\emupler-0.2.0.zip` |
| Linux | `sha256sum emupler-0.2.0.zip` |

Compare all 64 hexadecimal characters with the SHA-256 shown above; letter case does not matter. If the checksum differs, or no official checksum is shown, **do not install**. Download the file again from the verified release page if the first copy does not match.

Read the [manual](MANUAL.md) before changing your SD card. See [licenses and notices](LICENSES.md) for what accompanies the release.

The game-notice ZIP contains only exact image identifiers and applicable notices; it does not contain privately held original game source or separate audio/art. [HIT SPEED 5.19](https://github.com/OSCILLUNE/hit-speed/releases/tag/v5.19) is available separately under its own stated terms.
