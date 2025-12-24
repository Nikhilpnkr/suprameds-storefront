FROM node:20-alpine

WORKDIR /app/storefront

COPY package.json yarn.lock ./
RUN corepack enable
RUN yarn install

COPY . .

EXPOSE 8000

# ADDED: "-H 0.0.0.0" to bind to all network interfaces
CMD ["yarn", "dev", "-H", "0.0.0.0", "-p", "8000"]