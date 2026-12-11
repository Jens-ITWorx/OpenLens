# Contributing

1. Create a branch from `main`.
2. Run `pnpm install`, then make your change.
3. Before opening a pull request, run:
   ```bash
   pnpm lint
   pnpm typecheck
   pnpm build
   ```
4. Open a pull request against `main` with a short description of what changed and why.

Keep the mock API (`src/services/mockApi.ts`) as the single entry point for data, so the UI
stays independent of where data comes from. Never commit `.env` files, credentials or real
personal data.
