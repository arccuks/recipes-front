FROM node:22-alpine AS build
#WORKDIR /

COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application files
COPY . .

# Copy .env.example and rename to .env
COPY .env.example .env

# Build the application
RUN npm run build

# Stage 2: Serve the React application using Nginx
FROM nginx:stable-alpine AS production

# Copy the build output to the Nginx html directory
COPY --from=build /dist /usr/share/nginx/html

# Copy the custom Nginx configuration file
COPY config/nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80
EXPOSE 80

# Start Nginx server
CMD ["nginx", "-g", "daemon off;"]
