# Use the official lightweight NGINX image as base
FROM nginx:alpine

# Remove default config and copy in your own
RUN rm /etc/nginx/conf.d/default.conf /etc/nginx/nginx.conf
# RUN rm /etc/nginx/conf.d/default.conf /etc/nginx/nginx.conf
COPY default.conf /etc/nginx/conf.d/
COPY nginx.conf /etc/nginx/
COPY locations-enabled/ /etc/nginx/
# TODO: Replace with bind mount for dev?

# Optional: copy static files directly into the image
# (good for production deployments)
# COPY ../www/static /var/www/static

EXPOSE 80 433
CMD ["nginx", "-g", "daemon off;"]
