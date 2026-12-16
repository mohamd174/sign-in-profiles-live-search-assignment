# App Shell and Communities Directory

This is a frontend implementation patch for the `full-stack-software-engineering` project.

## Included structure

```text
apps/web/src/
├── App.tsx
├── index.css
├── core/
│   ├── components/CommunityCard.tsx
│   ├── layout/AppShell.tsx
│   ├── modules.tsx
│   ├── pages/
│   │   ├── CommunitiesPage.tsx
│   │   ├── CommunityPage.tsx
│   │   └── NotFoundPage.tsx
│   └── types.ts
└── modules/                 # intentionally empty for now
```

## Install / integrate

1. Copy the `apps/web/src` folder from this ZIP into your repository's `apps/web/src` folder.
2. Keep your existing Vite entry point (`src/main.tsx`) and ensure it imports `App` from `./App` and `./index.css` is imported by `App.tsx` as provided.
3. Install React Router if it is not already present:

   ```bash
   cd apps/web
   npm install react-router-dom
   ```

4. The pages call the backend through the Vite `/api` proxy:
   - `GET /api/communities?search=<term>`
   - `GET /api/communities/:id`

   Your `vite.config.ts` should proxy `/api` to `http://localhost:3000` (as used in the previous project work). No secrets belong in the frontend `.env`.

5. Start the backend and frontend using your repository's existing scripts.

## API response expected

The list endpoint should return a JSON array. Each community should have:

```ts
{
  id: string;
  name: string;
  description: string;
  type: string;
  createdAt: string;
}
```

The detail endpoint should return one community object with the same fields, or HTTP 404 when it does not exist.

## Feature flags

Add future modules to `platformModules` in `core/modules.tsx`. Only modules with `enabled: true` are shown in the AppShell navigation. The `modules/` directory is intentionally empty for this assignment.
