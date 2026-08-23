---
title: Asciiify
description: |-
  A Rust-powered CLI and library that converts images and videos into ASCII art.
  Supports classic characters, Unicode half-blocks, and braille patterns for terminal display.
date: 2026-04-10
tags:
  - rust
  - cli
  - ascii-art
  - image-processing
  - video-processing
link: ''
repo: https://github.com/tomerramk/asciiify
coverImage: /images/uploads/pasted-image-1787475555970.webp
featured: true
---

Asciiify turns images and video into monochrome ASCII art for the terminal.
It supports three output modes: classic ASCII characters, Unicode
half-blocks for extra vertical resolution, and braille patterns for the
highest resolution, and reads most common formats (PNG, JPEG, GIF, WebP,
TIFF for images; MP4, MKV, MOV, WebM and more for video).

The core is written in Rust, with bindings for Python, Node.js/TypeScript,
and Go, so it runs as a standalone CLI or drops into other projects on
Windows, macOS, and Linux.
