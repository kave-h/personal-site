# syntax=docker/dockerfile:1.6

# 1) Install deps (handles npm/pnpm/yarn)
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json* pnpm-lock.yaml* yarn.lock* ./
RUN --mount=type=cache,target=/root/.npm \
    --mount=type=cache,target=/root/.yarn \
    --mount=type=cache,target=/root/.pnpm-store \
    if [ -f package-lock.json ]; then npm ci; \
    elif [ -f pnpm-lock.yaml ]; then corepack enable && pnpm install --frozen-lockfile; \
    elif [ -f yarn.lock ]; then corepack enable && yarn install --frozen-lockfile; \
    else npm install; fi

# 2) Build static site (uses Next.js export -> ./out)
FROM node:22-alpine AS builder
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# 3) Runtime: tiny static server (non-root)
FROM node:22-alpine AS runner
ENV NODE_ENV=production

# Work in node's home
WORKDIR /home/node/app

# Install static server
RUN npm i -g serve@14

# Copy build output, owned by 'node'
COPY --from=builder --chown=node:node /app/out ./out

# Drop privileges
USER node

EXPOSE 3000
CMD ["serve", "-s", "out", "-l", "tcp://0.0.0.0:3000"]
