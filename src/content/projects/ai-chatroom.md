---
title: AI Chatroom
description: |-
  A real-time chat app where several people talk to a locally run language
  model at once, each in their own conversation and with the persona they pick.
date: 2025-03-02
tags:
  - python
  - typescript
  - react
  - websockets
  - llm
link: ''
repo: https://github.com/tomerramk/ai-chatbot
coverImage: /images/uploads/ai-chatroom-chat-light.webp
featured: false
---

AI Chatroom is a chat app backed by a language model running on your own
machine. You pick a name and a personality for the bot (helpful, funny or
formal), join, and start asking questions. Everyone connected gets their own
conversation, and the bot remembers what was said earlier in it. You also see
how many people are online and when someone joins or leaves.

The server downloads whichever Hugging Face model you name on first launch, so
later starts are quick. Gated models like Mistral 7B Instruct also need an
access token and the model's terms accepted on its page.

## One model, many users

A language model on one machine can only answer one question at a time, but
people don't wait their turn to type. So the WebSocket server never talks to
the model directly. Every incoming message goes into a queue, and a single
worker takes them in order and runs the model on a background thread. That
keeps the server free to accept new connections and messages while an answer
is being written, and each reply goes back only to the person who asked.

You can see it in the server log: one user asks at 18:42:08 and another at
18:42:13, and the answers come back in the same order, at :15 and :29.

<figure class="not-prose breakout my-8">
  <a data-lightbox="ai-chatroom" class="cursor-zoom-in" href="/images/uploads/ai-chatroom-server-logs.webp"><img src="/images/uploads/ai-chatroom-server-logs.webp" alt="The AI Chatroom server log: two users log in, send questions a few seconds apart, and get their answers back in order" width="1916" height="700" loading="lazy" class="h-auto w-full rounded-xl border border-border" /></a>
  <figcaption class="mt-2 text-center text-sm text-muted">Server log with two users connected</figcaption>
</figure>

## Shipping it

The client is React and TypeScript with Vite, Tailwind CSS and Radix UI, with a
light and a dark theme. Both halves are packaged as Windows apps: the client
runs in Electron with a proper installer, and the Python server is bundled into
a standalone executable with PyInstaller. The code in both is obfuscated before
packaging, using javascript-obfuscator and PyArmor.

I built it in about a week, from first commit to packaged apps.

## Screenshots

<div class="not-prose breakout my-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
  <figure>
    <a data-lightbox="ai-chatroom" class="cursor-zoom-in" href="/images/uploads/ai-chatroom-login.webp"><img src="/images/uploads/ai-chatroom-login.webp" alt="AI Chatroom's login screen, with fields for name and port and a chatbot personality picker" width="1484" height="992" loading="lazy" class="h-auto w-full rounded-xl border border-border" /></a>
    <figcaption class="mt-2 text-center text-sm text-muted">Login and personality</figcaption>
  </figure>
  <figure>
    <a data-lightbox="ai-chatroom" class="cursor-zoom-in" href="/images/uploads/ai-chatroom-chat-light.webp"><img src="/images/uploads/ai-chatroom-chat-light.webp" alt="A conversation in AI Chatroom's light theme, with notices when another user joins and leaves" width="1484" height="986" loading="lazy" class="h-auto w-full rounded-xl border border-border" /></a>
    <figcaption class="mt-2 text-center text-sm text-muted">Chat, light theme</figcaption>
  </figure>
  <figure>
    <a data-lightbox="ai-chatroom" class="cursor-zoom-in" href="/images/uploads/ai-chatroom-chat-dark.webp"><img src="/images/uploads/ai-chatroom-chat-dark.webp" alt="A conversation in AI Chatroom's dark theme, showing two users online" width="1484" height="992" loading="lazy" class="h-auto w-full rounded-xl border border-border" /></a>
    <figcaption class="mt-2 text-center text-sm text-muted">Chat, dark theme</figcaption>
  </figure>
</div>
