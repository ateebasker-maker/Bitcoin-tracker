#!/usr/bin/env bash
set -euo pipefail

APP_DIR="bitcoin-tracker"
echo "बिटकॉइन ट्रैकर ऐप के लिए सेटअप शुरू हो रहा है..."

if ! command -v docker >/dev/null 2>&1; then
  echo "त्रुटि: Docker इंस्टॉल नहीं है। कृपया पहले Docker इंस्टॉल करें।"
  exit 1
fi

mkdir -p "$APP_DIR/app"
cd "$APP_DIR"

if [ ! -f .env ]; then
  cat <<'EOF' > .env
POSTGRES_DB=bitcoin_tracker
POSTGRES_USER=btcuser
POSTGRES_PASSWORD=changeme_strong_password
DB_PORT=5432
REDIS_PORT=6379
APP_PORT=8000
COINMETRICS_API_URL=https://community-api.coinmetrics.io/v4/timeseries/asset-metrics
EOF
  echo ".env फ़ाइल बनाई गई (प्रोडक्शन से पहले पासवर्ड अवश्य बदलें)।"
fi

if [ ! -f app/Dockerfile ]; then
  cat <<'EOF' > app/Dockerfile
FROM python:3.12-slim
WORKDIR /app
RUN pip install --no-cache-dir fastapi uvicorn httpx psycopg2-binary redis
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
EOF
  echo "डिफ़ॉल्ट app/Dockerfile बनाया गया।"
fi

echo "Docker Compose सेवाएँ शुरू की जा रही हैं..."
docker compose up -d --build
echo "सेटअप पूरा हुआ! स्थिति देखने के लिए: docker compose ps"
