# Dependencies
FROM node:26-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json /app/
RUN npm ci

# Build
FROM node:26-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules /app/node_modules/
COPY . .

ARG NEXT_PUBLIC_YANDEX_METRIKA_ID
ARG NEXT_PUBLIC_APP_URL
ARG NEXT_PUBLIC_HOST

ENV NODE_ENV=production
ENV NEXT_PUBLIC_YANDEX_METRIKA_ID=$NEXT_PUBLIC_YANDEX_METRIKA_ID
ENV NEXT_PUBLIC_APP_URL=$NEXT_PUBLIC_APP_URL
ENV NEXT_PUBLIC_HOST=$NEXT_PUBLIC_HOST

RUN npm run build

# Runner
FROM node:26-alpine
WORKDIR /app
RUN adduser -D deploy

ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0
ENV PORT=3000

COPY --chown=deploy:deploy --from=build /app/.next/standalone /app/.next/standalone/
COPY --chown=deploy:deploy --from=build /app/.next/static /app/.next/standalone/.next/static/
COPY --chown=deploy:deploy --from=build /app/public  /app/.next/standalone/public/
USER deploy
EXPOSE 3000
ENTRYPOINT ["node", ".next/standalone/server.js"]