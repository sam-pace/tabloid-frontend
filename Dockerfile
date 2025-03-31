FROM node:20.18.0-alpine AS base
WORKDIR /app


COPY package.json package-lock.json ./
RUN npm install


COPY . ./

RUN npm run build

FROM node:20.18.0-alpine AS release
WORKDIR /app

ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_TABLOID_API_URL

COPY --from=base /app/node_modules ./node_modules
COPY --from=base /app/package.json ./package.json
COPY --from=base /app/.next ./.next

EXPOSE 3000

CMD ["npm", "start"]
