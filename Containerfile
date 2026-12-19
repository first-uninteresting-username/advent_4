FROM ghcr.io/pnpm/pnpm:12@sha256:3124aecab7198bf53e203bad0cb9bb21e07840bffaad6482737bc7ec28c4a448 AS builder

RUN pnpm runtime set node 26 -g

WORKDIR /build

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm run build

FROM ghcr.io/pnpm/pnpm:12@sha256:3124aecab7198bf53e203bad0cb9bb21e07840bffaad6482737bc7ec28c4a448 AS prod-deps
WORKDIR /build

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm fetch --prod

COPY . .
RUN pnpm install --offline --frozen-lockfile --prod

FROM node:26-slim@sha256:93330489917cc57bb5e8a42bed374e39b892d93bb7b8389b61e2a139f434016c

WORKDIR /app

COPY --from=prod-deps --chown=node:node /build/node_modules ./node_modules
COPY --from=builder --chown=node:node /build/dist .
COPY --chown=node:node package.json .

USER node
CMD ["node", "/app/index.js"]
