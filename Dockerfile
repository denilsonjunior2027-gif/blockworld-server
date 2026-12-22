FROM node:24-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci --ignore-scripts
COPY . .
RUN npm run build
ENV BW_HOST=0.0.0.0 PORT=4317 BLOCKWORLD_DATA=/data
VOLUME /data
EXPOSE 4317
CMD ["node","server/index.js"]