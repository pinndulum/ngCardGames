# JM Card Games

JM Card Games is a browser app for playing solitaire and other tabletop games. Klondike, FreeCell, Spider, Mahjong, and Dice are playable. Free Play is still in the source, but its route and navigation link are commented out while that page only says "Under Construction".

Current app version: `1.4.0`

Live demo: https://pinndulum.github.io/ngCardGames/

## Tech Stack

- Angular 21
- Angular Material and CDK drag/drop
- Bootstrap 5 and Bootstrap Icons
- TypeScript 5.9
- RxJS 7
- ESLint flat config with angular-eslint
- Karma and Jasmine unit tests with Chrome Headless

## Getting Started

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm start
```

The app normally runs at `http://localhost:4200/`. If that port is busy, Angular will offer another port.

Build the production files:

```bash
npm run build
```

Output is written to `dist/ng-card-games/browser`.

## Useful Commands

```bash
npm run build
npm run lint
npm run lint:fix
npm run test
npm run test:ci
npm run watch
```

`test:ci` runs the suite once in Chrome Headless and is the best quick verification command before opening a PR.

## Project Layout

- `src/app/routing/routes.ts` - lazy route definitions. The Free Play route is commented out.
- `src/app/components/layouts/` - header, sidebar, footer, and shared layout state.
- `src/app/components/pages/home/` - landing/dashboard content.
- `src/app/components/pages/games/facecards/solitaire/` - Klondike, FreeCell, and Spider UI and game interactions.
- `src/app/components/pages/games/facecards/freeplay/` - unfinished Free Play page. It is not linked or routed.
- `src/app/models/` - card, deck, game, and history models.
- `src/app/services/` - app services such as alerts, loading state, and preferences.
- `src/assets/img/cards/` - card face/back image assets used by the games and Home page.
- `src/styles.scss` - global visual system and shared responsive styling.

## Development Notes

- The app uses standalone Angular components and lazy route loading.
- Angular 21 boots this app without Zone.js. `src/polyfills.ts` was removed because it had no runtime code, and the production build was emitting a 0-byte polyfills file.
- The sidebar is controlled by `SidebarStateService`. On mobile, navigation links and the backdrop close the sidebar.
- Solitaire games use Angular CDK drag/drop, tap-friendly quick movement, seeded deals, and responsive CSS variables for card sizing.
- External links should use `target="_blank"` with `rel="noopener"`.
- Generated serve logs such as `ng-serve.out.log` and `ng-serve.err.log` are ignored by git.

## QA Checklist

Before handing off a change, run:

```bash
npm run build
npm run lint
npm run test:ci
```

For UI changes, also check:

- Mobile width around `360px` and `390px`.
- Desktop width around `1440px`.
- Sidebar open/close behavior on narrow screens.
- Solitaire card fit, drag preview behavior, seeded deal URLs, and reduced-motion handling.
- Footer back-to-top visibility after scrolling.

## Deployment

The live demo is https://pinndulum.github.io/ngCardGames/.

The site is published from the `gh-pages` branch (folder `/`). That branch is updated by hand with:

```bash
npm run build:ghpages
npm run ghpages
```

`build:ghpages` runs `ng build --base-href /ngCardGames/`. `ghpages` pushes `dist/ng-card-games/browser` to the `gh-pages` branch with `angular-cli-ghpages`.

`.github/workflows/pages.yml` builds and deploys the same output with GitHub Actions. It runs on every push to `master`, and you can also run it from the Actions tab. The workflow:

1. Installs dependencies with `npm ci`.
2. Builds with `npm run build:ghpages`, so the base href is `/ngCardGames/`.
3. Copies `index.html` to `404.html` so a refresh on a game URL still loads the app.
4. Uploads that folder and deploys it with the GitHub Pages deploy action.

The workflow does not push to `gh-pages`, so merging it does not replace the files the live site is serving now.

### One-time Pages setting

Before the workflow can update the live demo, change the publishing source:

1. Open the repository Settings, then Pages.
2. Under Build and deployment, set Source to GitHub Actions.
3. Run the Deploy GitHub Pages workflow from the Actions tab, or push a commit to `master`.

Until that setting is changed, the existing `gh-pages` demo stays as it is. If a new deploy looks wrong, set Source back to Deploy from a branch, choose branch `gh-pages` and folder `/`, and the previous demo is served again.

Do not delete the `gh-pages` branch until you have confirmed the Actions deploy at https://pinndulum.github.io/ngCardGames/.

## Contributing

Keep changes scoped and prefer the existing Angular 21, standalone-component, strict-TypeScript patterns. When adjusting game behavior, add or update focused tests around the changed logic.
