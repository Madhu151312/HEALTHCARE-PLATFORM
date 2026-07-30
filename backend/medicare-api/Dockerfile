FROM node:20-alpine
WORKDIR /app
ENV DATA_DIR=/app/data
COPY package*.json ./
RUN npm ci --omit=dev
COPY src ./src
ENV NODE_ENV=production
EXPOSE 8080
CMD ["npm", "start"]
