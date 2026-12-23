#!/usr/bin/env python3
"""Refresh the Petarda widget from the OSCILLUNE public uploads feed."""
import argparse
from datetime import datetime
from html import escape
from pathlib import Path
import re
import urllib.request
import xml.etree.ElementTree as ET

BASE = Path(__file__).resolve().parents[1]
CHANNEL = "UCNfdo7Gn4oZmSNviGmJgXYg"
FEED = "https://www.youtube.com/feeds/videos.xml?channel_id=" + CHANNEL
ATOM = "{http://www.w3.org/2005/Atom}"
YT = "{http://www.youtube.com/xml/schemas/2015}"
START = "<!-- YT-WIDGET:START -->"
END = "<!-- YT-WIDGET:END -->"

def read_public(url, limit):
    req = urllib.request.Request(url, headers={"User-Agent": "OSCILLUNE-Pages-Widget/1.0"})
    with urllib.request.urlopen(req, timeout=16) as response:
        data = response.read(limit + 1)
    if len(data) > limit:
        raise ValueError("Unexpected response size")
    return data

def latest(data):
    feed = ET.fromstring(data)
    if feed.tag != ATOM+"feed" or feed.findtext(YT+"channelId") not in (CHANNEL, CHANNEL[2:]):
        raise ValueError("Unexpected Atom feed/channel")
    result = {}
    for e in feed.findall(ATOM+"entry"):
        vid = e.findtext(YT+"videoId","")
        owner = e.findtext(YT+"channelId","")
        title = e.findtext(ATOM+"title","").strip()
        published = e.findtext(ATOM+"published","")
        if owner == CHANNEL and re.fullmatch(r"[a-zA-Z0-9_-]{11}", vid) and title and published:
            dt = datetime.fromisoformat(published.replace("Z","+00:00"))
            if dt.tzinfo is not None:
                result[vid] = (title, dt)
    if len(result) < 3:
        raise ValueError("Feed does not contain three distinct public uploads")
    return sorted(result.items(), key=lambda row: row[1][1], reverse=True)[:3]

def cover(destination, vid, thumbs):
    name = vid + ".jpg"
    path = destination / name
    data = path.read_bytes() if path.exists() else (thumbs/name).read_bytes() if thumbs else read_public("https://i.ytimg.com/vi/"+vid+"/hqdefault.jpg", 2_000_000)
    if not(data[:3] == b"\xff\xd8\xff" and data[-2:] == b"\xff\xd9"):
        raise ValueError("Artwork is not a complete JPEG: "+name)
    return path,data

def cards(entries):
    html = ['<section class="os-youtube" id="oscillune-videos" aria-label="Three newest OSCILLUNE uploads"><div class="os-video-grid">']
    for vid,(title,published) in entries:
        day=published.date().isoformat()
        html.append(
            f'<a class="os-video" href="https://www.youtube.com/watch?v={vid}" target="_blank" rel="noopener noreferrer">'
            f'<span class="os-video-art"><img alt="" width="480" height="360" src="assets/youtube/{vid}.jpg" loading="lazy" decoding="async">'
            '<span class="os-play" aria-hidden="true">▶</span></span>'
            f'<span class="os-video-meta"><small>OSCILLUNE · {day}</small><strong>{escape(title)}</strong></span></a>'
        )
    return "\n".join(html+["</div></section>"])

def readme_block(source, entries):
    if source.count(START)!=1 or source.count(END)!=1 or source.index(END)<source.index(START):
        raise SystemExit("Missing or repeated README widget boundaries")
    head, tail = source.split(START, 1)
    _, foot = tail.split(END, 1)
    cells = []
    for vid, (title, _) in entries:
        cells.append(
            f'<td align="center"><a href="https://www.youtube.com/watch?v={vid}">'
            f'<img src="https://i.ytimg.com/vi/{vid}/hqdefault.jpg" alt="{escape(title, quote=True)}" width="180"></a><br>'
            f'<a href="https://www.youtube.com/watch?v={vid}">{escape(title)}</a></td>'
        )
    block = "\n".join(["## Latest videos", "", "[OSCILLUNE on YouTube](https://www.youtube.com/@oscillune) · Three latest public uploads:", "", "<table><tr>", *cells, "</tr></table>"])
    return head+START+"\n"+block+"\n"+END+foot

def atomic_write(path, data):
    tmp = path.with_suffix(path.suffix+".tmp")
    tmp.write_bytes(data)
    tmp.replace(path)

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--site",choices=(".","docs"),default=".",help="Pages source folder")
    parser.add_argument("--feed",type=Path,help="Local Atom fixture instead of live feed")
    parser.add_argument("--thumbs",type=Path,help="Local fixture JPEGs, no cover requests")
    parser.add_argument("--readme",type=Path,help="Also refresh the marked widget in this README file")
    args = parser.parse_args()
    site = BASE / args.site
    path = site / "index.html"
    source = path.read_text(encoding="utf-8")
    if source.count(START)!=1 or source.count(END)!=1 or source.index(END)<source.index(START):
        raise SystemExit("Missing or repeated widget boundaries")
    head,tail=source.split(START,1)
    previous,foot=tail.split(END,1)
    entries = latest(args.feed.read_bytes() if args.feed else read_public(FEED,1_000_000))
    readme_source = args.readme.read_text(encoding="utf-8") if args.readme else None
    readme_update = readme_block(readme_source, entries) if readme_source is not None else None
    folder = site/"assets"/"youtube"
    pending = [cover(folder,vid,args.thumbs) for vid,_ in entries]
    updated = head + START+"\n"+cards(entries)+"\n"+END + foot
    # Validate all content before touching the page, so failed feeds keep the prior widget.
    folder.mkdir(parents=True,exist_ok=True)
    for cover_path,data in pending:
        if not cover_path.exists(): atomic_write(cover_path,data)
    if updated != source: atomic_write(path,updated.encode("utf-8"))
    if readme_update is not None and readme_update != readme_source: atomic_write(args.readme, readme_update.encode("utf-8"))
    keep={x.name for x,_ in pending}
    for stale in set(re.findall(r'src="assets/youtube/([A-Za-z0-9_-]{11}\.jpg)"',previous))-keep:
        if f"assets/youtube/{stale}" not in updated:
            stale_path=folder/stale
            if stale_path.exists(): stale_path.unlink()
    print("OSCILLUNE newest first:",", ".join(vid for vid,_ in entries))
if __name__=="__main__":
    main()
