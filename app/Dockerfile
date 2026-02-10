FROM node:24-alpine AS build
ARG env
WORKDIR /work
COPY . .
RUN npm ci && npm run build --prod

FROM nginx
RUN rm -rf /usr/share/nginx/html/*
COPY --from=build /work/dist/app/browser /usr/share/nginx/html

COPY ./nginx.conf /etc/nginx/conf.d/default.conf
ENV TZ=Europe/Amsterdam
RUN ln -snf /usr/share/zoneinfo/$TZ /etc/localtime && \
      echo $TZ > /etc/timezone

CMD ["nginx", "-g", "daemon off;"]
