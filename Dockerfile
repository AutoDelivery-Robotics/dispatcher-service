FROM node:20-alpine AS builder

# Install pnpm
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate

WORKDIR /usr/src/app

# Assuming a monorepo setup or similar, copy package files first for caching
COPY backend/dispatcher-service/package.json backend/dispatcher-service/pnpm-lock.yaml* backend/dispatcher-service/
COPY shared/ shared/

WORKDIR /usr/src/app/backend/dispatcher-service
RUN pnpm install

# Now copy the rest of the source code
WORKDIR /usr/src/app
COPY backend/dispatcher-service/ backend/dispatcher-service/

# Build the shared library (if needed) and service
WORKDIR /usr/src/app/backend/dispatcher-service
RUN pnpm run build

FROM node:20-alpine

RUN corepack enable && corepack prepare pnpm@9.15.0 --activate

WORKDIR /usr/src/app

COPY --from=builder /usr/src/app/shared /usr/src/app/shared
COPY --from=builder /usr/src/app/backend/dispatcher-service/package.json /usr/src/app/backend/dispatcher-service/
COPY --from=builder /usr/src/app/backend/dispatcher-service/node_modules /usr/src/app/backend/dispatcher-service/node_modules
COPY --from=builder /usr/src/app/backend/dispatcher-service/dist /usr/src/app/backend/dispatcher-service/dist

WORKDIR /usr/src/app/backend/dispatcher-service

CMD ["node", "dist/main.js"]
