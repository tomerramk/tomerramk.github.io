# [tomerramk.github.io](https://tomerramk.github.io)

Personal site and portfolio, built with [Astro](https://astro.build). Static
output, deployed to GitHub Pages.

Live: [tomerramk.github.io](https://tomerramk.github.io)

## Stack

- [Astro](https://astro.build) + [React](https://react.dev) islands
- [Tailwind CSS](https://tailwindcss.com)
- [Sveltia CMS](https://github.com/sveltia/sveltia-cms) for editing content at
  `/admin`
- [Bun](https://bun.sh) as package manager and script runner

## Development

```sh
bun install
bun run dev
```

Other scripts:

```sh
bun run build   # production build to dist/
bun run preview # preview the production build locally
bun run check   # type-check
bun run format  # format with Prettier
```

## Content

Projects and articles live as Markdown files under `src/content/`. They can be
edited directly, or through the CMS at `/admin` once deployed (see
`public/admin/config.yml`).

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site
and publishes it to GitHub Pages.
