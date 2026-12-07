# MX

My corner of the internet. It looks like a Netscape window sitting on a dying CRT and it behaves like one too: back and forward buttons that really go back and forward, a location bar that changes, a tiny music player and a real visitor counter backed by Cloudflare KV.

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
| `1` to `7` | about, projects, experience, skills, tutorials, roadmaps, resources |
| `/` | search (on Skills it focuses the skills search box) |
| `m` | play / pause |
| `c` | CRT on / off |
| `Esc` | close search and menus |

The FX button in the status bar toggles scanlines, tape noise, dark edges, colour fringe and wobble one by one. The last button turns them all off and then becomes "all on". Hovering any link shows its address in the status bar, and every click leaves a small burst at the pointer. Close the window with the red-ish button and you get a desktop icon to bring it back.

## Repos and activity are not typed in by hand

The Projects page asks the GitHub API for my public repos (forks skipped) and shows each one with its description, language, stars and topics as `#hashtags`. Edit a topic on GitHub and it shows up here on the next refresh. Nothing about my repos lives in the source.

Two details that matter:

- Responses are cached in `localStorage` for two minutes and revalidated with an `ETag`. A `304` does not count against GitHub's 60 requests an hour limit for anonymous clients, so refreshing is cheap. The page also re-checks every five minutes while it is open.
- The contribution graph is the green squares. GitHub only exposes that through GraphQL, which needs a token, and a token has no business sitting in a static site. So the graph comes from a public mirror (`github-contributions-api.jogruber.de`) and is cached for an hour. If it ever dies, the page says so instead of breaking. Swap the URL in `src/github.ts` if you want another source.

If both calls fail and there is no cache, Projects falls back to the short list in `src/data.ts`.

## How it is put together

```
src/
  main.ts          app bootstrap, navigation and event wiring
  skillList.ts     skills list and categories
  skillExtra.ts    extra skill details
  resourceExtra.ts extra resource entries
  components/clearZone.ts  tracks the .pfp box and cuts a hole in the CRT overlays (vignette, scanlines, noise) so the photo stays clean
  visits.ts        visitor counter client
  utils.ts         shared DOM and formatting helpers
  types.ts         shared TypeScript types
  data.ts          everything that is about me lives here
  learnData.ts     tutorials and resources
  roadmapData.ts   roadmaps, categories and steps
  github.ts        repos, topics and activity with ETag cache
  router.ts        History API router
  pages/           one file per route, they only format data
  components/      player, stars, typer, clock, fx, find, window controls
  styles/main.css  the whole look
functions/api/     Cloudflare Pages Functions (KV-backed visit counter)
public/assets/     sky tile, profile gif, three songs
```

A few decisions that are worth explaining:

**Skills are planets.** Each category on the Skills page is a node on a small map. The six planets sit on a ring and the connecting lines are measured from the real planet positions after layout, so they survive any screen size. The planet you tap turns red. Tap a planet for the details.

**Skills are searchable.** The search box on the Skills page matches skill names and categories. Planets that do not match fade out, matching ones glow, and each match is a chip that opens its planet with the skill highlighted.

**Roadmaps have options.** 23 paths grouped by category, a status filter (all, todo, done), a random path button, a next up shortcut, tick a whole step at once, and the last roadmap you opened is remembered. Progress lives in `localStorage`.

**Buttons answer back.** A click spawns a ripple at the pointer (a ring on planets) and a small press animation. It is one delegated listener in `components/ripple.ts`.

**Reloads stay dark.** The stylesheet is linked from `index.html`, the page background is inlined, and the window fades in once fonts are ready, so there is no unstyled or white flash. The Reload button animates the content in without ever making the view transparent.

**Content is data.** Change `src/data.ts` and the site changes. Pages are plain functions that return a string, and every value goes through `esc()` before it touches `innerHTML`. It is boring on purpose.

**The router tracks its own position.** The History API will not tell you whether a forward entry exists, so each entry stores an index in `history.state` and the router remembers the highest one it has seen. That is how Back and Forward grey out correctly, and the hash in the URL is what makes a refresh land on the same page.

**The CRT is CSS.** Scanlines, vignette, the rolling bar and the tape tear are fixed overlays. The noise is an inline SVG `feTurbulence` that gets nudged around with `steps()`. The FX menu only toggles `fx-no-*` classes on `body`, so turning an effect off costs nothing.

**The sky is two things.** A pixel GIF tile that falls forever, and a canvas with 160 stars on top. Neither is clever. Together they are enough.

**Audio starts paused.** Browsers block autoplay and fighting that is a waste of a Tuesday. One `Audio` element, three tracks, and it moves to the next song when one ends.

**The visit counter lives in Cloudflare KV.** A browser counts once a day per network, only after real interaction, and bots and scripts are ignored.

## Deploy

Cloudflare Pages, free tier is plenty.

1. Push the repo to GitHub.
2. Workers & Pages, Create, Pages, Connect to Git.
3. Build command `bun run build` (or `npm run build`), output directory `dist`.

Routes are hashes (`#about`, `#projects`, `#experience`, `#skills`), so there is nothing to configure on the server and a refresh always lands where you were.

## Music

Duvet is by bôa, No Surprises is by Radiohead. The files are here so the player has something to play, they belong to their artists. If you fork this, bring your own songs and edit `PLAYLIST` in `src/data.ts`.
