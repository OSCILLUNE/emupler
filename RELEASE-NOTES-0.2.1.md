# EMUPLER 0.2.1

Internal build 0.2.1.6 · AKAI MPC Sample, stock firmware 1.4.0.8.

## New in this version

- **Experimental PSP** via Home → B1 SHOW LAB. Reintroduced PPSSPP 2.0.1, with NORMAL/FAST, Frame Skip OFF/1/2/3 and audio-buffer options. Factory defaults FAST + FS2 + NORMAL. The new independently generated EMU Dialog 24 OFL dialog atlas retains the engine filenames but does not contain the historical texture.
- **Startup and settings:** smoother boot progress, consistent page-control footers, BIOS layout overhaul, C64 optional authorized user system ROMs with per-component MEGA65 Open ROMs fallback. Better preservation of small C64 and PSP glyphs when scaling.
- **Game controls and states:** PSX pressure-sensitive right analog on pads 16 up, 13 left, 12 down, 15 right; vertical cyan, horizontal violet. EMUPLER B1 save-state overlay visibly reports SAVING / PLEASE WAIT. PSP native save/profile screens are separate. First PSX state list scan may take a few seconds; subsequent scans in a session are quicker.
- **Existing cores:** Royaltea NES palette automatically; exactly six scoped Mega Drive mapping entries and Gearsystem's 348 active entries restored. Atari800 uses the narrow merged upstream PR170 correction. Old XL/XE states remain in the previous core-identity namespace; do not overwrite newly generated states with old images.
- **Player and Studio:** Player recognizes subfolders and same-name SRT sidecars, improves audio buffering while retaining visualizer animation quality; Studio WAV playback and record/trim remain available on supported routes.
- **Source and licensing:** the six explicitly routed legacy profiles (Atari XL/XE, 5200, 7800, PC Engine HuCard/CD and SupaFaust SNES) use the separate GPL2+ runner with the GPLv2 option. The ordinary GPL3+ runner rejects the five legacy core pins and has no fallback. Individual core, library, font and game-image terms remain distinct; see LICENSES.md. Matching source and recipient modification/relink recipes are supplied separately from the SD installer.

## Verification and limitations

- Actual ARM64 VM on stock 1.4.0.8: positive legacy XL/XE, 5200, 7800, PCE HuCard and SNES route tests; old states preserved, load/save and return to stock passed. Negative cases for missing/undersized PCE CD System Card ROM and invalid CUE passed. Positive PCE CD playback on this runner is **not verified** because an authorized matching ROM was unavailable.
- An earlier 0.2.1 installer with the identical runtime was extracted, copied and verified on a clean virtual exFAT SD, with unchanged supplied autorun wrapper manually invoked because the VM did not display the stock autorun prompt. Home, About, bundled SNES/NES actual gameplay, B3 exits and return to stock passed. A short physical MPC test passed on 2 January 2027 on the preceding clean-installed archive using the identical runtime. The documentation-only successor passed clean host extraction, copy and checksum verification; its exact archive was not separately boot-tested.
- **PSP is experimental.** Variability, audio interruption, flashing, freezes and poor performance are possible. Earlier physical tests with a prior atlas included a temporary Death Jr. stall (recovered without restart), Burnout/Naruto flicker and severe Burnout FS3 artifacts; they are not guaranteed fixed. Separate VM tests of the replacement atlas passed tested localized glyphs and native Crush/TRON save/load; TRON black profile selection/edit screens remain unresolved. The replacement atlas has no physical display/flicker or audio quality verification. If bright flashes are uncomfortable, stop using that game.
- Earlier physical tests confirmed C64/BIOS settings, the PSX analog pressure/colors, Player pause/seek, Polish subtitles and Studio WAV. These are bounded observations, not all-format or per-title guarantees. See [PSP hardware observations (XLSX)](docs/compatibility/psp-hardware.xlsx) and the [manual](MANUAL.md). No compatibility claim for other MPC models or firmware.
- No commercial ROMs, original console firmware or proprietary dialog fonts are included. Five original games in six exact image files (one CUE/BIN pair) are supplied under their separate [game-image terms](GAMES-LICENSE.txt).

## Installation and source

See [standalone or Antonio installation](MANUAL.md), [download verification](DOWNLOADS.md#verify-the-download-before-installing) and [licenses and notices](LICENSES.md). Back up your full SD card and preserve all new or changed files before restoring a backup. This is unofficial beta software; use it at your own risk.
