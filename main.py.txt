import os
import httpx
from fastapi import FastAPI, HTTPException

app = FastAPI(title="Bitcoin Tracker API")

COINMETRICS_API_URL = os.getenv(
    "COINMETRICS_API_URL",
    "https://community-api.coinmetrics.io/v4/timeseries/asset-metrics",
)
TRACK_ASSET = os.getenv("TRACK_ASSET", "btc")
METRICS = os.getenv("METRICS", "TxCnt")
FREQUENCY = os.getenv("FREQUENCY", "1d")


@app.get("/")
def health_check():
    return {"status": "ok", "service": "bitcoin-tracker"}


@app.get("/api/transactions/daily")
async def get_daily_transactions(limit: int = 30):
    params = {
        "assets": TRACK_ASSET,
        "metrics": METRICS,
        "frequency": FREQUENCY,
        "page_size": limit,
    }
    try:
        async with httpx.AsyncClient(timeout=15.0) as client:
            resp = await client.get(COINMETRICS_API_URL, params=params)
            resp.raise_for_status()
            return resp.json()
    except httpx.HTTPError as exc:
        raise HTTPException(status_code=502, detail=f"CoinMetrics API error: {exc}")


@app.get("/api/mempool/recent")
async def get_recent_mempool():
    try:
        async with httpx.AsyncClient(timeout=15.0) as client:
            resp = await client.get("https://mempool.space/api/mempool/recent")
            resp.raise_for_status()
            return resp.json()
    except httpx.HTTPError as exc:
        raise HTTPException(status_code=502, detail=f"Mempool API error: {exc}")
