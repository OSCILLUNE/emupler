<div align="center">

<a href="https://oscillune.github.io/"><img src="media/oscillune-home.svg" alt="OSCILLUNE · Studio home" width="172" height="32"></a>

<a href="https://oscillune.github.io/emupler/"><img src="media/emupler-catalog-cover.png" alt="EMUPLER: emulator inside sampler, with the emu in a red craft and the AKAI MPC Sample showing lit pads and an enlarged LCD" width="760"></a>

# EMUPLER

**Retro game launcher and media tools for the AKAI MPC Sample.**

`GAME LIBRARY` · `PLAYER` · `STUDIO` · `SD CARD`

**0.2.0 · AKAI MPC Sample firmware 1.4.0.8 tested**

<a href="https://oscillune.github.io/emupler/"><img src="media/emupler-web.svg" alt="EMUPLER WEB" width="150" height="36" align="middle"></a>

[User manual](MANUAL.md) · [Downloads](#downloads) · [Licenses and notices](LICENSES.md) · [0.2.0 release notes](RELEASE-NOTES-0.2.0.md)

[What it does](#what-it-does) · [Installation](MANUAL.md#prepare-the-sd-card) · [Watch demos](#latest-videos) · [Write to OSCILLUNE](#write-to-oscillune)

<a href="https://ko-fi.com/oscillune"><img src="media/support-kofi.svg" alt="Support on Ko-fi" width="150" height="36"></a>&nbsp;&nbsp;<a href="https://github.com/sponsors/OSCILLUNE"><img src="media/support-github.svg" alt="GitHub Sponsors" width="176" height="36"></a>

</div>

<!-- YT-WIDGET:START -->
## Latest videos

[OSCILLUNE on YouTube](https://www.youtube.com/@oscillune) · Three latest public uploads:

<table><tr>
<td align="center"><a href="https://www.youtube.com/watch?v=shFWLUikibo"><img src="https://i.ytimg.com/vi/shFWLUikibo/hqdefault.jpg" alt="EMUPLER! A Mod that turns an AKAI MPC SAMPLE into a PSX/SEGA/Nintendo game console!" width="180"></a><br><a href="https://www.youtube.com/watch?v=shFWLUikibo">EMUPLER! A Mod that turns an AKAI MPC SAMPLE into a PSX/SEGA/Nintendo game console!</a></td>
<td align="center"><a href="https://www.youtube.com/watch?v=WyD1-zcimxU"><img src="https://i.ytimg.com/vi/WyD1-zcimxU/hqdefault.jpg" alt="Play Retro Games on Your AKAI MPC Sample with a Mod! | EMUPLER - PSX, SEGA, Nintendo Emulator" width="180"></a><br><a href="https://www.youtube.com/watch?v=WyD1-zcimxU">Play Retro Games on Your AKAI MPC Sample with a Mod! | EMUPLER - PSX, SEGA, Nintendo Emulator</a></td>
<td align="center"><a href="https://www.youtube.com/watch?v=yvymUBuT83M"><img src="https://i.ytimg.com/vi/yvymUBuT83M/hqdefault.jpg" alt="Now You can play RETRO GAMES on an MPC Sample! | EMUPLER Firmware Mod - PSX, SEGA, Nintendo Emulator" width="180"></a><br><a href="https://www.youtube.com/watch?v=yvymUBuT83M">Now You can play RETRO GAMES on an MPC Sample! | EMUPLER Firmware Mod - PSX, SEGA, Nintendo Emulator</a></td>
</tr></table>
<!-- YT-WIDGET:END -->

## What it does

Browse the systems listed in the [user manual](MANUAL.md) and launch your own authorized games, play local audio and video in Player, or record and trim supported game audio in Studio. The project is independent and unofficial.

**Disc images:** PlayStation accepts CHD, supported multi-track CUE sheets referencing local BINARY data/audio tracks, and supported standalone single-track ISO, BIN or IMG. Sega CD accepts CHD, standard local CUE/BIN and 2048-byte-sector standalone ISO in the 0.2.0 release. On physical MPC Sample (build .67), the owner confirmed Crash Team Racing save/load. That check does not cover every disc layout. On physical MPC Sample (build .67), the owner confirmed Sega CD save/load on a tested title. Lords of Thunder stopped after the logo; Sega CD remains Depends. See the [disc and state notes](MANUAL.md#disks-and-save-states) for test scope.

## Before you start

**Firmware compatibility:** Hardware testing for this release series used a stock MPC Sample running firmware **1.4.0.8**. Other firmware versions are unverified. A listed system or file format does not guarantee every title works. Before installing, back up the entire SD card and move the existing autorun out of the way; do not merge installations. Follow the [SD card setup and safe exit instructions](MANUAL.md#prepare-the-sd-card). Home and the game library show **0.2.0**; About shows the full build identifier. Use EMUPLER at your own risk. No commercial games or original console firmware are supplied.

**Shoulder buttons in play:** NOTE REPEAT is L and STOP is R on SNES, Game Boy Advance and Amiga CD32; on PlayStation these are L1 and R1. The owner confirmed L/R on physical MPC Sample in SNES and Game Boy Advance titles. The PSX and CD32 mappings are documented, not a new shoulder-button hardware test for those systems. Outside gameplay, follow the footer for STOP / Back. See the [complete game controls](MANUAL.md#shoulder-buttons-during-play).

For installation, controls and file types, start with the [user manual](MANUAL.md). See [downloads](#downloads) for availability and [licenses](LICENSES.md) for how to find the applicable notices and matching source material.

## Screenshots

<table>
<tr>
<td align="center" width="33%"><img src="media/screenshots/01-home.webp" alt="Home menu" width="320"><br><sub>Home menu</sub></td>
<td align="center" width="33%"><img src="media/screenshots/02-splash.webp" alt="Startup splash" width="320"><br><sub>Startup splash</sub></td>
<td align="center" width="33%"><img src="media/screenshots/04-playstation.webp" alt="PlayStation library — Mint" width="320"><br><sub>PlayStation library — Mint</sub></td>
</tr>
<tr>
<td align="center" width="33%"><img src="media/screenshots/03-interface.webp" alt="Interface — Midnight Blue" width="320"><br><sub>Interface — Midnight Blue</sub></td>
<td align="center" width="33%"><img src="media/screenshots/05-barefoot.webp" alt="HIT SPEED — Bombardino GT, beach course" width="320"><br><sub>HIT SPEED — Bombardino GT, beach course</sub></td>
<td align="center" width="33%"><img src="media/screenshots/06-bios.webp" alt="BIOS status — Lime" width="320"><br><sub>BIOS status — Lime</sub></td>
</tr>
</table>

## Downloads

**SD card space:** about 100 MB to download (104.1 MB ZIP), about 208 MB extracted with all five games; removing only HIT SPEED (59.3 MB) leaves about 148.2 MB. A 256 MB card is a theoretical installation minimum, not a tested supported size. Use 512 MB for older systems and saves; **1 GB+ recommended for CD-ROM games**, **64 GB+** for large disc-image and media collections.

The release contains five original games: ArpeggiGator: The Swamp Sessions 1.3 (NES), SampleTERM: Hammer Repair (PlayStation), Magaretto: Encore Journey 10–25 (Super Nintendo), Magaretto Pocket (monochrome Game Boy), and HIT SPEED 5.19 (PlayStation, CHD).

The download is internal build 0.2.0.69. See the [final .69 physical and VM checks](RELEASE-NOTES-0.2.0.md#release-build-02069). On a physical MPC Sample running stock firmware 1.4.0.8, the owner confirmed About 0.2.0.69, two-press B3 exit from SNES and Game Boy, HIT SPEED CHD save, reopen and load, and Shift+B3 return to stock. These focused checks do not certify every core, game or firmware version. The preceding build 0.2.0.68 fixed spurious B3 exit errors on affected cores and included the updated NES and new DMG homebrew. The owner accepted both games on physical MPC Sample and confirmed that the SNES B3 error no longer appeared. See the [0.2.0.68 QA scope](RELEASE-NOTES-0.2.0.md#private-build-02068-b3-exit-verification). The public label remains 0.2.0; About reports 0.2.0.69. The preceding .68 B3 and homebrew checks are historical.

**[Download EMUPLER 0.2.0](https://github.com/OSCILLUNE/emupler/releases/download/v0.2.0/emupler-0.2.0.zip)** · [Release page](https://github.com/OSCILLUNE/emupler/releases/tag/v0.2.0)

| File | Size | Description |
| --- | ---: | --- |
| [emupler-0.2.0.zip](https://github.com/OSCILLUNE/emupler/releases/download/v0.2.0/emupler-0.2.0.zip) | 104.1&nbsp;MB | SD card installation package |
| [emupler-0.2.0-corresponding-source.zip](https://github.com/OSCILLUNE/emupler/releases/download/v0.2.0/emupler-0.2.0-corresponding-source.zip) | 75.3&nbsp;MB | Matching runtime source, notices and rebuild/relink instructions |
| [emupler-0.2.0-game-notices.zip](https://github.com/OSCILLUNE/emupler/releases/download/v0.2.0/emupler-0.2.0-game-notices.zip) | 7.7&nbsp;KB | Bundled game-image hashes and third-party notices |
| [SHA256SUMS.txt](https://github.com/OSCILLUNE/emupler/releases/download/v0.2.0/SHA256SUMS.txt) | 286&nbsp;B | SHA-256 checksums for all three ZIPs |

Download links work when v0.2.0 is published. Read [verification and SHA-256 checksums](DOWNLOADS.md#verify-the-download-before-installing) before installing.

## Write to OSCILLUNE

[Write to OSCILLUNE](https://github.com/OSCILLUNE/emupler/issues/new?title=Message%20for%20OSCILLUNE) on GitHub about EMUPLER. Your message is public after you submit it. Do not include private details, ROMs, BIOS files, or credentials.

## Also by OSCILLUNE

<table>
<tr>
<td align="center" width="50%"><a href="https://oscillune.github.io/SampleTERM/"><img src="https://raw.githubusercontent.com/OSCILLUNE/SampleTERM/main/docs/assets/sampleterm-banner.webp" height="180" alt="SampleTERM"></a></td>
<td align="center" width="50%"><a href="https://github.com/OSCILLUNE/hit-speed/blob/main/DOWNLOADS.md"><img src="https://raw.githubusercontent.com/OSCILLUNE/hit-speed/main/media/hit-speed-cover.jpeg" height="180" alt="HIT SPEED"></a></td>
</tr>
<tr>
<td align="center">A real Bash shell and on-device SampleCHECK diagnostics for the AKAI MPC Sample.</td>
<td align="center">An original PlayStation homebrew arcade racer with five courses, four drivers and an original soundtrack.</td>
</tr>
<tr>
<td align="center"><a href="https://oscillune.github.io/SampleTERM/">Website ↗</a></td>
<td align="center"><a href="https://github.com/OSCILLUNE/hit-speed/blob/main/DOWNLOADS.md">Downloads ↗</a></td>
</tr>
<tr>
<td align="center"><a href="https://github.com/OSCILLUNE/SampleTERM">GitHub ↗</a></td>
<td align="center"><a href="https://github.com/OSCILLUNE/hit-speed">GitHub ↗</a></td>
</tr>
</table>

<table>
<tr>
<td align="center" width="50%"><a href="https://github.com/OSCILLUNE/atb/releases/tag/v0.1.0"><img src="https://raw.githubusercontent.com/OSCILLUNE/atb/main/docs/atb-splash-3x.png" height="180" alt="Antonio"></a></td>
<td align="center" width="50%"><a href="https://oscillune.github.io/ArpeggiGator/"><img src="https://raw.githubusercontent.com/OSCILLUNE/ArpeggiGator/main/assets/readme-user-banner.webp" height="180" alt="ArpeggiGator"></a></td>
</tr>
<tr>
<td align="center">One SD card. Pick which installed mod starts on your AKAI MPC Sample, or return to the original interface.</td>
<td align="center">Nine musical engines for the AKAI MPC Sample, from arpeggios to generative melodies.</td>
</tr>
<tr>
<td align="center"><a href="https://github.com/OSCILLUNE/atb/releases/tag/v0.1.0">Downloads ↗</a></td>
<td align="center"><a href="https://oscillune.github.io/ArpeggiGator/">Website ↗</a></td>
</tr>
<tr>
<td align="center"><a href="https://github.com/OSCILLUNE/atb">GitHub ↗</a></td>
<td align="center"><a href="https://github.com/OSCILLUNE/ArpeggiGator">GitHub ↗</a></td>
</tr>
</table>
