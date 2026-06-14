FROM node:22-alpine AS base
WORKDIR /app
COPY package.json tsconfig.json README.md ./
COPY src ./src
COPY test ./test
RUN npm install
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=base /app/package.json /app/package-lock.json* ./
RUN npm install --omit=dev
COPY --from=base /app/dist ./dist
EXPOSE 3000
CMD ["node", "dist/server.js"]
