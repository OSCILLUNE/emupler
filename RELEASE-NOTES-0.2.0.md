# EMUPLER 0.2.0 — release notes

Release assets and exact download/source checksums are listed in [Downloads](DOWNLOADS.md). The [manual](MANUAL.md) lists the systems included in this release.

- The main menu and game library show the public version; About shows the full build identifier for troubleshooting.
- Preferences pages use clearer headings and **− / +** navigation where indicated. Open **Settings → Manual** for individual Game Controls, Emulation Info and Player / Studio instructions.
- Testing used a stock MPC Sample running firmware **1.4.0.8**. The .64 card-only check was historical; the owner later ran focused checks on physical build .67. Other firmware versions are unverified. Back up the entire card and its existing autorun before installation; see the manual for the card layout and safe exit.
- Single-disk Amiga ADF save/load is available; multidisk ADF and CD32 do not support this feature. CD32 needs two matching owner-supplied BIOS files and is rated Weak.
- NES is rated Perfect in Emulation Info for tested titles. Nestopia uses its built-in color decoder without the previously bundled palette presets or embedded cartridge database. An incorrect ROM header can affect timing or compatibility.
- Mega Drive is rated Good; some games behave differently. Sega CD is rated Depends.
- Player and Studio remain included for supported files and game-audio routes. The test package includes updated credits and source/relink documentation for the shared executable.

**SD card space:** about 100 MB to download (104.1 MB ZIP), about 208 MB extracted with all five games; removing only HIT SPEED (59.3 MB) leaves about 148.2 MB. A 256 MB card is a theoretical installation minimum, not a tested supported size. Use 512 MB or larger for a small library with saves; **1 GB recommended**, **64 GB or more** for large disc-image and media collections.

## Release build 0.2.0.69

The public label remains 0.2.0. About identifies release build 0.2.0.69. Build .69 is a version-only launcher/runner rebuild over the accepted .68 runtime, plus packaging-only normalization of debug metadata in three cores. The .69 runtime passed a fresh exFAT-card VM installation: all 226 installer checksums, About, and Atari XL/XE launch, B3 exit, save, reopen and load. That earlier targeted pass did not rerun the bundled games or MSX routes. The .68 B3 and homebrew checks below are historical. On a physical MPC Sample running stock firmware 1.4.0.8, the owner confirmed About 0.2.0.69, two-press B3 exit from SNES and Game Boy, HIT SPEED CHD save, reopen and load, and Shift+B3 return to stock. These focused checks do not certify every core, game or firmware version. Independent offline source rebuilds reproduced the released application and Studio/Player binaries exactly. The rebuilt Atari800 core also matched after the documented debug-only normalization.

The preceding package containing these exact executable and game bytes was also tested in a fresh 512 MiB exFAT VM image after invoking autorun manually: five bundled games, MSX1 and MSX2 launch and B3 exits, and MSX2 save, reopen and load passed. The final package preserves the tested executable and game bytes.

Save states created in earlier private builds may not be recognized for Atari XL/XE, MSX1 or MSX2 because this release normalizes non-executable debug metadata for those cores. The old files are not deleted; cartridge saves and normal gameplay are unaffected.

The Amiberry source companion restores the exact upstream editable UAE filesystem helper and historical CPU-independent sinc tool without changing the shipped executable or generated table.

## Private build 0.2.0.68: B3 exit verification

- Four shutdown faults after an otherwise successful return were fixed: Supafaust (SNES), Gearsystem (Master System, SG-1000 and Game Gear), the NeoPop-based Beetle NGP (Neo Geo Pocket), and Stella (Atari 2600). The affected mappings are retained only for that game process’s lifetime; genuine failures are still reported.
- In exact runtime QA, 29 normal runs returned cleanly across 25 shipped launch IDs, including aliases and repeated titles. Three deliberately triggered errors remained distinct: missing PC Engine CD syscard3 BIOS before launch, corrupted NES ROM at startup, and a forced post-first-frame fault classified as GAME STOPPED UNEXPECTEDLY.
- SNES save, exit, reopen and load passed in the QA VM. On physical MPC Sample, the owner confirmed the SNES B3 error no longer appeared and accepted the NES and Game Boy titles. The owner also accepted focused exit checks in Master System/Game Gear, Atari 2600 and Neo Geo Pocket. These checks do not certify every game or firmware version.
- Home and Library retain the 0.2.0 public label; About showed 0.2.0.68 in that private build.

## Private build 0.2.0.65

- **NOTE REPEAT = L**, **STOP = R** during SNES, GBA and CD32 gameplay. **NOTE REPEAT = L1**, **STOP = R1** on PlayStation. Save-menu and other explicit Back actions are unchanged.
- The in-app Game Controls and PlayStation format notes match this build. PlayStation accepts standalone ISO and supports save states for recognized BIN/CUE layouts as well as CHD.
- The shoulder mapping, Game Controls text and LED press/release behavior were checked in a local test; see the focused .67 hardware confirmation below. No emulator cores changed.

The release contains five original games: ArpeggiGator: The Swamp Sessions 1.3 (NES), SampleTERM: Hammer Repair (PlayStation), Magaretto: Encore Journey 10–25 (Super Nintendo), Magaretto Pocket (monochrome Game Boy), and HIT SPEED 5.19 (PlayStation, CHD).

## Atari platform lineup

The 0.2.0 candidate includes Atari 2600, 5200, 7800 and Atari XL/XE. Atari XL/XE uses Atari800 with built-in Altirra replacement firmware and retains its own control profile and native on-screen keyboard. Atari Lynx is deferred to 0.2.1.

## Sega 8-bit (Gearsystem)

Gearsystem uses standard cartridge detection without the previously bundled override database. Master System and Game Gear are rated Depends. SG-1000 is rated Good. These are practical guides, not guarantees: Micro Machines (Master System) and The Majors – Pro Baseball (Game Gear) did not start in physical MPC testing, while the tested SG-1000 title Safari Hunting ran.

See the [user manual](MANUAL.md) and [licenses and notices](LICENSES.md). No commercial games or original console firmware are bundled.

### Private build 0.2.0.66 media verification

- PlayStation adds standalone single-track BIN and IMG to CHD, ISO and CUE with local tracks. Choose CUE when the image includes one.
- Sega CD keeps CHD; 2048-byte-sector ISO and standard local CUE/BIN booted and restored states in the native BlastEm test. Mixed-track CUE was checked by its parser only. B1 opens save/load where eligible. See the focused .67 hardware confirmation below.

### Private build 0.2.0.67 PlayStation CUE verification

- A shared CUE validator reconciles the launch helper, direct launch and state identity for supported single-file or multi-file BINARY images with local data/audio tracks. Select the CUE, not individual tracks. Unsupported track paths or encodings are rejected.
- 25 fixture checks passed. Exact ARM .67 checks confirmed the data/audio route and state restore. The existing CTR and Sega CD save IDs remain unchanged from .66. No new emulator core is introduced. This evidence covers the historical .67 candidate.

### Physical build 0.2.0.67: focused owner checks

- On physical MPC Sample (build .67), the owner confirmed Crash Team Racing save/load. That check does not cover every disc layout.
- On physical MPC Sample (build .67), the owner confirmed Sega CD save/load on a tested title. Lords of Thunder stopped after the logo; Sega CD remains Depends. Mixed-track CUE gameplay/audio is not a hardware pass.
- The owner confirmed L/R on physical MPC Sample in SNES and Game Boy Advance titles. The PSX and CD32 mappings are documented, not a new shoulder-button hardware test for those systems.
