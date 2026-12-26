# Dil Afsana Swarna — Portfolio

Personal portfolio built with Next.js, React, Tailwind CSS, shadcn/ui and GSAP.

## Development

```bash
pnpm install
pnpm dev
```

Checks: `pnpm lint`, `pnpm typecheck`, `pnpm build`.

## Editing content

All text and links live in `lib/data/portfolio.ts`. Links, email and CV stay
hidden while their value is `null`. The contact form posts to
`contact.formEndpoint`, or opens the visitor's email app if only
`contact.email` is set.

## Deployment

Set `NEXT_PUBLIC_SITE_URL` to the public address (for example
`https://example.com`) for the sitemap and social preview links. On Vercel the
production domain is used if it is not set.
