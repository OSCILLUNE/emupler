# OSCILLUNE recent uploads
The widget uses the same public uploads feed as SampleTERM. The refresh sorts by original publication time, serves three distinct videos, downloads local thumbnails, and changes only the Pages widget block, its thumbnail assets and the matching README block when present, as SampleTERM does. A bad or short feed leaves the existing cards in place. The offline HTML is a snapshot, not an always-connected page.

## When EMUPLER Pages is explicitly approved for publication
1. Keep the workflow at the repository root in .github/workflows. Keep the refresh script in root scripts/. For the ZIP's root layout, no source variable is needed. If Pages builds from /docs, put the site beneath docs/ and set EMUPLER_PAGES_DIR to docs; the script and workflow still stay at the repository root.
2. Set repository Actions variable OSCILLUNE_YOUTUBE_REFRESH_ENABLED=true only after the public branch-based Pages deployment is authorized and configured. No API key or third-party feed service. This local handoff does not enable any repository setting.
3. The workflow checks the feed hourly at minute 23 UTC, and can be run manually. It commits only changed files and requests a standard Pages rebuild, so a new upload normally appears on the next successful run, not necessarily instantly. Actions may be delayed or disabled by GitHub; verify the first scheduled run and adjust branch protections if required. If the eventual repository uses a custom Pages deployment workflow instead of branch publishing, wire its deployment job in place of the REST branch-build step, following GitHub's documented Pages deployment process.

References:
- https://github.com/OSCILLUNE/SampleTERM/actions/workflows/update-youtube-widget.yml
- https://developers.google.com/youtube/data/guides/push_notifications
- https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule
