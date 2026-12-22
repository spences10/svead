# Svead 🍺 - Svelte Head Component

[docs](../../README.md)

## Cloudflare Workers

From the repository root, run `pnpm run deploy:web --dry-run` to build
and validate the Worker and its assets without uploading them. For a
live deployment, run `pnpm --filter web exec cf auth login` and then
`pnpm run deploy:web`.

[Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/):
connect the `svead` Worker to `main` using the repository root. Build
with `pnpm run build` and deploy with
`pnpm --filter web exec cf deploy --prebuilt`. Set `PUBLIC_FATHOM_ID`
and `PUBLIC_FATHOM_URL` at build time to enable analytics.
