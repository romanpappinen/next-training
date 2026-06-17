# Next.js Course Project

A hands-on learning project built during a Next.js course. The goal was to explore the core concepts of modern web development with Next.js, React, and TypeScript — from routing and data fetching to styling, testing, and deployment.

## What's inside

### Core concepts covered

- **App Router** — file-based routing with layouts, nested routes, and route groups
- **Rendering strategies** — Static (SSG), Server-Side (SSR), and Incremental Static Regeneration (ISR) using `fetch` with `cache` and `revalidate` options
- **Client components** — `"use client"`, `useState`, `useEffect`, `useContext`
- **API Routes** — custom endpoints under `app/api/` handling GET and POST requests
- **Styling** — CSS Modules, Tailwind CSS, inline styles, and global stylesheets
- **Image optimization** — Next.js `<Image />` component
- **Script loading** — Next.js `<Script />` component with `strategy="afterInteractive"`
- **Context API** — global theme state with `ThemeProvider` and `useTheme`

### Pages

| Route | Description |
|---|---|
| `/` | Home — component showcase with theme toggle |
| `/about` | About page |
| `/blog` | Blog with ISR (revalidates every 10s) |
| `/blog/post` | Nested blog route |
| `/pages` | Posts list with ISR |
| `/hybrid` | Hybrid page mixing ISR and SSR |
| `/profile` | Profile page |
| `/final` | Final project home |
| `/final/calculator` | Calculator app built with `useState` |
| `/final/editor` | Text editor with live stats and transformations |
| `/final/quiz` | Multiple-choice quiz with score feedback |

### API Routes

| Endpoint | Method | Description |
|---|---|---|
| `/api/contact` | POST | Contact form handler |
| `/api/profile` | GET | Returns profile data |
| `/api/users` | GET, POST | List and create users |
| `/api/users/[id]` | GET | Get user by ID |
| `/api/product/[id]` | GET | Get product by ID |

### Testing

- **Jest** + **React Testing Library** — unit tests for utility functions and components
- **Playwright** — end-to-end tests for page rendering and navigation

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

```bash
# Run unit tests
npm test

# Run E2E tests
npm run test:e2e
```

## Tech stack

- [Next.js 15](https://nextjs.org) — React framework
- [React 19](https://react.dev) — UI library
- [TypeScript](https://www.typescriptlang.org) — type safety
- [Tailwind CSS](https://tailwindcss.com) — utility-first styling
- [Jest](https://jestjs.io) + [React Testing Library](https://testing-library.com) — unit testing
- [Playwright](https://playwright.dev) — end-to-end testing
- [Vercel](https://vercel.com) — deployment

## Deployment

Deployed on Vercel via GitHub integration. Every push to `main` triggers an automatic deployment.