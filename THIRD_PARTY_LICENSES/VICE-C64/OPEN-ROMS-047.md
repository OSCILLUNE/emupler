# C64 system ROM replacements (0.2.0.47)
These C64 system files are Open ROM replacements stored under names expected by VICE. They are **not** original Commodore ROMs, and no Commodore drive firmware is bundled.

- BASIC and KERNAL: generic configurations, assembled from [MEGA65/open-roms ad178dbe4d48cd6a317737a8e0e7e662f7e33d32](https://github.com/MEGA65/open-roms/tree/ad178dbe4d48cd6a317737a8e0e7e662f7e33d32) with its [ACME assembler gitlink dbddab48a1eaaeee41333178a8964aec23e84961](https://github.com/MEGA65/acme/tree/dbddab48a1eaaeee41333178a8964aec23e84961). Use the source inputs, not the prebuilt Open ROM files checked into that commit.
- Copyright Paul Gardner-Stephen (2019), Roman Standzikowski (2019–2021), and other contributors as credited upstream. LGPL-3.0-or-later with file-specific exceptions, including MIT terms for some BASIC files; see OPEN-ROMS-NOTICES.txt, LGPL-3.txt and upstream per-file notices in the pinned source.
- CHARGEN: unchanged, from the pinned project's own font source (not its optional PXL font).
- No firmware for the 1541 drive is included. Without it, only the bounded single-PRG extraction path is in scope for D64. This is not drive emulation, multi-file D64 or M3U support.
