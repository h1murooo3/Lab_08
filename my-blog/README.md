# Lab 08: Server-Side Rendering with Next.js

**Student Name:** Mazat Yersultan
**Date:** 14 march 2026 

## Overview

This project implements **Lab 8.1** (Next.js Blog with SSG/ISR) and **Lab 8.2** (SSR User Dashboard) using the Next.js Pages Router.

## SSR vs SSG vs ISR

| Feature      | SSR              | SSG               | ISR                    |
| ------------ | ---------------- | ------------------ | ---------------------- |
| When renders | Request time     | Build time         | Build + periodic       |
| Data fresh   | Always fresh     | Old until rebuild  | Fresh after interval   |
| Performance  | Slower           | Fastest            | Fast                   |
| Use case     | User-specific    | Blog, docs         | E-commerce, news       |

- **SSR (Server-Side Rendering):** Page is rendered on the server on every request. Best for user-specific or real-time data (e.g. dashboard).
- **SSG (Static Site Generation):** Page is pre-rendered at build time and served as static HTML. Best for blogs and static content.
- **ISR (Incremental Static Regeneration):** Static pages are revalidated after a set interval (e.g. `revalidate: 60`), balancing speed and freshness.

## Project Structure

- **`src/pages/index.tsx`** — SSG home page with list of posts (ISR, `revalidate: 60`)
- **`src/pages/posts/[id].tsx`** — SSG dynamic post pages (`getStaticPaths` + `getStaticProps`, `fallback: "blocking"`)
- **`src/pages/about.tsx`** — SSG about page (static)
- **`src/pages/about-ssr.tsx`** — SSR about page (for comparison)
- **`src/pages/dashboard.tsx`** — SSR user dashboard (user, notifications, analytics)
- **`src/types/index.ts`** — TypeScript interfaces (`Post`, `Author`)
- **`src/lib/api.ts`** — Data fetching and mock data (posts, authors, user, notifications, analytics)

## SSR vs SSG Performance Comparison

- **First load:** SSG is faster (pre-rendered HTML). SSR waits for server render on each request.
- **Data freshness:** SSR always has up-to-date data; SSG is fresh only after rebuild or ISR revalidation.
- **Server load:** SSR hits the server on every request; SSG serves cached static files.

Compare in the app:

- **`/about`** — SSG (timestamp is from last build/revalidation).
- **`/about-ssr`** — SSR (timestamp updates on every load).

## How to Run

```bash
cd my-blog
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## References

- React and React Native, Fifth Edition (Packt 2024), Ch. 13 — Server-Side Rendering (pp. 195–220)
- Next.js: getStaticProps, getStaticPaths, getServerSideProps
