# MyTestAngularApp

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 6.1.2.

## Testing locally against the backend container

Use this to try a change on your machine before pulling it onto the server.
The frontend calls the backend through relative `/api/...` URLs. The image
serves the built app with [Caddy](https://caddyserver.com) (see `Caddyfile`)
and forwards `/api/*` to the PortfolioSiteBackend API container, so there are
no CORS issues and no code changes between local and server.

### Prerequisites

1. `src/auth_config.json` exists. It is gitignored and the build fails
   without it. Copy `src/auth_config.example.json` to `src/auth_config.json`
   and fill in `firebase` with your Firebase project's web app config
   (Firebase console > Project settings > General > Your apps > SDK setup and
   configuration > Config). `domain` and `clientId` are leftovers from Auth0
   and can stay empty. CI creates the same file from the `AUTHCONFIG` secret.
2. The PortfolioSiteBackend stack is running: `docker compose up -d` in that
   repo, with `DOMAIN=localhost` in its `.env` for local use.

### Option A: production-like build in Docker (recommended before deploying)

```bash
docker compose up --build    # or: yarn local
```

Open http://localhost:5080. This builds the same image as CI (Angular
production build served by Caddy). The container joins the backend's Docker
network (`portfolio_default`) and sends `/api/*` to `api:3000`.
Stop it with `docker compose down` (or `yarn local:down`).

If it fails with `network portfolio_default declared as external, but could
not be found`, the backend stack isn't running yet (or it uses a different
network name: find it with `docker network ls` and set `BACKEND_NETWORK`).

### Option B: live-reload dev server

```bash
yarn startdev
```

Open http://localhost:4200. `ng serve` proxies `/api` to the backend's Caddy
at `https://localhost` (see `proxy.config.js`).

### Settings

Put these in a `.env` file next to `docker-compose.yml`, or export them:

| Variable          | Default             | Used by                                   |
| ----------------- | ------------------- | ----------------------------------------- |
| `API_UPSTREAM`    | `api:3000`          | the image's Caddy: where `/api/*` goes    |
| `BACKEND_NETWORK` | `portfolio_default` | `docker-compose.yml`                |
| `FRONTEND_PORT`   | `5080`              | `docker-compose.yml`                |
| `BACKEND_URL`     | `https://localhost` | `yarn startdev` (`proxy.config.js`)       |

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The app will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory. Use the `--prod` flag for a production build.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via [Protractor](http://www.protractortest.org/).

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI README](https://github.com/angular/angular-cli/blob/master/README.md).
