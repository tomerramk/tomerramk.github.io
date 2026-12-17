---
title: Portfolio site
description: |-
  The site you're on: a static Astro site on GitHub Pages, with a CMS I can
  publish from on my phone and no server behind it.
date: 2026-08-23
tags:
  - astro
  - typescript
  - react
  - tailwind
link: ''
repo: https://github.com/tomerramk/tomerramk.github.io
coverImage: ''
featured: false
---

This is the site you're reading. It's built with Astro and Tailwind CSS, with a
couple of small React islands for the theme toggle and the tag filter on the
projects page. Everything is generated ahead of time, and every push to `main`
builds it with GitHub Actions and publishes it to GitHub Pages.

## Editing from anywhere

I wanted to be able to add a project or fix a typo from my phone without
running a server for it. The site uses Sveltia CMS, a Git-based editor that
lives at `/admin` and is served from this repository rather than a CDN. I sign
in with a GitHub access token, and publishing commits straight to `main`, which
kicks off the same deploy as a normal push. Images are converted to WebP and
resized in the browser before they're uploaded, so a photo from my phone never
lands in the repo at full size.

Every piece of content has a schema, and the CMS forms mirror it. If the two
ever disagree, the build fails, so a bad edit shows up as a failed deploy
rather than a broken page.