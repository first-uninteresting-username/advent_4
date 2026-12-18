FROM ghcr.io/pnpm/pnpm:12-alpine AS builder

RUN pnpm runtime set node 26 -g

WORKDIR /build

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm run build

FROM ghcr.io/pnpm/pnpm:12-alpine AS prod-deps
WORKDIR /build

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm fetch --prod

COPY . .
RUN pnpm install --offline --frozen-lockfile --prod

FROM node:26-alpine

WORKDIR /app

COPY --from=prod-deps --chown=node:node /build/node_modules ./node_modules
COPY --from=builder --chown=node:node /build/dist .
COPY --chown=node:node package.json .

USER node
CMD ["node", "/app/index.js"]
