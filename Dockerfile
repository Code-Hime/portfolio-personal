# syntax=docker/dockerfile:1
FROM node:18-alpine3.17 as build
WORKDIR /app
COPY package.json package-lock.json ./
# --ignore-scripts skips the "nuxt prepare" postinstall: at this point only
# package.json exists, so it would write a .nuxt/ with no app/ or config,
# and that stale .nuxt/ makes the build's type check fail.
RUN npm ci --ignore-scripts
COPY . .
RUN npm run build

FROM ubuntu
RUN apt-get update
RUN apt-get install nginx -y
COPY --from=build /app/dist /var/www/html/
EXPOSE 8088
CMD ["nginx","-g","daemon off;"]