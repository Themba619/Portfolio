# Themba Biyela Portfolio

A single-page portfolio built with React, TypeScript, Vite, Tailwind CSS and custom
CSS. `src/main.tsx` mounts the app, `src/App.tsx` provides hash-based routing, and
the portfolio sections are composed in `src/pages/Index.tsx`.

## Development

Install the exact dependencies from the npm lockfile and start the local server:

```sh
npm ci
npm run dev
```

Useful checks:

```sh
npm run lint
npx tsc --noEmit -p tsconfig.app.json
npx tsc --noEmit -p tsconfig.node.json
npm run build
```

## Contact form configuration

The EmailJS contact form requires these Vite environment variable names:

- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`

Set them in the ignored `.env.local` file for a local production build. Vite embeds
`VITE_` variables in the client bundle, so use only EmailJS public identifiers and
the public key; never put a private key in this project. GitHub Pages serves static
files and therefore needs these variables available when the production bundle is
built.

## GitHub Pages

The Vite production base is `/Portfolio/`, and `HashRouter` keeps client-side routes
working under the project site. `npm run deploy` builds `dist` and publishes it
through the existing `gh-pages` script.
