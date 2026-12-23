# ausiejus.lt

[![CI](https://github.com/IgnasA/ausiejus.lt/actions/workflows/ci.yml/badge.svg)](https://github.com/IgnasA/ausiejus.lt/actions/workflows/ci.yml)

## Stack

- Next.js (static export) + TypeScript
- [Gija](https://github.com/IgnasA/gija), my own design system, for the
  components; `app/globals.css` maps this site's `@property`-typed tokens onto
  Gija's, so a re-brand recolors every component
- Gija isn't on npm: the built package sits in `vendor/`. To update it, run
  `npm run package` in the Gija repo, copy the new `.tgz` here and
  `npm install ./vendor/<file>`
- Deployed on Vercel at [ausiejus.lt](https://ausiejus.lt)

## Development

```bash
npm install
npm run dev
```

`npm run build` produces the static export in `out/`.

SEO files (`robots.txt`, `sitemap.xml`) are generated from `app/robots.ts` and
`app/sitemap.ts`; JSON-LD lives in `app/layout.tsx`. See
[docs/AUDIT.md](docs/AUDIT.md) for the latest performance / SEO / a11y audit.

## How this was built

The site was planned and built ticket-by-ticket with an agent-driven
workflow; the full decision trail — research, prototypes, and every design
decision — lives in [tracker/](tracker/), starting from
[the map](tracker/map.md).
