# Portfolio

Diwanshu's portfolio: one page, black and white, built with Next.js 16 (App Router) and React 19.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production build
```

## Where things are

| Path | What it holds |
| --- | --- |
| `lib/content.ts` | Every piece of text and data on the page: services, tools, projects, experience, facts, principles. Edit copy here. |
| `app/page.tsx` | The page layout. Static sections render on the server. |
| `app/globals.css` | All styles. Colours and spacing are CSS variables at the top. |
| `components/Hero.tsx` | Hero photo, the drifting name (cursor swell, scroll speed and lean). |
| `components/Nav.tsx` | Navbar: clear at the top, blurred bar once you scroll, hides on scroll down, phone menu. |
| `components/SwellText.tsx` | Letters that get heavier near the cursor (the nav logo). |
| `components/Toolbox.tsx` | The packed bubble cloud of tools, sized by how often each was used. |
| `components/Work.tsx` | Stacked project cards and their mock-screen collages. |
| `public/img/` | The hero portrait, wide (desktop) and tall (phone). |

Tool logos in the bubble cloud load from [Simple Icons](https://simpleicons.org). A circle falls back to the tool's name if its logo fails to load.

Motion respects `prefers-reduced-motion`: the name, cloud and reveals stay still.
