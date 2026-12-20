# memos.pub

Publish public GitHub Markdown at `https://<owner>.memos.pub/<repo>/` without signing up.

## Development cycle

1. Read this README and check the open PR for edits and comments.
2. Change one thing per branch. Keep each increment under 50 lines of code.
3. Codex reviews the diff, tests the change, pushes it and opens a GitHub PR.
   Include checks and a Vercel preview link when available.
4. Thien reviews or edits the branch. Codex pulls those edits and pushes revisions to the same PR. Thien merges.

## Development

Run `pnpm install --frozen-lockfile` and `pnpm dev`. Open `localhost:3000`.
Check with `pnpm lint`, `pnpm exec next typegen` and `pnpm exec tsc --noEmit`.

Set `MEMOS_GITHUB_TOKEN` for blog pages. On Vercel previews, try `/preview/thien-do/`.
Connect can register real domains. Use a test project for `MEMOS_VERCEL_PROJECT_ID` and `MEMOS_VERCEL_TOKEN`.

Write plainly. Keep routes thin and business logic in `src` modules.
Prefer `.at()`, object parameters for multiple arguments and `getEnvVar` for `MEMOS_` variables.
