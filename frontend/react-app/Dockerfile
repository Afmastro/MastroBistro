FROM node:18-alpine AS builder
WORKDIR /app

# copy package files and install deps
COPY frontend/react-app/package*.json ./
RUN npm ci --silent

# copy source and build
COPY frontend/react-app/ .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
