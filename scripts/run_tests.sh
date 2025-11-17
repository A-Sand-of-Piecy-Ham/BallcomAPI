#!/bin/bash
set -e

echo "🚀 Building containers..."
docker compose -f docker-compose.dev.yml up -d --build

echo "🧪 Running integration tests..."
# python -m pytest -v --maxfail=1 --disable-warnings -q
docker compose exec python -m pytest -v --maxfail=1 --disable-warnings -q

echo "🧹 Cleaning up..."
docker compose -f docker-compose.dev.yml down