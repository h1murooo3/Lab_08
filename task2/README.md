# Lab 8.2: SSR User Dashboard (50 Points)

Deliverables for Lab 8.2 are implemented in the shared Next.js app: **`../my-blog/`**.

## Deliverables

- **`src/pages/dashboard.tsx`** — SSR user dashboard (`getServerSideProps`): user profile, notifications, analytics, current time
- **`src/pages/about.tsx`** — SSG about page
- **`src/pages/about-ssr.tsx`** — SSR about page (for comparison)
- **`src/lib/api.ts`** — Extended with `User`, `Notification`, `getCurrentUser`, `getUserNotifications`, `getUserAnalytics`
- **README** — See `../my-blog/README.md` for SSR vs SSG comparison and performance notes

## Run

From project root:

```bash
cd ../my-blog && npm run dev
```

- **Dashboard (SSR):** http://localhost:3000/dashboard  
- **About (SSG):** http://localhost:3000/about  
- **About (SSR):** http://localhost:3000/about-ssr  

Compare timestamps on About vs About (SSR) to see the difference between build-time and request-time rendering.
