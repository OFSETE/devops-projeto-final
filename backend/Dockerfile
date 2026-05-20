FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY prisma ./prisma
RUN npx prisma generate

COPY . .

# Em produção ou ao iniciar o container, seria ideal rodar as migrations.
# No entrypoint do docker-compose vamos rodar o migrate.

EXPOSE 3000

CMD ["npm", "start"]
