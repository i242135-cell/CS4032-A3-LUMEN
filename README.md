# LUMEN — Movie Discovery

**CS4032 Web Programming, Assignment 3** · Topic **34: Movie discovery**

> Complete the group details below before submission. The project is ready to run, but the group number, members, repository and video are specific to your team.

| Group detail | Value |
| --- | --- |
| Group number | **G02** |
| Member 1 | **BASIT HAFEEZ - 24I-2129** |
| Member 2 | **PIRZADA NAVEEDULLAH SHAH -  24I-2040** |
| Member 3 | **MUHAMMAD KASHAN ALI - 24I-2135** |
| GitHub/GitLab repository | **https://github.com/i242135-cell/CS4032-A3-LUMEN** |
| Video demo | **[Add Google Drive/YouTube link if hosted online]** |
| Vercel deployment | **https://lumenbnk.vercel.app/** |

## About the app

LUMEN is a minimal film discovery journal with a full-width cinematic homepage, searchable movie and TV collections, title details and a browser-based watchlist. It uses local typed mock data and frontend state only; there is no backend, database or real login.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Check the production build with `npm run build`.

## Routes

| Route | What it shows |
| --- | --- |
| `/` | Featured film and five horizontally scrollable movie rows |
| `/movies` | Full movie catalog with search, genre, year, rating and mood filters, plus sorting |
| `/movies/[id]` | Dynamic film detail, cast, providers, trailer action and similar titles |
| `/tv` | Curated TV collection with the same discovery controls |
| `/tv/[id]` | Dynamic TV detail |
| `/watchlist` | Saved films and series from browser local storage |
| `/about` | About LUMEN |
| `/contact` | Controlled form with client-side validation and confirmation |
| Unknown route/ID | Custom 404 page |

The movie route also has a loading skeleton in `src/app/movies/loading.tsx`.

The movie collection has **20 typed records** in `src/lib/movies.ts`; the TV collection adds six. All lists use mock data. Provider names are illustrative and may not be current. Every title has a **Watch trailer** button that opens an embedded trailer on the page. The header search opens a quick-search panel with direct title links.

## Components and state

Reusable components live in `src/components/`: `Navbar`, `Footer`, `SectionHeading`, `Hero`, `MovieCard`, `MovieGrid`, `MovieExplorer`, `WatchlistButton`, `WatchlistView`, `TrailerButton`, `CastStrip`, `ProviderList`, `EmptyState`, `ContactForm` and `DetailPage`. Each has typed props. `MovieGrid`, `SectionHeading`, `DetailPage` and `MovieExplorer` are reused on multiple routes with different props.

The route pages that display data are Server Components. `MovieExplorer` is a Client Component for live search, filtering and sorting; `ContactForm` is a Client Component for controlled fields and validation; `WatchlistProvider` and `WatchlistButton` manage saved state; `TrailerButton` controls the dialog.

Watchlist changes are saved in `localStorage` and remain in the same browser. Contact form submission only updates React state and shows a confirmation.


## Team work split

This is the ownership plan for the remaining review, improvements and video walkthrough. Each member should make and commit their own code changes before the contribution table is treated as final.

| Member | Area to own | Main files to review and improve | Video walkthrough |
| --- | --- | --- | --- |
| Basit Hafeez (24I-2129) | Homepage and shared design | `src/app/page.tsx`, `src/app/layout.tsx`, `src/app/globals.css`, `src/app/about/page.tsx`, `Navbar`, `SearchPanel`, `Hero`, `HorizontalRail`, `Footer` | Home, responsive layout, navigation, header search and reusable UI |
| Pirzada Naveedullah Shah (24I-2040) | Discovery and title details | `src/lib/movies.ts`, `src/app/movies/`, `src/app/tv/`, `MovieExplorer`, `MovieGrid`, `MovieCard`, `DetailPage`, `DetailBackLink`, `CastStrip`, `ProviderList`, `TrailerButton` | Mock data, dynamic routes, filters, detail pages, loading and trailers |
| Muhammad Kashan Ali (24I-2135) | Watchlist, form and feedback states | `src/app/watchlist/`, `src/app/contact/`, `src/app/error.tsx`, `src/app/not-found.tsx`, `WatchlistProvider`, `WatchlistButton`, `WatchlistView`, `ContactForm`, `EmptyState` | Watchlist state, contact validation, confirmation, empty and error states |

### Actual contributions

Replace the pending entries below with the real changes and commit hashes after each member contributes. The current Git history does not establish three separate contributors.

| Member | Actual code changes | Commit hashes |
| --- | --- | --- |
| Basit Hafeez | Pending | Pending |
| Pirzada Naveedullah Shah | Pending | Pending |
| Muhammad Kashan Ali | Pending | Pending |

## Design and assets

The visual direction is an original editorial layout inspired by the references in the assignment brief. Poster and cast portrait images are local optimized copies retrieved from IMDb title suggestion imagery for this educational demo. The featured *Interstellar* still is from [GQ España](https://www.revistagq.com/noticias/articulo/que-significa-que-el-universo-se-expande); it is also used as one catalog image. Trailer IDs point to public videos from official studio and distributor channels where available. Images are displayed with `next/image`; no live image API is needed.

## AI tools used

OpenAI Codex helped implement the frontend, create mock data, organize the routes and README, and check the build and browser interactions. Each member should understand and be able to explain the code they present.

