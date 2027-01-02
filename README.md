<div align="center">

<a href="https://oscillune.github.io/"><img src="media/oscillune-home.svg" alt="OSCILLUNE · Studio home" width="172" height="32"></a>

<a href="https://oscillune.github.io/emupler/"><img src="media/emupler-catalog-cover.png" alt="EMUPLER: emulator inside sampler, with the emu in a red craft and the AKAI MPC Sample showing lit pads and an enlarged LCD" width="760"></a>

# EMUPLER

**Retro game launcher and media tools for the AKAI MPC Sample.**

`GAME LIBRARY` · `PLAYER` · `STUDIO` · `SD CARD`

**0.2.1 · AKAI MPC Sample · stock firmware 1.4.0.8**

<a href="https://oscillune.github.io/emupler/"><img src="media/emupler-web.svg" alt="EMUPLER WEB" width="150" height="36" align="middle"></a>

[User manual](MANUAL.md) · [Downloads](#downloads) · [Licenses and notices](LICENSES.md) · [0.2.1 release notes](RELEASE-NOTES-0.2.1.md)

[What it does](#what-it-does) · [Installation](MANUAL.md#standalone-installation--empty-backed-up-card) · [Antonio](MANUAL.md#add-emupler-to-an-existing-antonio-atb-card) · [Watch demos](#latest-videos) · [Write to OSCILLUNE](#write-to-oscillune)

<a href="https://ko-fi.com/oscillune"><img src="media/support-kofi.svg" alt="Support on Ko-fi" width="150" height="36"></a>&nbsp;&nbsp;<a href="https://github.com/sponsors/OSCILLUNE"><img src="media/support-github.svg" alt="GitHub Sponsors" width="176" height="36"></a>

</div>

<!-- YT-WIDGET:START -->
## Latest videos

[OSCILLUNE on YouTube](https://www.youtube.com/@oscillune) · Three latest public uploads:

<table><tr>
<td align="center"><a href="https://www.youtube.com/watch?v=wuVZDPJ97sg"><img src="https://i.ytimg.com/vi/wuVZDPJ97sg/hqdefault.jpg" alt="MUTATOR Live Jam | ArpeggiGator MOD Test on AKAI MPC Sample" width="180"></a><br><a href="https://www.youtube.com/watch?v=wuVZDPJ97sg">MUTATOR Live Jam | ArpeggiGator MOD Test on AKAI MPC Sample</a></td>
<td align="center"><a href="https://www.youtube.com/watch?v=-yXOdI2Esdg"><img src="https://i.ytimg.com/vi/-yXOdI2Esdg/hqdefault.jpg" alt="EMUPLER: This mod turns an AKAI MPC SAMPLE into a game console! | PSX, SEGA, Nintendo Emulator" width="180"></a><br><a href="https://www.youtube.com/watch?v=-yXOdI2Esdg">EMUPLER: This mod turns an AKAI MPC SAMPLE into a game console! | PSX, SEGA, Nintendo Emulator</a></td>
<td align="center"><a href="https://www.youtube.com/watch?v=shFWLUikibo"><img src="https://i.ytimg.com/vi/shFWLUikibo/hqdefault.jpg" alt="EMUPLER! A Mod that turns an AKAI MPC SAMPLE into a PSX/SEGA/Nintendo game console!" width="180"></a><br><a href="https://www.youtube.com/watch?v=shFWLUikibo">EMUPLER! A Mod that turns an AKAI MPC SAMPLE into a PSX/SEGA/Nintendo game console!</a></td>
</tr></table>
<!-- YT-WIDGET:END -->

## What it does

Turn the MPC Sample into a retro game library while keeping your sampler's stock software intact. Browse console and computer systems, launch your own authorized games, listen to music or watch video in **Player**, and record and trim supported game audio in **Studio**. EMUPLER runs from an SD card and is an independent, unofficial project.

### What's new in 0.2.1

| Feature | What's different |
| --- | --- |
| **PSP · SHOW LAB** | The experimental PlayStation Portable route is back. Choose FAST or NORMAL rendering, Frame Skip OFF/1/2/3 and audio buffer in Preferences. |
| **Startup & BIOS** | Smoother startup progress, a reorganized BIOS screen, optional authorized C64 system ROMs with independent Open ROMs fallback, and clearer C64/PSP text scaling. |
| **Game controls & saves** | Pressure-sensitive PSX right analog mapped to colored pads; a **SAVING / PLEASE WAIT** overlay above EMUPLER's own save-state menu. |
| **Existing systems** | NES Royaltea palette; six scoped Mega Drive cartridge mappings; Gearsystem's restored compatibility table; corrected Atari800 core with the upstream PR170 patch. |
| **Player & Studio** | Media in subfolders, external SRT subtitles, improved audio buffering while keeping visualizer animation quality. Studio still records and trims WAV on supported routes. |

Browse the [complete manual](MANUAL.md) or see [release notes](RELEASE-NOTES-0.2.1.md) for all changes and known limits.

### PlayStation Portable is experimental

At Home, press **B1 · SHOW LAB** to reveal PSP. The starting profile is **FAST + Frame Skip 2 + NORMAL audio buffer**; it is not the best setting for every game. Frame Skip 3 sometimes improves audio, but it can introduce serious artifacts (Burnout Legends is one such case). Some games run well; others are slow, unstable or unplayable. If bright flashing is uncomfortable, stop using that title.

**[PSP compatibility spreadsheet (XLSX)](docs/compatibility/psp-hardware.xlsx)** · [CSV](docs/compatibility/psp-hardware.csv) · [Settings and known issues](MANUAL.md#playstation-portable--experimental)

The spreadsheet records earlier physical tests, not the performance of every game or validation of the replacement dialog atlas. Earlier physical flicker and the temporary Death Jr. stall are not guaranteed fixed. Separate VM testing verified the replacement OFL atlas for the tested localized text and save/load dialogs; physical display and audio performance remain unverified for that replacement.

### Compatibility and component scope

Atari XL/XE, Atari 5200, Atari 7800, PC Engine HuCard and CD, and SupaFaust SNES use a separate shared GPL-2.0-or-later legacy runner under the GPL version 2 option. The ordinary GPL-3.0-or-later runner excludes those five core pins and does not fall back to them. Each component retains its individual license and notices; see [Licenses and matching source](LICENSES.md). Old pre-correction XL/XE saves remain in their previous location; back up all saves before updating.

Actual VM gameplay/control and save/load were verified for XL/XE, 5200, 7800, PCE HuCard and SNES. PCE CD requires an authorized System Card ROM; missing/undersized BIOS and invalid CUE rejection were verified, but positive CD playback on the new runner is not verified. See the [disc and state notes](MANUAL.md#disks-and-save-states) for supported formats and limitations.

## Before you start

**Prepare the SD card:** Use an AKAI MPC Sample with stock firmware **1.4.0.8**. Other firmware versions and other MPC models are unverified. Back up the entire SD card, verify the backup, and do not merge installations. Verify the download, extract the ZIP on your computer, copy all extracted contents to an empty compatible card, and verify the copied manifest. See the [standalone installation](MANUAL.md#standalone-installation--empty-backed-up-card), [checksum instructions](MANUAL.md#verify-the-copied-files) and [rollback steps](MANUAL.md#if-the-launcher-does-not-start).

Already using **Antonio**? [Add EMUPLER to an existing Antonio card](MANUAL.md#add-emupler-to-an-existing-antonio-atb-card) instead. Keep Antonio's root autorun and executable untouched; EMUPLER has its own nested media directories. The Antonio setup was checked by local copy and selector entry, not by a physical boot of this build.

**Test scope:** Home displays **0.2.1**; About displays **0.2.1.6**. An earlier installer with the identical runtime passed a clean-copy VM boot, with the original wrapper manually invoked because the automatic stock autorun prompt did not appear. Bundled SNES and NES gameplay, normal two-press B3 exit and return to stock passed. A short physical MPC test passed on 2 January 2027 on the preceding clean-installed archive using the identical runtime. The documentation-only successor passed clean host extraction, copy and checksum verification; its exact archive was not separately boot-tested. A listed system or format is not a guarantee that every title works.

Use at your own risk. No commercial games or original console firmware are supplied.

## Screenshots

**0.2.1 on the virtual MPC Sample LCD**

<table>
<tr>
<td align="center" width="50%"><img src="media/screenshots/07-home-021.png" alt="EMUPLER 0.2.1 Home showing B1 SHOW LAB and PlayStation selected" width="320"><br><sub>Home · B1 SHOW LAB</sub></td>
<td align="center" width="50%"><img src="media/screenshots/07-about-021.png" alt="EMUPLER About showing internal build 0.2.1.6 and OSCILLUNE website" width="320"><br><sub>About · internal build 0.2.1.6</sub></td>
</tr>
</table>

**Other interface and game previews** (illustrative captures from the preceding development/release series)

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

Use a separate SD card. The 0.2.1 installer is approximately **111 MB** compressed and **224 MB** extracted, including the five original games below. This is a package-size estimate, not a supported minimum card size. Allow extra space for game images, recordings and save states; 1 GB or more is a sensible starting point for disc-based games, and larger cards suit extensive libraries.

The five bundled original games are *ArpeggiGator: The Swamp Sessions 1.3* (NES), *SampleTERM: Hammer Repair* (PlayStation, CUE/BIN), *Magaretto: Encore Journey 10–25* (SNES), *Magaretto Pocket* (Game Boy), and *HIT SPEED 5.19* (PlayStation, CHD). See [game-image terms](GAMES-LICENSE.txt).

**[EMUPLER release page](https://github.com/OSCILLUNE/emupler/releases)** · [Read the download and verification guide](DOWNLOADS.md#verify-the-download-before-installing)

Obtain the matching EMUPLER 0.2.1 installer, corresponding-source package and SHA-256 checksums from the release page. Verify the downloaded files against the matching checksums before installation.

| File | Approx. size | Description |
| --- | ---: | --- |
| `emupler-0.2.1.zip` | 111 MB | SD card installation package |
| `emupler-0.2.1-corresponding-source.zip` | 185 MB | Matching runtime source, component notices and rebuild/relink instructions |
| Game notices | Included | Exact game-image terms and checksums, in the installer and source companion |
| `SHA256SUMS.txt` | — | Checksums for the exact published files |

Read the [installation manual](MANUAL.md) before copying any file. The source companion is for rebuilding on a computer, not part of the SD card installation.

## Write to OSCILLUNE

[Write to OSCILLUNE](https://github.com/OSCILLUNE/emupler/issues/new?title=Message%20for%20OSCILLUNE) on GitHub about EMUPLER. Your message is public after you submit it. Do not include private details, ROMs, BIOS files, or credentials.

## Also by OSCILLUNE

<table>
<tr>
<td align="center" width="50%"><a href="https://oscillune.github.io/SampleTERM/"><img src="https://raw.githubusercontent.com/OSCILLUNE/SampleTERM/main/docs/assets/sampleterm-banner.webp" height="180" alt="SampleTERM"></a></td>
<td align="center" width="50%"><a href="https://oscillune.github.io/hit-speed/"><img src="https://raw.githubusercontent.com/OSCILLUNE/hit-speed/main/media/hit-speed-cover.jpeg" height="180" alt="HIT SPEED"></a></td>
</tr>
<tr>
<td align="center">A real Bash shell and on-device SampleCHECK diagnostics for the AKAI MPC Sample.</td>
<td align="center">An original PlayStation homebrew arcade racer with five courses, four drivers and an original soundtrack.</td>
</tr>
<tr>
<td align="center"><a href="https://oscillune.github.io/SampleTERM/">Website ↗</a></td>
<td align="center"><a href="https://oscillune.github.io/hit-speed/">Website ↗</a></td>
</tr>
<tr>
<td align="center"><a href="https://github.com/OSCILLUNE/SampleTERM">GitHub ↗</a></td>
<td align="center"><a href="https://github.com/OSCILLUNE/hit-speed">GitHub ↗</a></td>
</tr>
</table>

<table>
<tr>
<td align="center" width="50%"><a href="https://github.com/OSCILLUNE/atb/releases/tag/v0.1.1"><img src="https://raw.githubusercontent.com/OSCILLUNE/atb/main/docs/atb-splash-3x.png" height="180" alt="Antonio"></a></td>
<td align="center" width="50%"><a href="https://oscillune.github.io/ArpeggiGator/"><img src="https://raw.githubusercontent.com/OSCILLUNE/ArpeggiGator/main/assets/readme-user-banner.webp" height="180" alt="ArpeggiGator"></a></td>
</tr>
<tr>
<td align="center">One SD card. Pick which installed mod starts on your AKAI MPC Sample, or return to the original interface.</td>
<td align="center">Nine musical engines for the AKAI MPC Sample, from arpeggios to generative melodies.</td>
</tr>
<tr>
<td align="center"><a href="https://github.com/OSCILLUNE/atb/releases/tag/v0.1.1">Downloads ↗</a></td>
<td align="center"><a href="https://oscillune.github.io/ArpeggiGator/">Website ↗</a></td>
</tr>
<tr>
<td align="center"><a href="https://github.com/OSCILLUNE/atb">GitHub ↗</a></td>
<td align="center"><a href="https://github.com/OSCILLUNE/ArpeggiGator">GitHub ↗</a></td>
</tr>
</table>
