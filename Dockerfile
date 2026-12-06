FROM node:10
WORKDIR /app
COPY package.json .
RUN npm install
COPY . .
USER root
EXPOSE 3000
CMD ["node", "src/app.js"]
