# Licenses and notices

[Application license: GNU GPLv3](LICENSE). The root GPLv3 text applies to EMUPLER application code under its GPL-3.0-or-later notices, including the launcher, game runner, startup and supervisor scripts, and Studio/Player application code. It does not replace the separate licenses for emulator cores, third-party libraries, replacement firmware, games, or visual and audio assets.

The project website displays OSCILLUNE artwork, videos and music under project-specific authorization, including OSCILLUNE-authorized Gemini/Petarda assets and the Sunset Slot excerpt. This notice does not grant blanket permission to copy, modify or separately redistribute media, source files, art or audio. Third-party terms and credits still apply; the game-image license has a separate, narrower scope.

The package includes components from multiple upstream projects. A license for one component is not a license for the whole package. Consult the license texts, copyright notices and source instructions shipped with the exact distributed archive. Those files are under `THIRD_PARTY_LICENSES` in the installation package. See [Downloads](DOWNLOADS.md) for the corresponding-source and game-notice companion.

## Launcher and game runner

Match release build .69’s launcher and game runner to their exact source and SHA-256 in the matching runtime source companion. Earlier kits, including .67, are historical and are not substitutes for the .69 inputs. See [Downloads](DOWNLOADS.md) for the matching source archive.

## Atari XL/XE

The Atari800 engine is accompanied by its GNU General Public License version 2 text and file-specific notices. The Atari XL/XE route uses independently built Altirra 3.44 operating systems and Altirra BASIC 1.59, plus a separate internal Altirra 5200 replacement image. The internal image does not change the separate Atari 5200 route. None is original Atari firmware. The ZIP also carries notices for the libretro API header and statically linked zlib 1.2.7. Consult the package's Atari800 source-and-notice index for their exact scopes, the separately sourced Altirra font inputs and the matching build recipe.

## Commodore 64

- The VICE notice includes the upstream GPL version 2 text; the companion also includes the GPL version 3 text used for original integration additions and the zlib notice. Consult the file-specific notices and build recipe for their scope.
- The independent Open ROMs replacements ship with the upstream license notice and the GPL and LGPL texts. The upstream general notice specifies LGPL version 3 or later; the accompanying notice identifies separate Microsoft MIT terms for specified BASIC source files. Consult individual files for exceptions and attribution.
- The replacement firmware is not the original Commodore ROM set. No proprietary 1541-II drive ROM is included or offered as corresponding source.

Before distributing any archive, match its exact binaries and assets to their notices and corresponding source, and verify that an anonymous recipient can obtain and verify each required companion. Verify the files against the published SHA-256 checksums. See [Downloads](DOWNLOADS.md) for availability.

## Amiga and media components

- The Amiberry component is accompanied by its GPLv3 text and scoped notices for retained bundled code. Use the matching Amiberry source member, including the editable upstream UAE filesystem helper, converter and independently licensed historic sinc generator. The generated table and released ELF are unchanged; the historical 68000 regeneration was not rerun. The original file-level dual notice and GPLv3 text remain intact.
- Studio and Player share one executable and use FFmpeg 7.1 under the GNU Lesser General Public License, version 2.1 or later. The updated credits and the corresponding-source and toolchain notices are part of the 0.2.0 release package. The matching local source archives (Studio/Player and FFmpeg, plus a separate toolchain source addendum), rebuild steps and replacement-library relink instructions were verified locally. Open `SOURCE-INDEX.md` and `BINARY-SOURCE-MAP.tsv` in the matching .69 corresponding-source archive. The shared `emupler/runtime/emupler-studio` executable is SHA-256 `8d87755e03237ce4d6d3c5877edf590525044b2639c2db7436a818783d67b250`. For stock rebuild and modified-library relinking, read `RECIPIENT.md` in `sources/studio-player-ffmpeg-source.tar.gz`, then `BRIDGE.md` in `sources/studio-player-toolchain-source.tar.gz`. Verify both archives against `SOURCE-INPUTS.tsv` before rebuilding. The package includes LGPL-2.1 text and separate IJG, Zig, musl and glibc-startup notices.
- Other emulator cores, artwork, fonts and other assets are scoped separately by the corresponding package notices. This page does not supersede those texts or declare permission for ROMs, original firmware, or footage.

## NES and Mega Drive

- The tested Nestopia Libretro core was reproduced from its matching local source. The build keeps the NSF route and its glyphs excluded, and does not include the earlier embedded cartridge database or imported palette presets.
- The tested BlastEm Libretro core was reproduced from its matching local source. The build keeps the LaserActive display and font exclusion and omits six cartridge map override blocks from rom.db; cartridge names and other records are retained. The package includes updated notices and the matching source reference.

## ProSystem

The package includes the ProSystem GPL-2.0 notice, the file-specific notices for Ron Fries (including applicable LGPL-2.0 terms) and Greg Stanton, and the CoreTone notice for Osman Celimli (zlib). Read the notices together; the terms are not interchangeable.

## Gearsystem

The local Gearsystem core retains the PSG audio profile and does not include the earlier built-in game/override database. The matching source rebuild and the audio replacement relink were verified locally; see the matching source archive. The package carries the Gearsystem, audio-library and scoped third-party notices for this build.

## Components covered by the release inventory

| Area | Components to match to the final package |
| --- | --- |
| Atari and Nintendo | Stella 2023, a5200 and its built-in replacement firmware, ProSystem, Atari800 with Altirra replacement firmware, Nestopia, SupaFaust and mGBA |
| Sega, PlayStation, PC Engine and Neo Geo Pocket | BlastEm, Gearsystem, PCSX-ReARMed, Beetle PCE Fast and NeoPop/Beetle NGP |
| Computers | VICE and its separate Open ROMs replacements, Amiberry, Micro MSX1 and Micro MSX2+ and their separate C-BIOS images |
| EMUPLER and media | Launcher, game runner, startup scripts, Studio and Player (shared executable), FFmpeg 7.1, IJG code, linked Zig compiler runtime, musl-derived math and glibc startup code, plus the included artwork and fonts |

SupaFaust’s CX4 lookup table is generated from arithmetic documented in [the pinned source](https://github.com/libretro/supafaust/blob/642d1d1b6684aa7e306a02a89885f3f5456a5157/mednafen/snes_faust/cart/cx4.cpp), which carries a Mednafen Team GPL-2.0-or-later notice. This finding applies only to that table. The corresponding source and scoped notices were matched locally; see the matching corresponding-source archive.

The package notices and paired source archives identify applicable terms, source inputs and rebuild/relink instructions. Certain retained adapter and emulator-data licensing histories remain incompletely documented; a reproducible build or successful test alone does not establish a grant of rights. Replacement firmware is not original vendor firmware. See [Downloads](DOWNLOADS.md) for the archives and checksums.

## Original games

The exact game images identified in GAMES-LICENSE.txt may be downloaded, played, copied and shared unmodified, free of charge, with or for EMUPLER, provided the license and applicable notices remain intact. All other rights are reserved to the extent OSCILLUNE holds them. The approved grant applies to the exact unmodified bundled images, including The Swamp Sessions 1.3 and Magaretto Pocket. It does not license separate use of the games’ graphics, audio or characters, or the game source itself; third-party licenses remain unchanged. The game-notice companion includes the DotGothic16 SIL Open Font License and attribution, not the font file. HIT SPEED's music masters and decoded PCM are not distributed in the companion; the public HIT SPEED checkout alone cannot rebuild the complete CHD. The Gemini-derived splash, cover and music are disclosed in the included game-pack notes; the license does not grant rights OSCILLUNE does not hold.

Release build 0.2.0.69 shares the Studio/Player executable (SHA-256 8d87755e03237ce4d6d3c5877edf590525044b2639c2db7436a818783d67b250). Independent offline source reproduction matched it exactly. In the corresponding-source archive, start with SOURCE-INDEX.md and BINARY-SOURCE-MAP.tsv. For Studio/Player open sources/studio-player-ffmpeg-source.tar.gz and its RECIPIENT.md; its nested FFmpeg source has build-five.sh with --disable-gpl, --disable-nonfree and --disable-version3. Use BRIDGE.md in sources/studio-player-toolchain-source.tar.gz for the compiler runtime and toolchain crosswalk.

The game-notice companion is a per-image map and notice bundle, not a distribution of privately held original game source or separate audio/art. HIT SPEED source-inspection material is separately public at its exact v5.19 release under the terms stated there.
