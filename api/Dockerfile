FROM node:24-alpine AS build
WORKDIR /work
COPY . .
RUN npm ci && npm run build

FROM node:24-alpine

WORKDIR /opt/app

COPY --from=build /work/dist ./dist
COPY --from=build /work/node_modules ./node_modules

COPY package.json ./

ENTRYPOINT ["npm", "start"]
