# Lab 8.1: Next.js Blog with SSR and SSG (50 Points)

Deliverables for Lab 8.1 are implemented in the shared Next.js app: **`../my-blog/`**.

## Deliverables

- **Next.js project with TypeScript** — `../my-blog/`
- **`src/pages/index.tsx`** — SSG home page with ISR (`revalidate: 60`)
- **`src/pages/posts/[id].tsx`** — Dynamic SSG post pages (`getStaticPaths`, `getStaticProps`, `fallback: "blocking"`)
- **`src/pages/about.tsx`** — SSG about page
- **`src/types/index.ts`** — TypeScript interfaces (`Post`, `Author`)
- **`src/lib/api.ts`** — Data fetching and mock data

## Run

From project root:

```bash
cd ../my-blog && npm run dev
```

Open http://localhost:3000 and navigate to Home, About, and any post.
