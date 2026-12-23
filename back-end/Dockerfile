# syntax=docker/dockerfile:1

FROM node:24-slim AS base
WORKDIR /app
# openssl est requis par le moteur de migration de Prisma
RUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/* \
  && npm install -g pnpm@12.30.1
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Compile l'application (sert aussi à lancer les migrations)
FROM base AS build
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm exec prisma generate && pnpm run build

# Dépendances de production uniquement
FROM base AS prod-deps
RUN pnpm install --frozen-lockfile --prod

FROM node:24-slim AS production
WORKDIR /app
ENV NODE_ENV=production
COPY --from=prod-deps /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY package.json ./
USER node
EXPOSE 3001
CMD ["node", "dist/main.js"]
