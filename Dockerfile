FROM node:20.18.0-alpine AS builder

WORKDIR /app

ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_TABLOID_API_URL

ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_TABLOID_API_URL=$NEXT_PUBLIC_TABLOID_API_URL

COPY package.json package-lock.json tsconfig.json next.config.ts ./

RUN npm ci --only=production --omit=dev

COPY src /app/src

RUN npm run build

FROM node:20.18.0-alpine

WORKDIR /app

COPY --from=builder /app/package.json /app/package-lock.json ./
COPY --from=builder /app/node_modules /app/node_modules
COPY --from=builder /app/.next /app/.next
COPY --from=builder /app/src /app/src

EXPOSE 3000
CMD ["npx", "next", "start"]
