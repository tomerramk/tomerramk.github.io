---
title: Shiro
description: |-
  A self-hosted music server built on YouTube Music, with apps for the web,
  desktop, Android and iOS.
date: 2026-12-14
tags:
  - react
  - typescript
  - python
  - fastapi
  - react-native
  - self-hosted
link: ''
repo: ''
coverImage: /images/uploads/shiro-desktop-home.webp
coverVideo: /images/uploads/shiro-demo.mp4
featured: true
---

Shiro is a music server you run yourself. You search YouTube Music like you
normally would, play anything straight away, and save what you like. Songs,
albums and whole playlists end up as standard audio files (Opus, MP3, M4A or
FLAC) with cover art, synced lyrics and volume levelling built in.

## Why?

I built Shiro because I wanted a music server I run and control myself: one
place for my library, organised, that works across all my
devices without locking me into a single ecosystem, with the same UI/UX language everywhere.

## Finding the album

The tricky part isn't the downloading, it's knowing what you downloaded. A song
in a YouTube Music playlist often comes with nothing but a title and an artist:
no album, no year, no cover. Sometimes it's the music video rather than the
studio version. Without the album, there's no right folder to put it in and no
proper tags to give it.

So before saving anything, Shiro swaps music videos for the official audio and
works out which album each track belongs to. It starts with the cheap checks
and only falls back to searching when it has to:

<ol class="not-prose my-8 list-none space-y-0 p-0 text-sm" aria-label="How Shiro finds the album for a playlist track">
  <li class="grid grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)] items-center gap-x-2">
    <div class="rounded-lg border border-border px-3 py-2 text-muted">A track from a playlist, with its title, artist and length. Music videos are already swapped for the official audio.</div>
  </li>
  <li aria-hidden="true" class="grid grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)] gap-x-2"><div class="mx-auto h-5 w-px bg-border"></div></li>
  <li class="grid grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)] items-center gap-x-2">
    <div class="rounded-lg border border-border bg-surface px-3 py-2 font-medium">Does the playlist say which album it's from?</div>
    <div class="text-center text-xs text-muted">yes&nbsp;&rarr;</div>
    <div class="rounded-lg border border-accent/40 px-3 py-2">Use that album<span class="block text-xs text-muted">confidence 1.0</span></div>
  </li>
  <li aria-hidden="true" class="grid grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)] gap-x-2"><div class="flex flex-col items-center text-xs text-muted"><span class="h-3 w-px bg-border"></span>no<span class="h-3 w-px bg-border"></span></div><div></div><div class="mx-auto w-px bg-border"></div></li>
  <li class="grid grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)] items-center gap-x-2">
    <div class="rounded-lg border border-border bg-surface px-3 py-2 font-medium">Matched this track before?</div>
    <div class="text-center text-xs text-muted">yes&nbsp;&rarr;</div>
    <div class="rounded-lg border border-accent/40 px-3 py-2">Reuse that match<span class="block text-xs text-muted">no searching needed</span></div>
  </li>
  <li aria-hidden="true" class="grid grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)] gap-x-2"><div class="flex flex-col items-center text-xs text-muted"><span class="h-3 w-px bg-border"></span>no<span class="h-3 w-px bg-border"></span></div><div></div><div class="mx-auto w-px bg-border"></div></li>
  <li class="grid grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)] items-center gap-x-2">
    <div class="rounded-lg border border-border bg-surface px-3 py-2 font-medium">Does YouTube Music list it under an album?</div>
    <div class="text-center text-xs text-muted">yes&nbsp;&rarr;</div>
    <div class="rounded-lg border border-accent/40 px-3 py-2">Direct match<span class="block text-xs text-muted">confidence 1.0</span></div>
  </li>
  <li aria-hidden="true" class="grid grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)] gap-x-2"><div class="flex flex-col items-center text-xs text-muted"><span class="h-3 w-px bg-border"></span>no, search<span class="h-3 w-px bg-border"></span></div><div></div><div class="mx-auto w-px bg-border"></div></li>
  <li class="grid grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)] items-center gap-x-2">
    <div class="rounded-lg border border-border bg-surface px-3 py-2 font-medium">Is there a result with the same title and artist?</div>
    <div class="text-center text-xs text-muted">yes&nbsp;&rarr;</div>
    <div class="rounded-lg border border-accent/40 px-3 py-2">Exact match<span class="block text-xs text-muted">confidence 0.95</span></div>
  </li>
  <li aria-hidden="true" class="grid grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)] gap-x-2"><div class="flex flex-col items-center text-xs text-muted"><span class="h-3 w-px bg-border"></span>no<span class="h-3 w-px bg-border"></span></div><div></div><div class="mx-auto w-px bg-border"></div></li>
  <li class="grid grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)] items-center gap-x-2">
    <div class="rounded-lg border border-border bg-surface px-3 py-2 font-medium">Does the closest result score 0.65 or more?<span class="block text-xs font-normal text-muted">45% title, 30% artist, 25% length</span></div>
    <div class="text-center text-xs text-muted">yes&nbsp;&rarr;</div>
    <div class="rounded-lg border border-accent/40 px-3 py-2">Close match<span class="block text-xs text-muted">confidence is the score</span></div>
  </li>
  <li aria-hidden="true" class="grid grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)] gap-x-2"><div class="flex flex-col items-center text-xs text-muted"><span class="h-3 w-px bg-border"></span>no, once the playlist is done<span class="h-3 w-px bg-border"></span></div><div></div><div class="mx-auto w-px bg-border"></div></li>
  <li class="grid grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)] items-center gap-x-2">
    <div class="rounded-lg border border-border bg-surface px-3 py-2 font-medium">Is it on the album the rest of the playlist matched?<span class="block text-xs font-normal text-muted">the most common one, if 2 or more tracks share it</span></div>
    <div class="text-center text-xs text-muted">yes&nbsp;&rarr;</div>
    <div class="rounded-lg border border-accent/40 px-3 py-2">Consensus match<span class="block text-xs text-muted">confidence 0.85</span></div>
  </li>
  <li aria-hidden="true" class="grid grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)] gap-x-2"><div class="flex flex-col items-center text-xs text-muted"><span class="h-3 w-px bg-border"></span>no<span class="h-3 w-px bg-border"></span></div><div></div><div class="mx-auto w-px bg-border"></div></li>
  <li class="grid grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)] items-center gap-x-2">
    <div class="rounded-lg border border-dashed border-border px-3 py-2 text-muted">Goes in the artist's <span class="font-mono">Singles/</span> folder</div>
    <div></div>
    <div class="rounded-lg bg-accent px-3 py-2 font-medium text-accent-contrast">Saved to <span class="font-mono">Artist/YYYY - Album/</span> and tagged</div>
  </li>
</ol>

Anything it's confident about gets saved, so running the same playlist again
skips the search. Tags are written in whatever format the file needs (ID3,
Vorbis comments or MP4), and everyone using the server gets their own folder. A
finished library looks like this:

```text
downloads/profiles/alex/
├── Fleetwood Mac/
│   ├── 1977 - Rumours/
│   │   ├── 01 - Second Hand News.opus
│   │   ├── 01 - Second Hand News.lrc
│   │   ├── 02 - Dreams.opus
│   │   ├── 02 - Dreams.lrc
│   │   ├── …
│   │   └── cover.jpg
│   └── Singles/     no album match
├── _Unmatched/      no known artist
└── _Unofficial/     not an official release
```

## One app, every device

The server is written in Python with FastAPI and SQLite. Whenever something
changes, like a download's progress or a new album in the library, it pushes an
update to every open app over Server-Sent Events, so nothing needs a refresh.

There's one client, written once in Expo and React Native, and it runs on the
web, Android and iOS. On a phone it hooks into the system media controls and
Android Auto, and can keep songs for offline listening. On Windows, macOS and
Linux it runs inside an Electron app. The client's API types are generated from
the server's OpenAPI schema, so nobody has to keep the two in sync by hand.

The downloading itself lives in a separate Python library. The server is built
on it, and it also works on its own as a command-line tool, for when you just
want files in a folder and no server at all. Each layer has its own tests:
pytest for the Python side, Vitest for the client, Playwright for end-to-end
runs, and a smoke test that starts the Docker image.

## Screenshots

<div class="not-prose breakout my-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
  <figure>
    <a data-lightbox="screenshots" class="cursor-zoom-in" href="/images/uploads/shiro-desktop-home.webp"><img src="/images/uploads/shiro-desktop-home.webp" alt="Shiro's home feed on desktop, with Listen again, Quick picks and suggestions" width="1920" height="1200" loading="lazy" class="h-auto w-full rounded-xl border border-border" /></a>
    <figcaption class="mt-2 text-center text-sm text-muted">Home</figcaption>
  </figure>
  <figure>
    <a data-lightbox="screenshots" class="cursor-zoom-in" href="/images/uploads/shiro-desktop-player.webp"><img src="/images/uploads/shiro-desktop-player.webp" alt="Shiro's full player on desktop, with synced lyrics" width="1920" height="1200" loading="lazy" class="h-auto w-full rounded-xl border border-border" /></a>
    <figcaption class="mt-2 text-center text-sm text-muted">Player with synced lyrics</figcaption>
  </figure>
  <figure>
    <a data-lightbox="screenshots" class="cursor-zoom-in" href="/images/uploads/shiro-desktop-library.webp"><img src="/images/uploads/shiro-desktop-library.webp" alt="Shiro's library on desktop, a grid of downloaded artists" width="1920" height="1200" loading="lazy" class="h-auto w-full rounded-xl border border-border" /></a>
    <figcaption class="mt-2 text-center text-sm text-muted">Library</figcaption>
  </figure>
  <figure>
    <a data-lightbox="screenshots" class="cursor-zoom-in" href="/images/uploads/shiro-desktop-artist.webp"><img src="/images/uploads/shiro-desktop-artist.webp" alt="An artist page in Shiro on desktop, with top songs" width="1920" height="1200" loading="lazy" class="h-auto w-full rounded-xl border border-border" /></a>
    <figcaption class="mt-2 text-center text-sm text-muted">Artist</figcaption>
  </figure>
  <figure class="sm:col-span-2 sm:mx-auto sm:w-1/2">
    <a data-lightbox="screenshots" class="cursor-zoom-in" href="/images/uploads/shiro-desktop-album.webp"><img src="/images/uploads/shiro-desktop-album.webp" alt="An album page in Shiro on desktop, with its track list" width="1920" height="1200" loading="lazy" class="h-auto w-full rounded-xl border border-border" /></a>
    <figcaption class="mt-2 text-center text-sm text-muted">Album</figcaption>
  </figure>
</div>

<div class="not-prose breakout my-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
  <figure>
    <a data-lightbox="screenshots" class="cursor-zoom-in" href="/images/uploads/shiro-phone-home.webp"><img src="/images/uploads/shiro-phone-home.webp" alt="Shiro's home feed on a phone" width="824" height="1678" loading="lazy" class="h-auto w-full rounded-xl border border-border" /></a>
    <figcaption class="mt-2 text-center text-sm text-muted">Home</figcaption>
  </figure>
  <figure>
    <a data-lightbox="screenshots" class="cursor-zoom-in" href="/images/uploads/shiro-phone-library.webp"><img src="/images/uploads/shiro-phone-library.webp" alt="Shiro's library on a phone, a grid of artists with their album counts" width="824" height="1678" loading="lazy" class="h-auto w-full rounded-xl border border-border" /></a>
    <figcaption class="mt-2 text-center text-sm text-muted">Library</figcaption>
  </figure>
  <figure>
    <a data-lightbox="screenshots" class="cursor-zoom-in" href="/images/uploads/shiro-phone-artist.webp"><img src="/images/uploads/shiro-phone-artist.webp" alt="An artist page in Shiro on a phone" width="824" height="1678" loading="lazy" class="h-auto w-full rounded-xl border border-border" /></a>
    <figcaption class="mt-2 text-center text-sm text-muted">Artist</figcaption>
  </figure>
  <figure>
    <a data-lightbox="screenshots" class="cursor-zoom-in" href="/images/uploads/shiro-phone-player.webp"><img src="/images/uploads/shiro-phone-player.webp" alt="Shiro's player on a phone, with the album cover, track details and playback controls" width="824" height="1678" loading="lazy" class="h-auto w-full rounded-xl border border-border" /></a>
    <figcaption class="mt-2 text-center text-sm text-muted">Player</figcaption>
  </figure>
</div>

<aside class="not-prose mt-16 max-w-prose text-sm leading-relaxed text-muted" aria-label="Disclaimer">
  <p class="mb-1.5 text-[0.6875rem] font-medium tracking-wider text-faint uppercase">Disclaimer</p>
  <p>
    Shiro isn't affiliated with YouTube or Google and is only meant for personal
    archiving.
  </p>
</aside>
