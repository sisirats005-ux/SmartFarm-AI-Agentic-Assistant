# --- Stage 1: Build the React PWA Frontend ---
FROM node:20-alpine AS frontend-builder
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# --- Stage 2: Build the FastAPI Backend & Serve ---
FROM python:3.11-slim-bookworm
WORKDIR /app

# Install system dependencies for OpenCV (glib, rendering elements)
RUN apt-get update && apt-get install -y --no-install-recommends \
    libglib2.0-0 \
    libsm6 \
    libxrender1 \
    libxext6 \
    libgl1-mesa-glx \
    && rm -rf /var/lib/apt/lists/*

COPY backend/requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend files
COPY backend/app/ ./app/

# Copy built frontend assets to serve statically or run separate services
COPY --from=frontend-builder /app/frontend/dist ./static/dist/

EXPOSE 8000

ENV PORT=8000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
