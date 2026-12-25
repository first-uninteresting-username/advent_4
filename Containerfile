FROM ghcr.io/pnpm/pnpm:12@sha256:e995993dd0438c025b50b4aa23206755956c391793a3ee3ad84afe34e843a881 AS builder

RUN pnpm runtime set node 26 -g

WORKDIR /build

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm run build

FROM ghcr.io/pnpm/pnpm:12@sha256:e995993dd0438c025b50b4aa23206755956c391793a3ee3ad84afe34e843a881 AS prod-deps
WORKDIR /build

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm fetch --prod

COPY . .
RUN pnpm install --offline --frozen-lockfile --prod

FROM node:26-slim@sha256:733cc443cf6497f7bbaa3e522c0367f36a806b53713eae68cbc28bfbc5e8849b

WORKDIR /app

COPY --from=prod-deps --chown=node:node /build/node_modules ./node_modules
COPY --from=builder --chown=node:node /build/dist .
COPY --chown=node:node package.json .

USER node
CMD ["node", "/app/index.js"]
