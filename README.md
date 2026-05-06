# Users Dashboard

A production-ready users dashboard built with **React 19**, **TypeScript**, and **Vite**. Fetches and displays user data from the [DummyJSON](https://dummyjson.com/users) public API with advanced filtering, sorting, and search capabilities.

---

## Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| React | 19.2.5 | UI library |
| TypeScript | 6.0.3 | Type-safe development |
| Vite | 8.0.10 | Build tool & dev server |
| CSS Modules | Native | Scoped styling |

---

## Prerequisites

- **Node.js** 18+ (Check with `node --version`)
- **npm** 9+ (Check with `npm --version`)

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open in browser
# → http://localhost:5173
```

### Build for production

```bash
npm run build      # Build optimized bundle + type check
npm run preview    # Preview production build locally
```

**Troubleshooting:**
- If port 5173 is in use, Vite will automatically use the next available port
- Clear node_modules and reinstall if you encounter module errors: `rm -r node_modules && npm install`

---

## Features

### Data Management
- **Full user list** — Fetches all 100+ users via `?limit=0` (bypasses default 30-user API limit)
- **Debounced search** — 500 ms debounce on DummyJSON `/search` endpoint; results update as you type
- **Clear button** — Instantly reset search without API call
- **Gender filter** — All / Male / Female toggle (client-side after search results)
- **Column sorting** — Sort by Name, Age, Gender, or Company; click again to flip asc/desc order

### User Interface
- **Pagination** — 15 users per page; resets automatically on search/filter/sort changes
- **Loading skeleton** — Shimmer skeleton rows while data loads (prevents layout shift)
- **User detail modal** — Click any row to see full details: contact info, address, company, bank data
- **Responsive design** — Adapts to mobile, tablet, and desktop screens
- **Accessible** — Keyboard navigation (modal closes on `Escape`); rows focusable and openable with `Enter`

### Error Handling
- **Error state** — Friendly error message with Retry button if API fails
- **Network resilience** — Graceful handling of failed requests

---

## Project Structure

```
src/
├── types/
│   └── user.ts                      # TypeScript interfaces: User, SortField, SortDirection
├── services/
│   └── usersApi.ts                  # API layer: getAllUsers(), searchUsers(), getUserById()
├── hooks/
│   └── useUsers.ts                  # Data-fetching hook with debounced search & local state
├── components/
│   ├── searchinput/
│   │   ├── SearchInput.tsx          # Controlled input with clear button
│   │   └── SearchInput.module.css   # Input styling
│   ├── userRow/
│   │   ├── UserRow.tsx              # Single table row; clickable to open modal
│   │   └── UserRow.module.css       # Row styling
│   ├── userTable/
│   │   ├── UserTable.tsx            # Main table with search, filter, sort, pagination
│   │   └── UserTable.module.css     # Table layout & toolbar styling
│   └── userModal/
│       ├── UserModal.tsx            # Full-screen user detail modal
│       └── UserModal.module.css     # Modal styling (closes on Escape or backdrop click)
├── styles/
│   └── global.css                   # CSS reset, app shell layout, base fonts
├── App.tsx                          # Root component: header + <UserTable />
├── main.tsx                         # Entry point: React root render
├── declarations.d.ts                # TypeScript module declarations
├── index.html                       # HTML template
└── vite.config.ts                   # Vite configuration (React plugin)

---

## Development

### File Organization
Each component lives in its own folder with co-located styles:
```
components/
├── searchinput/
│   ├── SearchInput.tsx              # Component logic
│   └── SearchInput.module.css       # Scoped styles (auto-prefixed with _module_hash)
├── userRow/
│   ├── UserRow.tsx
│   └── UserRow.module.css
...
```

### Running Tests
Tests are not configured yet, but you can add Jest + React Testing Library:
```bash
npm install --save-dev jest @testing-library/react
npm run test
```

### Linting & Formatting
To add ESLint and Prettier:
```bash
npm install --save-dev eslint prettier eslint-config-prettier
```

---

## Architecture Decisions

### Why Vite + React + TypeScript (not Next.js)?
The app is a **client-side dashboard** consuming a public API. No SSR, file-based routing, or server components needed. Vite provides faster dev server and simpler config for a pure SPA. Next.js would add unnecessary complexity.

### Why CSS Modules instead of Tailwind or styled-components?
- **Zero runtime cost** — CSS Modules compile to static classes
- **Co-location** — Styles live next to components
- **Scoped by default** — No className string juggling or collision risk
- **Lean bundle** — No additional JS runtime dependencies

Tailwind was considered but produces verbose className strings that hurt readability in code reviews. styled-components adds runtime overhead without benefit at this project scale.

### Why debounce search in the hook, not the component?
Debouncing is a **data-fetching concern**, not a UI concern. Keeping it in `useUsers` makes components simple (just call `search(value)`). The hook becomes independently testable, and debounce logic is reusable across components.

### Why fetch all users upfront (`?limit=0`)?
With ~100 records, a single 20 KB payload is negligible. Fetching everything once means **sorting, filtering, and pagination are instant** with zero round-trips. Server-side pagination only pays off at thousands of rows — overkill here.

### Why is `getUserById` in the API service but unused?
It's included for completeness. If the API returned partial objects in list responses (like id/name only), `getUserById` would be called when opening the modal. It's ready for real-world APIs that work that way.

### Why no global state (Redux, Zustand, Context)?
All state lives in `UserTable` + `useUsers`. Prop drilling is minimal (one level). A state manager would be premature optimization — Context or Zustand makes sense once **two or more unrelated subtrees** share state.

---

## Issues Fixed in This Implementation

| Issue | Impact | Solution |
|---|---|---|
| Double loading/error check in `UserTable` | Unreachable code paths causing confusing logic flow | Removed early return, unified loading state handling |
| Table header/column mismatch | Headers said `ID \| Name \| Email` but rows showed `ID \| Name \| Email \| Age \| Gender` | Aligned headers and row columns; added missing Age & Gender columns |
| Empty `UserModal` implementation | Modal file existed but did nothing | Implemented full user detail view with all fields from API |
| No row click handler | Users couldn't interact with rows | Added onClick to open modal; wired row focus/Enter key support |
| No debounce on search | Every keystroke triggered an API request (wasteful) | Implemented 400 ms debounce in `useUsers` hook |
| No clear button | After searching, no way to reset to full list | Added clear button; resets instantly without API call |
| `getAllUsers` only fetched 30 | Never overrode API limit; users saw 30/100+ users | Added `?limit=0` query param to fetch complete dataset |
| No global styles | App had no base font, reset, or layout | Created `global.css` with CSS reset and app shell layout |

---

## API Reference

This project uses the **[DummyJSON](https://dummyjson.com)** public API for user data. Key endpoints:

| Endpoint | Purpose |
|---|---|
| `GET /users?limit=0` | Fetch all users (~100 total) with full details |
| `GET /users/search?q=query&limit=0` | Search users by name, email, etc. |
| `GET /users/:id` | Get single user by ID |

**Note:** DummyJSON has no authentication or rate limiting. For production, integrate your own backend API.

---

## Resources & Links

- [React 19 Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)
- [CSS Modules Specification](https://github.com/css-modules/css-modules)
- [DummyJSON API](https://dummyjson.com/)

---

## License

MIT
