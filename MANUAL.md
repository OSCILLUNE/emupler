# EMUPLER 0.2.1 • User manual

**EMUPLER 0.2.1 (internal build 0.2.1.6)** for the AKAI MPC Sample.

## Standalone installation • empty backed-up card
1. Confirm this is an **AKAI MPC Sample** on stock firmware **1.4.0.8** using the device's firmware-version information. If the reported version is different or uncertain, stop; other versions are unverified. Use a separate compatible SD card. An earlier development build was copied to physical media and checked using **exFAT with an MBR partition table**. This is the verified layout, not a claim that all other layouts are incompatible. Back up the entire card, including MPC projects, saves, media and any existing autorun, and verify that the backup is readable and contains those files. Do not mix or merge installations. Formatting erases data and is not required on an already clean, compatible card.
2. On your computer, verify the installer ZIP with the SHA-256 supplied alongside it. **Extract the ZIP on your computer. Copy ALL its extracted contents to the root of the SD card.** Do not copy the ZIP itself or an enclosing folder. At the card root you must see `autorun.sh`, `emupler/`, `README.md`, `MANUAL.md` and `SD-SHA256SUMS`. The included `emupler/ENABLE-EMUPLER` marker sits beside `emupler/runtime/`. Do not create or edit any files by hand.
3. Before ejecting, verify the copied contents while the card is mounted. On macOS or Linux, in the **card root** run `shasum -a 256 -c SD-SHA256SUMS` (or `sha256sum -c SD-SHA256SUMS`). Every listed file must say OK, and the manifest must not be empty. Compare the SHA-256 of SD-SHA256SUMS in the verified computer extraction with the SHA-256 of the copied manifest; they must match. On Windows see [checksum verification in the Manual](MANUAL.md#verify-the-copied-files). If verification fails or a listed file is missing, stop; verify the ZIP and repeat the complete extraction and copy into a clean destination. Do not patch individual files. Third-party test ROMs or original BIOS are not needed to open one of the bundled games.
4. Safely eject the card. With the MPC off, insert it, then use its normal SD autorun procedure. An earlier development build started on the physical MPC after a clean extraction and SD copy. An earlier 0.2.1 installer with the identical runtime was extracted and copied to a clean virtual SD; the VM mounted it, but did not show the automatic stock autorun prompt. Starting the unmodified supplied wrapper succeeded. Home showed **0.2.1** and **Preferences → Manual → About** showed internal build **0.2.1.6**. A short physical MPC test passed on 2 January 2027 using the preceding clean-installed archive with the identical runtime. The documentation-only successor passed host extraction, copy and checksum verification; VM testing is not a substitute for testing your device. When Home starts, turn DATA to browse, press to launch. For PSP press **B1 · SHOW LAB** at Home. The PSP folder is initially empty: use only your own authorized files. If Home does not start, verify the setup and stop rather than editing startup files.
5. In a game press **B3 twice** to leave. At Home hold **SHIFT** and, while holding it, press **B3 twice** to return to stock. Wait for writes to finish, then power down before removing the card. To roll back, first preserve all new **or modified** projects, saves and media created since the original backup. Restore the complete verified backup from step 1 (including the matching previous installation and its autorun together), then check that it boots as before. Do not overwrite or lose newer work; a backup only preserves what it contains.

## Add EMUPLER to an existing Antonio (ATB) card
This is an **alternative to standalone installation**, not another step for the same card. The checked public Antonio **0.1.1** package identifies itself internally as **ATB 0.1.1.15** and provides an EMUPLER selector entry. An earlier **local-copy and selector-entry check** verified that all 41 original Antonio program files remained unchanged. This was not a physical Antonio boot test of this build. Back up the whole Antonio card first. Keep **Antonio's existing card-root `autorun.sh` and `sampleboot/atb` (a regular executable file, not a directory) untouched**.

1. Verify the installer ZIP with the supplied SHA-256, then extract it on your computer. Create or open the card's `sampleboot/emupler/` folder. If it already contains an old EMUPLER install, back that complete folder up and start with an empty folder; do not merge.
2. Copy **all extracted EMUPLER contents** into that folder. There must be no additional enclosing directory. The following tree shows the required minimum layout, not the complete file list:
```
card root/
  autorun.sh                          (Antonio, unchanged)
  sampleboot/atb                     (Antonio executable, unchanged)
  sampleboot/emupler/autorun.sh       (EMUPLER)
  sampleboot/emupler/SD-SHA256SUMS     (EMUPLER manifest)
  sampleboot/emupler/emupler/runtime/ (EMUPLER)
  sampleboot/emupler/emupler/ENABLE-EMUPLER
```
3. Before ejecting, compare the copied manifest SHA-256 to the verified extracted manifest and run the same checksum verification from **`sampleboot/emupler/`**. This verifies the nested EMUPLER files only, not Antonio's root `autorun.sh`, executable or its other files. Eject safely, boot Antonio using its normal procedure, choose **EMUPLER** in its selector and press **DATA**. Its supplied entry is `EMUPLER|sampleboot/emupler/autorun.sh|start-stock`; no manual config edit is needed in the checked version. If the entry is missing, verify your Antonio version and its manual; do not overwrite its root autorun.
4. Antonio Player uses `player/` at the card root. EMUPLER Player inside Antonio uses `sampleboot/emupler/emupler/player/`; these are separate libraries. The normal EMUPLER close returns to stock MPC, not the Antonio selector; use Antonio's normal launch procedure to return to it. To remove nested EMUPLER, back up its full installation, including the media, recordings and `sampleboot/emupler/emupler/state-s/` saves, then remove only its `sampleboot/emupler/` installation. Keep Antonio's `player/`, `sampleboot/atb` and root `autorun.sh` unchanged. The selector entry may still point to the removed target; consult Antonio's own documentation rather than editing EMUPLER or Antonio startup scripts.

**Paths in this documentation:** on a standalone card, emupler/ means the folder in the card root. On an Antonio card, every later emupler/... path is relative to the nested installation, not Antonio's own root. For example, use sampleboot/emupler/emupler/roms/, sampleboot/emupler/emupler/system/, sampleboot/emupler/emupler/state-s/, sampleboot/emupler/emupler/player/, sampleboot/emupler/emupler/recordings/ and sampleboot/emupler/emupler/cinema/ as applicable (the app creates its save-state folder when needed). Antonio's card-root player/ remains separate.

## Verify the copied files

On macOS/Linux, run the checksum command in the selected installation directory (standalone card root or nested `sampleboot/emupler/`). Inspect each listed result for OK. The manifest checks listed files; it does not prove that unrelated extra files are absent, so start with an empty destination. On Windows, the following PowerShell procedure is provided as an equivalent using the manifest format (not separately exercised in the documented hardware/VM checks). Open PowerShell in that installation directory, run the block, and require every listed file to report OK:
```powershell
$ErrorActionPreference = 'Stop'
$lines = @(Get-Content -LiteralPath 'SD-SHA256SUMS')
if ($lines.Count -eq 0) { throw 'Empty manifest' }
foreach ($line in $lines) {
    if ($line -notmatch '^(?<sum>[0-9a-f]{64})  (?<file>.+)$') {
        throw 'Invalid manifest line'
    }
    $expected = $Matches['sum']
    $file = $Matches['file']
    $actual = (Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash
    if ($actual -ne $expected) { throw "Checksum mismatch: $file" }
    "$file : OK"
}
```
Compare the copied SD-SHA256SUMS hash with the file from the verified ZIP extraction (Get-FileHash -LiteralPath SD-SHA256SUMS -Algorithm SHA256 on Windows; the equivalent shasum/sha256sum on macOS/Linux). Do not expect the manifest to list its own checksum. An empty manifest, missing/mismatched file or manifest hash mismatch is a failed check. Verify the archive again and reinstall into a clean destination; never use a manually patched mix. The same manifest format applies to standalone and nested Antonio installations; the nested manifest does not verify Antonio's own files.

## PlayStation Portable • experimental
**Flashing warning:** some titles show bright flashing on physical MPC Sample. If flashing is uncomfortable, stop using the title. No compatibility or stability guarantee.

**Test-population legend:** Earlier physical 0.2.1.6 tests used the earlier dialog atlas on a physical MPC Sample, not the replacement EMU Dialog 24 atlas. Clean-atlas VM means separate virtual-machine tests of that replacement OFL atlas. They are distinct populations. VM save/load and the tested Polish/Japanese glyphs do not establish physical display quality or eliminate flicker. Neither population is a compatibility, stability, full-speed, display or audio-quality guarantee.

This version restores the **PSP** route from earlier development builds; it is new relative to the preceding public release. Add authorized `.iso`, `.cso` or `.pbp` files to `emupler/roms/psp/`. The core uses high-level emulation: no external PSP BIOS is required. At Home press **B1 · SHOW LAB** if the system is hidden; check the library is not hiding an empty folder. **Load Experimental Cores During Boot** is a separate startup preference, not the library visibility switch. When preloading is off, a deferred core can take time to load on first launch.

**Preferences → Performance** contains **PSP Render Mode** (NORMAL or FAST), **PSP Frame Skip** (OFF, 1, 2, 3) and **Audio Buffer**. The factory PSP settings remain **FAST + Frame Skip 2 + NORMAL audio buffer**; upgrading does not imply your saved settings are the defaults, and these are not a validated profile for every game. FS3 requests one rendered frame for every four. It may help the sound or make the picture worse. Change one setting, relaunch the same game and compare the same scene. Do not treat menu FPS as gameplay FPS.

The named title observations below are physical QA, except where a separate VM test is explicitly labelled; physical FPS readings are not VM FPS measurements. **GAME / LCD** are the two readings shown by EMUPLER; neither is an audio-quality or playability grade. A blank reading or an unrecorded setting means that value was not reported for that run. Observations under different settings are not automatically matched comparisons.

- **Burnout Legends:** race at FS2 showed **25 GAME / 9 LCD**. FS3 caused severe visual artifacts on hardware; do not recommend it for this title. The native save/profile dialog could still flicker.
- **Mortal Kombat: Unchained:** FS2 **17/17**, sound almost clean; FS3 **13/13**, sound clean. The test notes did not record render mode for those measurements.
- **Monopoly:** FAST + FS2 worked with NORMAL or HIGH audio buffer. FAST + FS3 + HIGH was very good at **15/15**. FAST + FS1 stuttered at **24/23**.
- **Petz: Dogz Family:** NORMAL + FS OFF **23/17**, heavily chopped sound; FAST + FS3 **13/13**, barely playable. A separate HIGH-buffer trial reached **15/15**, with improved sound; the test notes did not record render mode or skip for that trial.
- **Crush:** native save dialogue was observed once without flicker in the earlier 0.2.1.6 hardware retest; earlier 0.2.1.4 testing reported flickering black/white strips. The later test notes did not record the profile. This is neither a matched before/after comparison nor a flicker-free guarantee.
- **Naruto: Ultimate Ninja Heroes:** the native load dialogue flickered on hardware; the test notes did not record its settings. In a separate FAST + FS3 + HIGH run the owner reported **4/4**; audio and playability verdict were not supplied.
- **Death Jr.:** twice pressing START caused another temporary whole-UI stall reported by the owner on 0.2.1.6 (FAST + FS2), then it recovered without B3. The earlier 0.2.1.5 hardware test also showed a prolonged black-screen stall. After recovery FAST + FS2 gave **10/10** with very good gameplay; FAST + FS1 **15/15** was very good, while FAST + FS OFF **25/15** stuttered. This does not resolve the startup stall. A separate exact two-START VM test reached actual gameplay 9.296 seconds after START #2 with 59/59 console replies; the whole-OS stall was not reproduced. The physical cause of the reported stall is unknown. Dustbound likewise froze during earlier 0.2.1.2 physical testing and required a reset; its settings were not reported. If a title stalls, wait for the UI, then leave with B3 twice if it responds. Always power off before removing the SD card.
- **Alien Syndrome:** FAST + FS2 **10/10**, very good gameplay; audio and buffer not independently reported.
- **Fading Shadows:** FS3 + HIGH buffer **15/15**, playable with very minor audio interruptions. The test notes did not record render mode.

[Physical PSP observations: spreadsheet](docs/compatibility/psp-hardware.xlsx) · [CSV](docs/compatibility/psp-hardware.csv). Clean-atlas VM separately passed the tested Polish/Japanese rendering and native Crush/TRON save/load; TRON still has unresolved black New/Load Profile selection/edit screens. Clean-atlas physical flicker and display quality remain unverified.

## Commodore 64 firmware
**Preferences → BIOS → page 3 → press DATA** to toggle optional user system ROMs. The default is **OFF**, using independent MEGA65 Open ROMs. Turning DATA or pressing −/+ navigates pages; pressing DATA on page 3 alone toggles the user-ROM setting. On other BIOS pages press DATA to refresh. With ON, supply files you are authorized to use in `emupler/system/`:

| File | Expected bytes |
| --- | ---: |
| `basic-901226-01.bin` | 8,192 |
| `kernal-901227-03.bin` | 8,192 |
| `chargen-901225-01.bin` | 4,096 |

Each missing/invalid file falls back to its bundled replacement independently. **NEXT** is planned for next launch; **STAGED** refers to completed staging this session, not proof a title used a particular code path. This is not a JiffyDOS switch. The optional 1541-II drive ROM is independent. The result can look similar in a game; do not diagnose the switch by appearance alone.

## Controls, saves and display
- **PSX right analog:** pad 16 up, 13 left, 12 down, 15 right; pad strike velocity controls deflection. Vertical directions are cyan, horizontal violet. A title must support analog input. Existing left analog and button mappings remain.
- **B1 · Save / Load State** is EMUPLER’s own in-game menu on supported routes. Choose an empty slot first; overwriting requires confirmation. A small **SAVING / PLEASE WAIT** window sits above the menu while a save is written. Wait for the result. A game’s own PSP save/create-profile dialogs are different; that overlay does not cover them.
- Back up states before changing core, image or build. The first PSX slot scan can take a few seconds; subsequent scans within that session were quicker on hardware. A single measured PSP state used about **42 MB**; leave headroom for several slots and temporary overwrite files. This is an example, not a size guarantee. Some systems do not support states.
- LCD downscaling changed for small C64 and PSP glyphs. This does not fix all per-game graphical artifacts. NES uses **Royaltea** automatically; no Interface toggle is needed. System Info, Interface and BIOS show page controls in consistent footer positions.

Playback and recording controls are covered below under [Player and Studio](#player-and-studio). Pause/seek and Polish subtitle glyphs passed the physical test clip; visualizer animation quality was retained when audio buffering changed. This does not guarantee every media file or visualizer timing.

## Full controls and game folders
### Navigate

- Turn **DATA** to browse; press **DATA** to open or launch. On Home, **B3** opens Settings, labeled **Preferences** on screen. **K3** changes the color theme where shown. **STOP** or **B3** goes back where the footer says **STOP/B3: BACK**; follow **STOP** where B3 is not offered.
- Use **Settings → Manual** for **Navigation Controls**, **Game Controls**, **Emulation Info**, **Player / Studio** and **About**. Home and the game library show the release family **0.2.1**. About shows the full build identifier; include that identifier when reporting a problem.
- **− / +** changes pages in Interface, BIOS, System Info, Navigation Controls, the Emulation Info list and Player / Studio as indicated. Inside an Emulation Info detail, **− / +** changes system; **DATA** changes pages for that system where available. **Settings → BIOS** checks files; turn DATA or use −/+ to change pages; press DATA on other BIOS pages to refresh, and on C64 page 3 to toggle optional user ROMs. Detection does not verify ownership or guarantee that the image is correct.

### Shoulder buttons during play

SNES/GBA L/R were confirmed by the owner on physical MPC Sample. PSX and CD32 are documented mappings, not new hardware tests for those systems.

| System | NOTE REPEAT | STOP | Other shoulder buttons |
| --- | --- | --- | --- |
| Super Nintendo, Game Boy Advance, Amiga CD32 | L | R | — |
| PlayStation | L1 | R1 | ERASE = L2; PLAY = R2 |

The mapped buttons light up in gameplay and change on press, then return to idle on release. **STOP** still means Back in the save-state menu and anywhere the app footer says so. **− / +** stays available for switching systems in the game library. In-game actions depend on the title. 

## Game folders and firmware

Paths in the table are relative to `emupler/roms/`. BIOS filenames are relative to `emupler/system/`; preserve the spelling and case shown. These are routes present in the release, not a title-by-title compatibility promise or release clearance. A supported extension does not guarantee every title works.

| System | Game folder | Accepted media and firmware |
| --- | --- | --- |
| NES | `nes` | `.nes`; no external BIOS. |
| Super Nintendo | `snes` | `.sfc`, `.smc`; no external BIOS. |
| Game Boy / Color; Game Boy Advance | `gb`; `gba` | `.gb`, `.gbc`; `.gba` respectively. No external BIOS. |
| PlayStation | `psx` | Supported `.chd`, single- or multi-track `.cue` with local BINARY data/audio tracks, or standalone single-track `.iso`, `.bin`, or `.img`; built-in HLE, no external BIOS required. |
| PSP (experimental; SHOW LAB) | `psp` | `.iso`, `.cso`, `.pbp`; HLE, no external BIOS. Only authorized images. Experimental; no full-speed, display, save-dialog or audio guarantee. |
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

Gearsystem restores the 348 specific upstream cartridge overrides; the author’s linked statement in LICENSES.md concerns GPLv3-or-later for that scoped table. Verify affected games on this build. Some releases may need a different timing or mapper and are not guaranteed. On Sega 8-bit systems, Pad 3 and Pad 4 are console buttons 1 and 2; SAMPLE SELECT is reset. TAP TEMPO sends Pause on Master System and Start on Game Gear.

Master System and Game Gear are rated Depends. SG-1000 is rated Good. These are practical guides, not guarantees: Micro Machines (Master System) and The Majors – Pro Baseball (Game Gear) did not start in physical MPC testing, while the tested SG-1000 title Safari Hunting ran.

In Emulation Info, **Mega Drive** is Good, **Sega CD** is Depends, and **32X** and **Amiga CD32** are Weak. These are practical guidance, not guarantees. Results vary by title. NES uses the region and hardware information in the ROM header when no external database is supplied. Some copies may run at a different speed or fail to start if the header is incorrect. In earlier .58 hardware testing, Dynamite Headdy and Dune: The Battle for Arrakis ran, while Vectorman showed a black screen after its main menu. The new build restores six factual cartridge mappings; these historical observations must be re-tested.

### Disks and save states

- Atari XL/XE, Atari 5200, Atari 7800, PC Engine HuCard/CD and SupaFaust share a dedicated legacy runner. For the corrected Atari800 core, its old states remain in the old namespace. Do not manually import or replace the old XL/XE states in new slots. The other five migrated routes retain their prior game/core state identities; back up all states before upgrading. Other cores keep their exact previous binary digests; preserve backups before upgrading.

- **PlayStation:** use **B1** for Save / Load State. Use CHD, a CUE with its original local BINARY tracks, or a standalone single-track ISO, BIN, or IMG. For a BIN/CUE image, select **CUE**, not its track. Keep the CUE and every referenced track in the same folder with matching filenames. Audio tracks must be raw BINARY sector data, not WAV or MP3 files. Use valid INDEX 00/01 and pregap timing. Nested paths and malformed or ambiguous layouts are rejected. Changes to the image or its tracks can make saved states incompatible. The .67 multi-track route was verified with the exact ARM runtime. On physical MPC Sample (build .67), the owner confirmed Crash Team Racing save/load. That check does not cover every disc layout.
- **Sega CD:** keep the CUE beside its referenced BIN files and choose the CUE. Native BlastEm verified start and state restore with a data-track ISO and CUE/BIN. Mixed-track CUE passed parser testing, not gameplay/audio restore. Use B1 on eligible launches. On physical MPC Sample (build .67), the owner confirmed Sega CD save/load on a tested title. Lords of Thunder stopped after the logo; Sega CD remains Depends. This does not establish a hardware pass for every media format.
- **C64:** press **DATA** for standard launch. With a supported D64 selected, **Shift + DATA** forces the PRG path: it extracts and launches the disk’s single closed PRG, even if the optional drive ROM is present. It does not apply to M3U playlists. It does not keep the disk available to the program. Full read-only drive behavior requires an authorized `dos1541ii-251968-03.bin` (16 KiB); that ROM is not included. With a supported M3U disk set, turn **K1** to select a disk and wait two seconds for insertion; use **− / +** for disk selection where indicated.
- **Amiga:** the required matching firmware above is user-supplied. Either CD32 firmware file missing prevents launch. With a single A500 ADF, **B1** opens **Save / Load State**. The disk stays read-only. Multidisk ADF and CD32 do not support save states. On CD32, B1 shows **AMIGA CD32: SAVE STATES NOT SUPPORTED**. No Kickstart, WHDLoad data, or AmigaVision content is bundled.
- **Save safely:** on supported systems use an empty slot first, and back up your card’s `emupler/state-s/` before updates. Do not assume a state will load with another core, another build, or another copy of a game. **MSX2+** supports save states on the supported cartridge route; **MSX1** does not. Save and load worked in earlier hardware testing, not in every title or in a new title-by-title pass on this build. If a game does not offer a save action, do not force one.

**Shared legacy-runner testing:** On stock firmware 1.4.0.8 in a VM, actual gameplay or control tests and save/load passed on five migrated routes: XL/XE, Atari 5200, Atari 7800, PC Engine HuCard and SNES. PC Engine CD was tested for missing/undersized System Card ROM and invalid CUE rejection only; positive CD playback on the new runner is unverified. It requires your own authorized matching System Card ROM. The short physical smoke test is distinct from route-specific validation.

## Player and Studio

In Player or Studio, press **SHIFT+B1** for About and FFmpeg credits. Press **STOP** to close About.

### Player: watch or listen

1. Put your authorized media in `emupler/player/` (or `emupler/cinema/`), including visible subfolders up to four levels deep. Nested entries carry N and their parent folder; same-name sidecars must be beside the selected file. Hidden directories and symlinks are not scanned. For optional video subtitles, put a same-name `.srt` beside the video, for example `clip.mp4` and `clip.srt`.
2. From Home choose **Player**, turn **DATA** to select a file and open it. During playback press **PLAY** or **DATA** to start/pause, **STOP** to rewind, and **B3** to go back. **K1** seeks; **K2** controls brightness and **K3** changes theme. In video, **B1** toggles subtitles and **B2** changes the screen mode; in audio, **B2** changes the visualizer.
3. Start with lightweight MP4/H.264 + AAC or MP3 video, or audio in MP3, FLAC, WAV, Ogg, Opus or M4A. The on-device manual also lists AVI, MOV, WebM and RGB565 video, with supported MPEG-4 and VP8/VP9 examples. Containers alone do not guarantee playback. HEVC and high-resolution files are not guaranteed; use a short test clip first.

### Studio: record, listen and trim

1. On a supported game route where **SAMPLE** is offered for recording, press it to start and again to stop. Finish recording before leaving the game. Studio reads WAV recordings from `emupler/recordings/`. Recording is not offered for every game or system.
2. From Home choose **Studio**. Turn **DATA** to select a recording; press **DATA** to open it or **PLAY** to start. At playback, **STOP** stops without rewinding; **B3** returns to the list.
3. Seek to the cut point with **K1**, press **B2: TRIM**, then turn **DATA** to pick **KEEP BEFORE PLAYHEAD** or **KEEP AFTER PLAYHEAD**. Press **DATA** to continue. At **SAVE TRIM**, press **PLAY** to preview the result. Choose **SAVE COPY** to keep the original. **OVERWRITE ORIGINAL** needs a separate **REPLACE** confirmation; use it only if you have a backup and intend to replace the original. Do not remove the SD card while a write is in progress.


## If the launcher does not start
With the MPC powered off, check that the SD card is properly seated and then follow its normal startup procedure. A missing system autorun prompt does not prove a file-copy fault. Check the device and firmware version, card layout, all checksums, and the normal SD autorun setup. If Home does not appear, stop; preserve your files and restore the full verified known-good backup if needed. Do not remove the supplied activation marker, merge versions, edit startup scripts or format a card to diagnose a failure.

## Recipient-modified builds and relinking
The exact corresponding-source companion provides RECIPIENT-MODIFY-AND-RELINK.md and recipient-relink-local.py, alongside the source kits and build recipes. These show how to rebuild a modified core and its matching ordinary or legacy runner, or rebuild Studio/Player with modified libraries, then generate a separate verified local installation. Use a fresh development directory on your computer, not mounted SD media. The official checksum manifest and official installation stay unchanged. Preserve applicable source and license notices and the recipients’ modification/relink/debugging rights.
