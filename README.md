# UserHub — Next.js Interview Prep

22 exercises. 1 day. Everything you need for a junior Next.js + React technical interview.

## Quick Start

```bash
npm install
npm run setup   # creates SQLite DB + seeds 30 users
npm run dev     # http://localhost:3000
```

Then open **`docs/guide.html`** in your browser for the exercise guide.

## Stack

Next.js 15 · React 19 · Tailwind CSS · TypeScript · SQLite (better-sqlite3) · Zod

## Exercises

### Next.js (1–12)

| #  | Exercise             | Time   | Key Concepts                            |
|----|----------------------|--------|-----------------------------------------|
| 1  | Users List           | 30 min | Server Components, async data fetching  |
| 2  | Pagination & Search  | 45 min | Client Components, URL state, hooks     |
| 3  | User Detail          | 30 min | Dynamic routes, loading.tsx, notFound() |
| 4  | Create User Form     | 45 min | Server Actions, useActionState, Zod     |
| 5  | Edit & Delete        | 40 min | useTransition, revalidatePath           |
| 6  | Dashboard            | 30 min | Tailwind responsive grid                |
| 7  | API Routes           | 30 min | Route Handlers, NextResponse            |
| 8  | Error Handling       | 25 min | error.tsx, Error Boundaries, reset()    |
| 9  | Nested Layout        | 25 min | layout.tsx per segment, children prop   |
| 10 | Middleware & Auth     | 35 min | middleware.ts, cookies, redirects       |
| 11 | Suspense & Streaming | 30 min | React.Suspense, parallel loading        |
| 12 | Dynamic Metadata     | 20 min | generateMetadata, SEO, title templates  |

### React Essentials (13–22)

| #  | Exercise             | Time   | Key Concepts                            |
|----|----------------------|--------|-----------------------------------------|
| 13 | useContext           | 35 min | createContext, Provider, dark mode       |
| 14 | useRef               | 25 min | DOM access, auto-focus, ref vs state    |
| 15 | useEffect            | 30 min | Side effects, cleanup, keyboard events  |
| 16 | useCallback/useMemo  | 30 min | Performance, React.memo, memoization    |
| 17 | Component Patterns   | 30 min | Composition, children, lifting state    |
| 18 | useState Deep Dive   | 30 min | Immutable updates, arrays, spread       |
| 19 | Conditional Render   | 25 min | Ternary, &&, early return, empty states |
| 20 | Lists & Keys         | 30 min | Key prop, sorting, why not index        |
| 21 | Controlled Forms     | 30 min | value+onChange, live validation          |
| 22 | Custom Hooks         | 30 min | useLocalStorage, useToggle, reuse       |
