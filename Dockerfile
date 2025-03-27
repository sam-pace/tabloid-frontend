FROM node:20.18.0-alpine AS builder

WORKDIR /app

ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_TABLOID_API_URL

# Exportando variáveis de ambiente
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_TABLOID_API_URL=$NEXT_PUBLIC_TABLOID_API_URL

# Copiar arquivos essenciais para o contêiner
COPY package.json package-lock.json tsconfig.json next.config.ts ./

# Instalar dependências de produção
RUN npm ci --only=production --omit=dev

# Copiar a pasta src para dentro do contêiner
COPY src /app/src

# Rodar o build do Next.js
RUN npm run build

FROM node:20.18.0-alpine

WORKDIR /app

# Copiar arquivos do estágio de build
COPY --from=builder /app/package.json /app/package-lock.json ./
COPY --from=builder /app/node_modules /app/node_modules
COPY --from=builder /app/.next /app/.next

# Copiar a pasta src para o contêiner final
COPY --from=builder /app/src /app/src

EXPOSE 3000
CMD ["npx", "next", "start"]
