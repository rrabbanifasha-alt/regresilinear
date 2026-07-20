# Bun + Next.js standalone + Payload CMS

FROM oven/bun:1.3-alpine AS base
WORKDIR /app

FROM base AS deps
RUN apk add --no-cache libc6-compat
COPY package.json bun.lock* package-lock.json* ./
RUN bun install --frozen-lockfile || bun install

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
# Build-time placeholders (runtime overrides via compose)
ENV PAYLOAD_SECRET=build-time-secret-replace-me
ENV USE_SQLITE=false
ENV DATABASE_URL=postgres://rafhan:rafhan@postgres:5432/rafhan_journeys
ENV NEXT_PUBLIC_SERVER_URL=http://localhost:3000
RUN bun run build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

RUN addgroup -S bunuser && adduser -S bunapp -G bunuser
RUN mkdir -p /app/media /app/public && chown -R bunapp:bunuser /app

COPY --from=builder --chown=bunapp:bunuser /app/public ./public
COPY --from=builder --chown=bunapp:bunuser /app/.next/standalone ./
COPY --from=builder --chown=bunapp:bunuser /app/.next/static ./.next/static

USER bunapp
EXPOSE 3000

CMD ["bun", "--bun", "server.js"]
