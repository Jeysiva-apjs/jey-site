# jey-site

Jey's personal link-in-bio site — space theme, mobile-first. Built with [Astro](https://astro.build), edited with [Pages CMS](https://pagescms.org), hosted free on Cloudflare Pages.

## Pages

| Page | URL | Content lives in |
|---|---|---|
| Home | `/` | `src/data/site.json` |
| About | `/about` | `src/data/about.json` |
| Movies | `/movies` | `src/content/movies/*.md` (one file per movie) |
| Perfumes | `/perfumes` | `src/content/perfumes/*.md` (one file per perfume) |
| Unposted | `/unposted` | `src/data/gallery.json` + images in `public/uploads/` |
| Playlists | `/playlists` | `src/data/playlists.json` |
| Wishlist | `/wishlist` | `src/data/gifts.json` |

## Updating content (easiest: phone)

1. Open **https://app.pagescms.org** and sign in with GitHub.
2. Pick the `jey-site` repo.
3. Use the forms: add a movie, upload a photo, change the status line… then **Save**.
4. Cloudflare rebuilds the site automatically — live in about a minute.

You can also edit the files directly on github.com.

### Adding a movie by hand

Create `src/content/movies/my-movie.md`:

```md
---
title: "Interstellar"
verdict: WATCH        # WATCH or SKIP
genre: "Sci-fi"
year: "2014"
take: "Cried at a bookshelf. Worth it."
date: 2026-12-11
---
```

Set `favourite: true` on one movie to show it in the **All-time favourite** card. Perfumes work the same way (`verdict: BUY` or `SKIP`).

## Hosting on Cloudflare Pages (one-time, free)

1. Go to **dash.cloudflare.com** → Workers & Pages → Create → Pages → **Connect to Git**.
2. Choose the `jey-site` repo.
3. Framework preset: **Astro** (build command `npm run build`, output folder `dist`).
4. Deploy. You get a free `jey-site.pages.dev` link — put it in your Instagram bio.

## Run locally (optional)

```bash
npm install
npm run dev      # http://localhost:4321
```
