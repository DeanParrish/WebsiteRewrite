# Stage 0: compile angular frontend
FROM node:14-alpine as build
WORKDIR /app
COPY . .
RUN yarn
RUN yarn run buildprod


# Stage 1: serve the app with Caddy
FROM caddy:2.10
COPY --from=build /app/dist/my-test-angular-app /srv
COPY Caddyfile /etc/caddy/Caddyfile
# Where /api/* is forwarded. Matches the API service in PortfolioSiteBackend's
# docker-compose.yml; override it with the API_UPSTREAM environment variable.
ENV API_UPSTREAM=api:3000
EXPOSE 80
