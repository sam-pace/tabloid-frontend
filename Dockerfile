FROM node:20.18.0-alpine AS base
WORKDIR /app

COPY package.json package-lock.json ./

RUN npm install

COPY . .

FROM node:20.18.0-alpine as release
WORKDIR /app

RUN npm run build

COPY --from=base /app/node_modules ./node_modules
COPY --from=base /app/package.json ./package.json
COPY --from=base /app/.next ./.next
COPY --from=base /app/src ./src
COPY --from=base /app .


EXPOSE 3000

CMD ["npm", "start"]
