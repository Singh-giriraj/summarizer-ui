# Stage 1: Build the React app
FROM node:20-alpine AS build-stage
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Serve with Nginx
FROM nginx:alpine
# Copy the build output from the build-stage to Nginx's default directory
COPY --from=build-stage /app/dist /usr/share/nginx/html

# Copy env.sh and make it executable
COPY env.sh /usr/share/nginx/html/env.sh
RUN chmod +x /usr/share/nginx/html/env.sh

EXPOSE 80

# Use env.sh as entrypoint to inject env vars at runtime
ENTRYPOINT ["/usr/share/nginx/html/env.sh"]
CMD ["nginx", "-g", "daemon off;"]