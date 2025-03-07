FROM node:20.18.0-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm install --legacy-peer-deps

COPY . .

RUN npm run build

CMD ["npm", "start"]

# IMPORTANT:
# docker file is very large, usa multi-stage para reduzir o tamanho da imagem
