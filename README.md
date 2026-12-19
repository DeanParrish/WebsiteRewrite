# MyTestAngularApp

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 6.1.2.

## Testing locally against the backend container

Use this to try a change on your machine before pulling it onto the server.
The frontend calls the backend through relative `/api/...` URLs, and nginx (or
the Angular dev server) forwards them to the backend, so there are no CORS
issues and no code changes between local and server.

### Prerequisites

1. `src/auth_config.json` exists (it is gitignored; copy it from the server or
   from the `AUTHCONFIG` secret). The build fails without it.
2. The backend is running in Docker. From the PortfolioSiteBackend repo:
   `docker compose up -d`. Its compose file publishes the API on
   `http://localhost:2001`. Check with `curl http://localhost:2001/api/recipes`.

### Option A: production-like build in Docker (recommended before deploying)

```bash
docker compose -f docker-compose.local.yml up --build    # or: yarn local
```

Open http://localhost:5080. This builds the same image as CI (Angular
production build served by nginx) and points nginx's `/api/` at
`http://host.docker.internal:2001`, which is the backend's published port.
Stop it with `docker compose -f docker-compose.local.yml down` (or `yarn local:down`).

To talk to the backend container directly over its Docker network instead of
the host port, add the network override:

```bash
docker compose -f docker-compose.local.yml -f docker-compose.local.network.yml up --build
```

It joins `portfoliositebackend_default` and uses `http://backend-app:3000`.
If your backend network has another name (see `docker network ls`), set
`BACKEND_NETWORK`.

### Option B: live-reload dev server

```bash
yarn startdev
```

Open http://localhost:4200. `ng serve` proxies `/api` to
`http://localhost:2001` (see `proxy.config.js`).

### Settings

Put these in a `.env` file next to the compose files, or export them:

| Variable          | Default                              | Used by                  |
| ----------------- | ------------------------------------ | ------------------------ |
| `BACKEND_URL`     | `http://host.docker.internal:2001` (Docker), `http://localhost:2001` (`startdev`) | where `/api` is forwarded |
| `FRONTEND_PORT`   | `5080`                               | `docker-compose.local.yml` |
| `BACKEND_NETWORK` | `portfoliositebackend_default`       | `docker-compose.local.network.yml` |

On the server nothing changes: the image defaults `BACKEND_URL` to
`http://backend-app:3000`, the same target as before.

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
