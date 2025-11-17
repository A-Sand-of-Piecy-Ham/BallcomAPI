#!/bin/bash
set -e

echo "Disabled as this only applies to linux systems. This script does not create the correct directories on windows."
exit 0

# Ensure storage directories exist
mkdir -p /mnt/storage/spool
mkdir -p /mnt/storage/media

# Set appropriate permissions (Docker usually runs as root)
chown -R root:docker /mnt/storage
chmod -R 770 /mnt/storage

# Create Docker volumes bound to those directories if they don’t exist
docker volume inspect spool_data >/dev/null 2>&1 || \
docker volume create \
  --driver local \
  --opt type=none \
  --opt device=/mnt/storage/spool \
  --opt o=bind spool_data

docker volume inspect media_data >/dev/null 2>&1 || \
docker volume create \
  --driver local \
  --opt type=none \
  --opt device=/mnt/storage/media \
  --opt o=bind media_data
