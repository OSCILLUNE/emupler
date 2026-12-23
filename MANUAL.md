# EMUPLER 0.2.0 manual

## SD card capacity and save states

Save states created in earlier private builds may not be recognized for Atari XL/XE, MSX1 or MSX2 because this release normalizes non-executable debug metadata for those cores. The old files are not deleted; cartridge saves and normal gameplay are unaffected.

Magaretto Pocket uses a logo-free DMG cartridge with a GBX footer and mGBA high-level boot emulation. No Nintendo BIOS is supplied or required for this bundled game; original Game Boy hardware boot is not claimed.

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

## Prepare the SD card

1. Confirm that your unit is an AKAI MPC Sample on firmware **1.4.0.8**. Hardware testing for this 0.2.0 release series used stock **1.4.0.8**; other firmware versions are unverified. Download the release archive from [Downloads](DOWNLOADS.md), verify its SHA-256 and follow its bundled installation instructions.
2. With the MPC off, back up the entire SD card to your computer. Keep a separate copy of your MPC Sample projects (including the card’s MPC-Sample folder if present), personal samples and recordings, and game saves. Back up and move any existing autorun files or folder out of the way. Do not merge autorun setups or mix builds. An older build can leave stray files; start with a separate backed-up card or follow the approved update procedure instead of copying on top. If you need to revert, power off, return the card to your computer and restore the backed-up autorun files and matching installation together. Do not mix the restored files with a newer installation. An SD-card rollback does not require reinstalling firmware.
3. Extract the approved archive, keeping its layout. At the root of the card, `autorun.sh` and the `emupler/` folder sit next to each other; do not place them inside another folder. Leave the packaged runtime and checksum files intact. Game folders go under `emupler/roms/` and BIOS files under `emupler/system/`, not a `bios/` subfolder. Create the listed media folders as needed. Do not install anything into the MPC’s internal system or bypass checks.
4. Copy only files you are authorized to use. Extract game archives before copying. Keep CUE files and every track they reference together, matching the names in the CUE exactly. Eject the card from your computer before removing it.
5. To leave a game, press **B3** twice. Back at Home, hold **Shift** and press **B3** twice to close EMUPLER. Stop playback/recording and wait for any save, trim or file operation to finish first. Turn the MPC off before removing the card. Do not pull it to escape a freeze.

## EMUPLER does not start

1. Power the MPC off before removing the card. Do not reformat the card or reinstall firmware to diagnose an SD-card launch issue.
2. On your computer, verify the ZIP SHA-256 from Downloads and compare the extracted card layout. At the root, autorun.sh must sit beside emupler/. Avoid extra folder nesting and mixed autorun files. Use the packaged checksums to check the extracted files.
3. If it still does not start, power off and restore your known-good autorun files together with their matching installation from the backup. Eject the card safely before trying again.

## Navigate

- Turn **DATA** to browse; press **DATA** to open or launch. On Home, **B3** opens Settings, labeled **Preferences** on screen. **K3** changes the color theme where shown. **STOP** or **B3** goes back where the footer says **STOP/B3: BACK**; follow **STOP** where B3 is not offered.
- Use **Settings → Manual** for **Navigation Controls**, **Game Controls**, **Emulation Info**, **Player / Studio** and **About**. Home and the game library show the public version **0.2.0**. About shows the full build identifier; include that identifier when reporting a problem.
- **− / +** changes pages in Interface, BIOS, System Info, Navigation Controls, the Emulation Info list and Player / Studio as indicated. Inside an Emulation Info detail, **− / +** changes system; **DATA** changes pages for that system where available. **Settings → BIOS** checks files; where **DATA PRESS: REFRESH** is offered, press **DATA** to refresh. Detection does not verify ownership or guarantee that the image is correct.

### Shoulder buttons during play

| System | NOTE REPEAT | STOP | Other shoulder buttons |
| --- | --- | --- | --- |
| Super Nintendo, Game Boy Advance, Amiga CD32 | L | R | — |
| PlayStation | L1 | R1 | ERASE = L2; PLAY = R2 |

The mapped buttons light up in gameplay and change on press, then return to idle on release. **STOP** still means Back in the save-state menu and anywhere the app footer says so. **− / +** stays available for switching systems in the game library. In-game actions depend on the title. The owner confirmed L/R on physical MPC Sample in SNES and Game Boy Advance titles. The PSX and CD32 mappings are documented, not a new shoulder-button hardware test for those systems.

## Game folders and firmware

Paths in the table are relative to `emupler/roms/`. BIOS filenames are relative to `emupler/system/`; preserve the spelling and case shown. These are routes present in the release, not a title-by-title compatibility promise or release clearance. A supported extension does not guarantee every title works.

| System | Game folder | Accepted media and firmware |
| --- | --- | --- |
| NES | `nes` | `.nes`; no external BIOS. |
| Super Nintendo | `snes` | `.sfc`, `.smc`; no external BIOS. |
| Game Boy / Color; Game Boy Advance | `gb`; `gba` | `.gb`, `.gbc`; `.gba` respectively. No external BIOS. |
| PlayStation | `psx` | Supported `.chd`, single- or multi-track `.cue` with local BINARY data/audio tracks, or standalone single-track `.iso`, `.bin`, or `.img`; built-in HLE, no external BIOS required. |
| Atari 2600 / 5200 / 7800 | `atari/2600`, `atari/5200`, `atari/7800` | 2600: `.a26`, `.bin`, `.rom`; 5200: `.a52`, `.bin`; 7800: `.a78`, `.bin`. Put ambiguous files in the exact system folder. 5200 uses a built-in replacement; 2600/7800 do not require external BIOS. |
| Atari XL/XE (Atari800) | `atari/xl-xe` | `.atr`, `.xex`, `.car`; uses built-in Altirra replacement firmware. No original BIOS required. |
| Master System / SG-1000 / Game Gear | `sms`, `sms/sg1000`, `gamegear` | `.sms`, `.sg`, `.gg` respectively; no external BIOS. |
| Mega Drive / Genesis | `md` | `.md`, `.gen`, `.bin`, `.smd`; no external BIOS. |
| Sega CD | `md/segacd` | Supported `.chd`; 2048-byte-sector `.iso` and standard local `.cue` + `.bin` tested in the native emulator; supply a matching regional BIOS as `bios_CD_U.bin`, `bios_CD_E.bin` or `bios_CD_J.bin`. |
| Sega 32X | `md/32x` | `.32x`; supply `32X_M_BIOS.bin` and `32X_S_BIOS.bin`; `32X_G_BIOS.bin` is optional. |
| Commodore 64 | `c64` | `.crt`, `.prg`, supported `.d64` or `.m3u`; built-in replacement ROMs, optional drive ROM below. |
| Amiga A500 / CD32 | `amiga`, `amigacd32` | A500: `.adf` and `kick34005.A500`. CD32: supported `.chd` or `.cue` + its referenced `.bin`, with both `kick40060.CD32` and `kick40060.CD32.ext`. |
| MSX | `msx`, `msx/MSX1`, `msx/MSX2` | Unbanked 16 or 32 KiB `.rom`. Flat files use MSX1; MSX2 uses the MSX2+ route. Replacement C-BIOS images included; no external BIOS required. Disks and tapes are unsupported. |
| PC Engine / PC Engine CD | `pce`, `pce/CD` | `.pce` cartridges do not require a BIOS. CD uses a `.cue` with its original local tracks and your own `syscard3.pce` (256 KiB); no CD CHD. |
| Neo Geo Pocket / Color | `ngp` | `.ngp`, `.ngc`, `.ngpc`, `.npc`; no external BIOS. |

Gearsystem uses its normal cartridge detection without the previously bundled title-specific override database. Some releases may need a different timing or mapper and are not guaranteed. On Sega 8-bit systems, Pad 3 and Pad 4 are console buttons 1 and 2; SAMPLE SELECT is reset. TAP TEMPO sends Pause on Master System and Start on Game Gear.

Master System and Game Gear are rated Depends. SG-1000 is rated Good. These are practical guides, not guarantees: Micro Machines (Master System) and The Majors – Pro Baseball (Game Gear) did not start in physical MPC testing, while the tested SG-1000 title Safari Hunting ran.

In Emulation Info, **Mega Drive** is Good, **Sega CD** is Depends, and **32X** and **Amiga CD32** are Weak. These are practical guidance, not guarantees. Results vary by title. NES uses the region and hardware information in the ROM header when no external database is supplied. Some copies may run at a different speed or fail to start if the header is incorrect. In earlier .58 hardware testing, Dynamite Headdy and Dune: The Battle for Arrakis ran, while Vectorman showed a black screen after its main menu. The same Mega Drive core is used in this 0.2.0 candidate.

### Disks and save states

- **PlayStation:** use **B1** for Save / Load State. Use CHD, a CUE with its original local BINARY tracks, or a standalone single-track ISO, BIN, or IMG. For a BIN/CUE image, select **CUE**, not its track. Keep the CUE and every referenced track in the same folder with matching filenames. Audio tracks must be raw BINARY sector data, not WAV or MP3 files. Use valid INDEX 00/01 and pregap timing. Nested paths and malformed or ambiguous layouts are rejected. Changes to the image or its tracks can make saved states incompatible. The .67 multi-track route was verified with the exact ARM runtime. On physical MPC Sample (build .67), the owner confirmed Crash Team Racing save/load. That check does not cover every disc layout.
- **Sega CD:** keep the CUE beside its referenced BIN files and choose the CUE. Native BlastEm verified start and state restore with a data-track ISO and CUE/BIN. Mixed-track CUE passed parser testing, not gameplay/audio restore. Use B1 on eligible launches. On physical MPC Sample (build .67), the owner confirmed Sega CD save/load on a tested title. Lords of Thunder stopped after the logo; Sega CD remains Depends. This does not establish a hardware pass for every media format.
- **C64:** press **DATA** for standard launch. With a supported D64 selected, **Shift + DATA** forces the PRG path: it extracts and launches the disk’s single closed PRG, even if the optional drive ROM is present. It does not apply to M3U playlists. It does not keep the disk available to the program. Full read-only drive behavior requires an authorized `dos1541ii-251968-03.bin` (16 KiB); that ROM is not included. With a supported M3U disk set, turn **K1** to select a disk and wait two seconds for insertion; use **− / +** for disk selection where indicated.
- **Amiga:** the required matching firmware above is user-supplied. Either CD32 firmware file missing prevents launch. With a single A500 ADF, **B1** opens **Save / Load State**. The disk stays read-only. Multidisk ADF and CD32 do not support save states. On CD32, B1 shows **AMIGA CD32: SAVE STATES NOT SUPPORTED**. No Kickstart, WHDLoad data, or AmigaVision content is bundled.
- **Save safely:** on supported systems use an empty slot first, and back up your card’s `emupler/state-s/` before updates. Do not assume a state will load with another core, another build, or another copy of a game. **MSX2+** supports save states on the supported cartridge route; **MSX1** does not. Save and load worked in earlier hardware testing, not in every title or in a new title-by-title pass on this candidate. If a game does not offer a save action, do not force one.

## Player and Studio

In Player or Studio, press **SHIFT+B1** for About and FFmpeg credits. Press **STOP** to close About.

### Player: watch or listen

1. Put your authorized media in `emupler/player/` (or `emupler/cinema/`). For optional video subtitles, put a same-name `.srt` beside the video, for example `clip.mp4` and `clip.srt`.
2. From Home choose **Player**, turn **DATA** to select a file and open it. During playback press **PLAY** or **DATA** to start/pause, **STOP** to rewind, and **B3** to go back. **K1** seeks; **K2** controls brightness and **K3** changes theme. In video, **B1** toggles subtitles and **B2** changes the screen mode; in audio, **B2** changes the visualizer.
3. Start with lightweight MP4/H.264 + AAC or MP3 video, or audio in MP3, FLAC, WAV, Ogg, Opus or M4A. The on-device manual also lists AVI, MOV, WebM and RGB565 video, with supported MPEG-4 and VP8/VP9 examples. Containers alone do not guarantee playback. HEVC and high-resolution files are not guaranteed; use a short test clip first.

### Studio: record, listen and trim

1. On a supported game route where **SAMPLE** is offered for recording, press it to start and again to stop. Finish recording before leaving the game. Studio reads WAV recordings from `emupler/recordings/`. Recording is not offered for every game or system.
2. From Home choose **Studio**. Turn **DATA** to select a recording; press **DATA** to open it or **PLAY** to start. At playback, **STOP** stops without rewinding; **B3** returns to the list.
3. Seek to the cut point with **K1**, press **B2: TRIM**, then turn **DATA** to pick **KEEP BEFORE PLAYHEAD** or **KEEP AFTER PLAYHEAD**. Press **DATA** to continue. Use **PLAY** to preview at **SAVE TRIM**. Choose **SAVE COPY** to keep the original. **OVERWRITE ORIGINAL** needs a separate **REPLACE** confirmation; use it only if you have a backup and intend to replace the original. Do not remove the SD card while a write is in progress.

## Performance

**Settings → Performance** offers **CPU Profile**, **Audio Buffer** and **Load Experimental Cores During Boot**. Start with the defaults and change one setting at a time when troubleshooting.
