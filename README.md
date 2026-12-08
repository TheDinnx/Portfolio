<h1>MX</h1>

My corner of the internet: a Netscape window sitting on a dying CRT. TypeScript, Vite and plain CSS, with no framework and no runtime dependencies.

---

**Features**

- Working back, forward, reload and location bar
- A music player with its own draggable window, live spectrum, seek and volume
- Skills shown as a searchable map of planets
- Tutorials, roadmaps with saved progress, and resources
- Projects and activity pulled live from GitHub
- Cards that tilt in 3D toward the mouse
- A visitor counter backed by Cloudflare KV
- CRT effects that can be switched off one by one from the FX button

---

**Run it**

    bun install
    bun run dev

Build for production:

    bun run build
    bun run preview

---

**Keys**

- `1` to `7` switch pages
- `/` search
- `m` play or pause
- `c` CRT on or off
- `Esc` close menus and search

---

**Structure**

    src/
      data.ts          personal content and playlist
      learnData.ts     tutorials and resources
      roadmapData.ts   roadmaps and steps
      github.ts        repositories and activity
      router.ts        page routing
      pages/           one file per page
      components/      player, effects and window controls
      styles/main.css  the whole look
    functions/         visitor counter
    public/assets/     images and songs

---

**Deploy**

Cloudflare Pages with build command `bun run build` and output directory `dist`.

---

**Music**

The songs belong to their artists. If you fork this, bring your own and edit the playlist in `src/data.ts`.
