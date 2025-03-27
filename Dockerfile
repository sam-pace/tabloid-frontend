FROM node:20.18.0-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./
COPY tsconfig.json ./tsconfig.json

RUN npm ci --only=production --omit=dev

COPY . .
RUN npm run build

FROM node:20.18.0-alpine

WORKDIR /app

COPY --from=builder /app/package.json /app/package-lock.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next

EXPOSE 3000
CMD ["npx", "next", "start"]
