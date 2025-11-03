# --- Tahap Build ---
FROM node:18-alpine AS build

# Set working directory
WORKDIR /app

# Copy package.json dan package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy seluruh source code ke dalam container
COPY . .

# Build project Vite (hasilnya akan ada di folder dist)
RUN npm run build

# --- Tahap Production ---
FROM nginx:stable-alpine

# Hapus konfigurasi default nginx
RUN rm -rf /usr/share/nginx/html/*

# Copy hasil build dari tahap sebelumnya
COPY --from=build /app/dist /usr/share/nginx/html

# Expose port 80 untuk akses HTTP
CMD ["nginx", "-g", "daemon off;"]
EXPOSE 80

