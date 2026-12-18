# Use the lightweight Alpine variant
FROM nginx:alpine

# Remove default NGINX static assets
RUN rm -rf /usr/share/nginx/html/*

# Copy your static files into the container
COPY ./html /usr/share/nginx/html

# Expose port 80
EXPOSE 80
