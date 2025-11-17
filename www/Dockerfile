FROM python:3.14-slim

# Install build essentials
# These were not needed as of last test, cargo is notoriously bloated, so avoid it if possible!
# RUN apt-get update && apt-get install -y \
#     build-essential \
#     gcc \
#     g++ \
#     libffi-dev \
#     libssl-dev \
#     python3-dev \
#     cargo \
#     && rm -rf /var/lib/apt/lists/*

RUN pip install --no-cache-dir --upgrade pip setuptools

WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# TODO: Separate testing packages into seperate testing layer to make slimmer production build
# Install testing packages
RUN pip install -U --no-cache-dir pytest pytest-asyncio httpx

COPY . .

EXPOSE 8000
# CMD ["uvicorn", "FastAPI.main:app", "--host", "0.0.0.0", "--port", "8000"]