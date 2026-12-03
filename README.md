# AZURA Estates

## Overview

AZURA Estates is a multilingual architecture and hospitality showcase by Tagiyev Dev. The collection pairs twelve fictional residences with six destination studies and six original journal articles. All content is available in Azerbaijani, Russian and English.

## Portfolio purpose

The site demonstrates editorial art direction, responsive interaction design and accessible frontend engineering. Villa names, rates, availability and architectural imagery are illustrative. The calendar simulates a stay and the inquiry form demonstrates client-side validation.

## Key features

- A localized catalog with search, combined filters, sorting and shareable query parameters.
- Villa details, four curated collections, destination guides, editorial content and a keyboard-operable gallery.
- Persistent favorites and a comparison table for up to three villas.
- A simulated calendar with unavailable dates, guest capacity and illustrative rates in AZN.
- A shared footer that credits [Tagiyev Dev](https://tagiyevdev.site/).

## Technology stack

Next.js App Router, React, strict TypeScript and CSS. Next.js exports static HTML for all localized routes. Unit tests use Node’s test runner. Playwright and axe-core cover browser behavior and automated accessibility.

## Screenshots

| English homepage | Azerbaijani mobile homepage |
| --- | --- |
| ![English homepage on desktop](docs/screenshots/home-desktop.jpg) | <img src="docs/screenshots/home-az-mobile.jpg" width="260" alt="Azerbaijani homepage on mobile"> |

See the [Russian language menu](docs/screenshots/language-ru-mobile.jpg) and [villa detail page](docs/screenshots/villa-desktop.jpg).

## Project structure

```text
src/app/          Localized routes, page metadata, sitemap, robots and shared styles
src/components/   Layout, catalog, navigation, forms, calendar and gallery
src/lib/          Typed content, translations and domain logic
public/           Local photography, branding and language flags
tests/unit/       Catalog, pricing, locale, date and persistence rules
tests/e2e/        Desktop, mobile, accessibility and responsive browser tests
docs/             Photography provenance and verified screenshots
scripts/          Next.js entry point and production export preview
```

## Installation

Install Node.js 24 and pnpm 11.25, then install the locked dependencies.

```sh
pnpm install --frozen-lockfile
```

## Local development

```sh
pnpm dev
```

Open `http://localhost:3000`. The entry route uses the remembered language or defaults to Azerbaijani. After building, `pnpm preview` serves the static export at `http://127.0.0.1:4173`.

## Environment variables

The application requires no environment variables or credentials. The preview server accepts `PORT`. Set `AZURA_CHROME` to an installed Chrome executable if you prefer it to Playwright’s bundled Chromium.

## Available scripts

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Run the Next.js development server |
| `pnpm build` | Generate the production export in `out/` |
| `pnpm preview` | Serve the export locally |
| `pnpm typecheck` | Check strict TypeScript |
| `pnpm lint` | Run ESLint |
| `pnpm test` | Run the unit tests |
| `pnpm test:e2e` | Run the Playwright suites against the static export |

## Internationalization

Routes begin with `/az/`, `/ru/` or `/en/`. The language menu retains the route, property slug and query parameters. The selected locale becomes the preference at the entry route. Each localized page has its own HTML language, canonical URL, alternate-language links and metadata.

## Property data architecture

The villa inventory lives in `src/lib/inventory.ts`. Stable slugs connect the inventory to collections, destinations, availability, local lists and inquiry context. Destination and journal content live in `src/lib/editorial.ts`. Display formatting and catalog rules live in `src/lib/i18n.ts` and `src/lib/model.ts`.

## Favorites and comparison

Favorites and comparison use local storage. A saved list stays within the current browser and can be cleared through the UI or the browser’s site data settings. Comparison accepts up to three distinct villas.

## Availability simulation

Unavailable nights are generated deterministically per villa. The simulator validates consecutive dates in the Asia/Baku time zone and limits the preview to 30 nights. The total is the number of nights multiplied by the illustrative rate.

## Visual assets and licensing

[The photography manifest](docs/asset-manifest.md) identifies each generated image, its use and its provenance. The photos depict the fictional concepts. The SVG brand assets and raster exports live under `public/branding/`.

## Accessibility

The interface uses semantic landmarks, explicit form labels, visible focus, keyboard navigation and reduced-motion support. The lightbox uses a native modal dialog and restores focus when closed. Screen reader and visual checks can be repeated alongside the automated scans.

## Performance

The site uses local WebP assets, a dedicated mobile hero crop, eager loading for the main image and lazy loading farther down the page. System fonts avoid font downloads. Local browser tests cover the exported site across the specified viewport widths.

## Testing

```sh
pnpm exec playwright install chromium
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm test:e2e
```

## GitHub workflow

The [project repository](https://github.com/magsud-taghiyev/azura-estates) uses `main`. Review changes together with the lockfile. Build output, temporary QA files and local configuration are ignored.

## Netlify deployment

`netlify.toml` defines a static build using `pnpm build` and publishes `out`. The exported `_redirects` and `_headers` files configure localized 404 responses and basic security headers. For a manual deployment, build locally and upload the contents of `out/` as the site root.

## Custom domain

The target production hostname is `rent-demo2.tagiyevdev.site`. Canonical URLs, sitemap entries and social metadata use this hostname. The Netlify domain configuration must match the authorized DNS configuration for the hostname and have an active TLS certificate.

## Limitations

The project is an illustrative portfolio with generated architecture and destination imagery. The inquiry form checks input locally and clears it after validation. The site does not operate a real booking, payment or contact-delivery service.

## Credits and attribution

Concept implementation and developer attribution by [Tagiyev Dev](https://tagiyevdev.site/). Architectural and destination concept imagery was generated with OpenAI ImageGen for this project.

