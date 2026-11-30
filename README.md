# MX / Dinnx

My corner of the internet. It looks like a Netscape window sitting on a dying CRT and it behaves like one too: back and forward buttons that really go back and forward, a location bar that changes, a tiny music player, a fake visitor counter that is honest about being fake.

No framework, no runtime dependencies. TypeScript, Vite, and a CSS file that got out of hand.

## Why it exists

Every portfolio template I found was the same page with different pictures. I wanted something that feels like a place you land on at 3am and are not sure how you got there. So it is a browser inside a browser, pretending it is 1998, with the colours turned down.

## Run it

```
bun install
bun run dev
```

npm works too, nothing in here cares which one you use.

```
bun run build
bun run preview
```

`build` runs `tsc` first, so a type error stops the build instead of reaching production.

## Keys

| key | does |
| --- | --- |
| `1` `2` `3` `4` | about, projects, experience, skills |
| `/` | search the current list |
| `m` | play / pause |
| `c` | CRT on / off |
| `Esc` | close search and menus |

The FX button in the status bar toggles scanlines, tape noise, dark edges, colour fringe and wobble one by one. Close the window with the red-ish button and you get a desktop icon to bring it back.

## How it is put together

```
src/
  data.ts          everything that is about me lives here
  router.ts        History API router
  pages/           one file per route, they only format data
  components/      player, stars, typer, clock, fx, find, window controls
  styles/main.css  the whole look
public/assets/     sky tile, profile gif, three songs
```

A few decisions that are worth explaining:

**Content is data.** Change `src/data.ts` and the site changes. Pages are plain functions that return a string, and every value goes through `esc()` before it touches `innerHTML`. It is boring on purpose.

**The router tracks its own position.** The History API will not tell you whether a forward entry exists, so each entry stores an index in `history.state` and the router remembers the highest one it has seen. That is how Back and Forward grey out correctly, and why refreshing on `/skills` works instead of dumping you on the home page.

**The CRT is CSS.** Scanlines, vignette, the rolling bar and the tape tear are fixed overlays. The noise is an inline SVG `feTurbulence` that gets nudged around with `steps()`. The FX menu only toggles `fx-no-*` classes on `body`, so turning an effect off costs nothing.

**The sky is two things.** A pixel GIF tile that falls forever, and a canvas with 160 stars on top. Neither is clever. Together they are enough.

**Audio starts paused.** Browsers block autoplay and fighting that is a waste of a Tuesday. One `Audio` element, three tracks, and it moves to the next song when one ends.

**The visitor counter lives in `localStorage`.** So it counts visits from your browser only, and the page says "on this browser" for that reason.

## Deploy

Cloudflare Pages, free tier is plenty.

1. Push the repo to GitHub.
2. Workers & Pages, Create, Pages, Connect to Git.
3. Build command `bun run build` (or `npm run build`), output directory `dist`.

`public/_redirects` sends every path to `index.html`, so `/projects` and friends survive a refresh.

## Music

Duvet is by bôa, No Surprises is by Radiohead. The files are here so the player has something to play, they belong to their artists. If you fork this, bring your own songs and edit `PLAYLIST` in `src/data.ts`.

## Contact

ssdcv@proton.me  
GitHub [TheDinnx](https://github.com/TheDinnx), X [@Tsb7x](https://x.com/Tsb7x), TikTok [@u7mf](https://www.tiktok.com/@u7mf), Discord `8_2a`
