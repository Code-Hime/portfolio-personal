# syntax=docker/dockerfile:1
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
# --ignore-scripts skips the "nuxt prepare" postinstall: at this point only
# package.json exists, so it would write a .nuxt/ with no app/ or config,
# and that stale .nuxt/ makes the build's type check fail.
RUN npm ci --ignore-scripts
COPY . .
RUN npm run build

FROM node:24-alpine
WORKDIR /app
COPY --from=build /app/.output ./.output
ENV HOST=0.0.0.0 \
    PORT=3000 \
    NODE_ENV=production
EXPOSE 3000
CMD ["node", ".output/server/index.mjs"]
