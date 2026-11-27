# LUMEN — Movie Discovery

**CS4032 Web Programming, Assignment 3** · Topic **34: Movie discovery**

> Complete the group details below before submission. The project is ready to run, but the group number, members, repository and video are specific to your team.

| Group detail | Value |
| --- | --- |
| Group number | **[Add group number]** |
| Member 1 | **[Name — roll number]** |
| Member 2 | **[Name — roll number]** |
| Member 3 | **[Name — roll number]** |
| GitHub/GitLab repository | **https://github.com/i242135-cell/CS4032-A3-LUMEN** |
| Video demo | **[Add Google Drive/YouTube link if hosted online]** |
| Vercel deployment | **[Add link if claiming bonus]** |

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

## Contribution table

Replace this planning table with the actual work and Git history of each member before submission. All three members must make real contributions and explain their own code in the video.

| Member | Pages and components built | Git commits |
| --- | --- | --- |
| [Member 1] | [Add actual contribution] | [Add commits] |
| [Member 2] | [Add actual contribution] | [Add commits] |
| [Member 3] | [Add actual contribution] | [Add commits] |

## Design and assets

The visual direction is an original editorial layout inspired by the references in the assignment brief. Poster and cast portrait images are local optimized copies retrieved from IMDb title suggestion imagery for this educational demo. The featured *Interstellar* still is from [GQ España](https://www.revistagq.com/noticias/articulo/que-significa-que-el-universo-se-expande); it is also used as one catalog image. Trailer IDs point to public videos from official studio and distributor channels where available. Images are displayed with `next/image`; no live image API is needed.

**AI tools used:** OpenAI Codex was used to implement the frontend, create mock data, structure the routes and README, and check the production build and browser interactions. Team members should review and be able to explain all code they present.

## Submission reminders

Record the required 8–12 minute three-member demo. Before zipping, add the group details and links above, ensure all three members have visible contributions in the shared Git repository, and exclude `node_modules` and `.next`. Name the zip according to the exact format in the assignment PDF.
