# Stage 0: compile angular frontend
FROM node:14-alpine as build
WORKDIR /app
COPY . .
RUN yarn
RUN yarn run buildprod


# Stage 1: serve app with nginx server
FROM nginx:latest
COPY --from=build /app/dist/my-test-angular-app  /usr/share/nginx/html
# nginx renders /etc/nginx/templates/*.template into conf.d at startup,
# substituting environment variables such as BACKEND_URL.
COPY nginxTrue.conf /etc/nginx/templates/default.conf.template
# Where nginx forwards /api/ requests. The default matches the server's
# docker-compose.yml; override it for local testing.
ENV BACKEND_URL=http://backend-app:3000
EXPOSE 80 443 3000 27017