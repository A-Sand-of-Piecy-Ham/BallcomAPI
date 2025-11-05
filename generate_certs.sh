#!/bin/bash
mkdir -p certbot/conf certbot/www

# REPLACE EMAIL AND DOMAIN WITH YOUR OWN!
docker compose -f docker-compose.dev.yml run --rm \
  --entrypoint "" \
  -v ./certbot/conf:/etc/letsencrypt \
  -v ./certbot/www:/var/www/certbot \
  certbot \
  sh -c "certbot certonly --manual --preferred-challenges dns \
  -d ballcom.dev -d www.ballcom.dev -d api.ballcom.dev \
  --email maxwamger@gmail.com --agree-tos --no-eff-email"
# Old sh for integrating automatic renewal (manual certs cannot be auto-renewed, but is difficult to init on dev machine)
  # sh -c "certbot certonly --webroot -w /var/www/certbot \
  # -d ballcom.dev -d www.ballcom.dev -d api.ballcom.dev \
  # --email maxwamger@gmail.com --agree-tos --no-eff-email"