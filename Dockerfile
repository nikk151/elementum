# Stage 1: Build the Vite React application
FROM node:18-alpine as builder

# Set the working directory inside the container
WORKDIR /app

# Copy dependency mappings
COPY package*.json ./

# Install dependencies based on package-lock.json (or package.json if lock lacks)
RUN npm install

# Copy all source files
COPY . .

# Build the production bundle
RUN npm run build

# Stage 2: Serve the built app with Nginx
FROM nginx:alpine

# Remove default nginx static assets
RUN rm -rf /usr/share/nginx/html/*

# Copy the custom Nginx configuration file
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy the react build output from the builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start Nginx server
CMD ["nginx", "-g", "daemon off;"]
