Monterra Monorepo

This workspace combines three separate Vite + React projects into a single monorepo with npm workspaces:

- monterra_Admin (admin app)
- monterra-buyer/monterra-buyer-connect-main (buyer app)
- monterra-seller-dashboard (seller app)

Quick start

1. From the repository root, install dependencies (npm will install workspace packages):

```bash
npm install
```

2. Run a dev server for a specific app:

```bash
npm run dev:admin    # runs admin app
npm run dev:buyer    # runs buyer app
npm run dev:seller   # runs seller app
```

Notes

- These projects were originally configured using Vite and TypeScript. They each have their own local devDependencies and scripts.
- The monorepo uses npm workspaces. You can also use pnpm or yarn; adjust commands accordingly.
- If you prefer a single-tool install, consider using pnpm with a pnpm-workspace.yaml and shared lockfile.

If you'd like, I can:

- Convert to pnpm workspaces and produce a workspace lockfile
- Hoist shared dependencies to the root package.json to reduce duplication
- Add a top-level CI workflow that builds each package

