# Yosh Avlod Kanali — Website

Official website of the **Yosh Avlod** YouTube channel: latest videos, channel stats, program and OS downloads, and Windows/Office activation guides. Available in Uzbek (default), English and Russian.

Built with [Next.js 16](https://nextjs.org) (App Router), React 19, TypeScript, Tailwind CSS 4 and Framer Motion.

## Getting started

Requirements: Node.js 20+.

```bash
npm install
cp .env.example .env.local   # then fill in the values (see below)
npm run dev                  # http://localhost:3000
```

| Script | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Environment variables

Create `.env.local` in the project root (all `.env*` files are git-ignored):

```env
# YouTube Data API v3 — used by the home, /videos and /stats pages
NEXT_PUBLIC_YOUTUBE_API_KEY=
NEXT_PUBLIC_YOUTUBE_CHANNEL_ID=

# Supabase — used by the /programs page ("programs" table)
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Without the YouTube variables the video and stats sections render empty. Without Supabase, `/programs` falls back to the built-in list in `src/data/programs.ts`.

> **Note:** the Supabase anon key is exposed to the browser, so make sure Row Level Security is enabled on the `programs` table (read-only for anonymous users).

## Project structure

```
src/
├── app/                    # Routes (App Router)
│   ├── page.tsx            # Home (server) → HomeClient.tsx
│   ├── videos/             # Latest + cybersecurity playlist videos
│   ├── stats/              # Channel statistics
│   ├── programs/           # Channel programs, local AI tools, Office downloads
│   ├── os/                 # Operating systems + activation guides
│   └── author/             # About the author / team
├── components/
│   ├── ui/                 # Navbar, Footer, Button, Card, Section, GradientText
│   ├── icons/              # OS and Office logo components
│   └── ParticleLogo.tsx    # Animated particle logo on the home page
├── context/
│   └── LanguageContext.tsx # Current locale (saved in localStorage)
├── data/                   # Static content — edit these to update listings
│   ├── operatingSystems.ts # OS cards on /os
│   └── programs.ts         # Fallback programs, local AI tools, Office products
├── lib/
│   ├── youtube.ts          # YouTube Data API helpers (cached 1–24h)
│   ├── supabase.ts         # Supabase client
│   └── types.ts            # Shared TypeScript types
└── translations/           # uz.ts (source schema), en.ts, ru.ts
```

## Common tasks

- **Add or edit an operating system** — add an entry to `OPERATING_SYSTEMS` in [`src/data/operatingSystems.ts`](src/data/operatingSystems.ts). If it needs a new logo, export one from [`src/components/icons/OSLogos.tsx`](src/components/icons/OSLogos.tsx).
- **Add a local AI tool or Office product** — edit [`src/data/programs.ts`](src/data/programs.ts).
- **Add a channel program** — insert a row into the Supabase `programs` table (`title`, `description`, `download_url`, `version`).
- **Change UI text** — edit the matching key in all three files in `src/translations/`. `uz.ts` defines the schema, so `en.ts` and `ru.ts` must have the same keys.
- **Change the cybersecurity playlist** — update `CYBERSECURITY_PLAYLIST_ID` in [`src/lib/youtube.ts`](src/lib/youtube.ts).

## License

[GPL-3.0](LICENSE)
