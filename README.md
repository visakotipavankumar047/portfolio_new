# Vice portfolio

React + Vite portfolio deployed as static assets on Cloudflare Workers.

## Local development

```sh
npm ci
npm run dev
```

## Cloudflare Workers Builds

Use these settings in the existing `portfolio` Worker under **Settings → Build**:

| Setting | Value |
| --- | --- |
| Root directory | Repository root |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Non-production branch deploy command, if enabled | `npx wrangler versions upload` |

Replace any old `opennextjs-cloudflare` build or deploy commands, including chained commands. Save the updated settings and retry the build after pushing these files. Cloudflare stores these CI commands outside this repository; changing `wrangler.jsonc` does not replace them.

Wrangler uploads `dist/`. Its `single-page-application` fallback serves `index.html` for direct visits to React Router pages such as `/about`. This application does not need Next.js, an OpenNext configuration, a server Worker entry point, or database bindings.

## Deploy from the terminal

```sh
npx wrangler login
npm run deploy
```

To validate a deployment without publishing:

```sh
npm run build
npx wrangler deploy --dry-run
```

Keep credentials in Cloudflare's secret settings rather than committed configuration files.
