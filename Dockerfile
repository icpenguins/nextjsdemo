FROM node:24-alpine

RUN mkdir -p /usr/src/app

WORKDIR /usr/src/app

COPY . .

RUN npm ci

RUN npm run build

EXPOSE 80

CMD ["npm", "start", "--", "-p", "80"]
