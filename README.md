# COMP.7214 — SPA Framework Demos (Next.js & Vue)

Two minimal single-page-application demos built for **COMP.7214 Client Server Web Development, Assignment 1** (Semester 2, 2026). Each app does the same thing — fetches a user directory from a public REST API ([JSONPlaceholder](https://jsonplaceholder.typicode.com/users)) and filters it reactively — so the two frameworks can be compared fairly. Each demo shows off its framework's *native* data-fetching style.

## The two demos

| Folder | Framework | Data-fetching style |
|---|---|---|
| [`/nextjs-demo`](./nextjs-demo) | Next.js 16 (App Router) + React 19 | Fetched **on the server** by a React Server Component, then made interactive by a Client Component |
| [`/vue-demo`](./vue-demo) | Vue 3.5 + Vite | Fetched **in the browser** in `onMounted`, filtered with a `computed` value (Composition API) |

## Screenshots

**Next.js**

![Next.js demo](./screenshots/nextjs-demo.png)

**Vue**

![Vue demo](./screenshots/vue-demo.png)

## Run them locally

Requires Node.js 18+.

```bash
# Next.js demo
cd nextjs-demo
npm install
npm run dev        # http://localhost:3000

# Vue demo
cd vue-demo
npm install
npm run dev        # http://localhost:5173
```

## What each demonstrates

- **Next.js** — `app/page.tsx` is an `async` Server Component that `await`s the API **on the server**; `app/UserExplorer.tsx` is a `"use client"` component that holds the search state and filters the list in the browser. This is the two-halves (server + client) Next.js rendering model.
- **Vue** — `src/App.vue` uses `<script setup>` with a reactive `ref` for the users, fetches them in `onMounted`, and derives the filtered list with a `computed` — the classic client-side SPA data flow.

## Acknowledgement

These demos were built with AI assistance (Claude) as part of the assignment; the accompanying report documents and references that use.
