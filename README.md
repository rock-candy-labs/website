# Rock Candy website

The home page and documentation of [Rock Candy](https://github.com/rock-candy-labs/rock-candy), built with [Astro](https://astro.build) as static HTML.

```sh
npm install
npm run dev      # http://localhost:4321/
npm run build    # writes dist
```

- The documentation is in `src/content/docs`, one Markdown file per page, served at `/docs/<file name>/`. The top of each file gives its title, group, order, lead and related pages; `src/lib/docs.ts` explains each field. A page marked `draft: true` still holds the old guide's text and says so.
- `![](media:name)` in a page shows a picture from `src/lib/media.ts`. A quote becomes a note, its first paragraph the title.
- Check every key, command and screen against the program before writing it.
- `astro.config.mjs` has the address of the site.
- `src/lib/media.ts` lists every picture of the product. Today they are captures with fictional data, made by `scripts/captures`; replace an entry there with a real capture or a narrated video.
- `src/styles/tokens.css` and `src/styles/components.css` are copies from the brand kit. Page layout goes in `src/styles/site.css`.

The fonts use the SIL Open Font License, in `public/licenses`.
