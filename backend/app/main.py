from fastapi import FastAPI, WebSocket
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import upbit, binance, portfolio, signals, system

app = FastAPI(title="Realcoin AI Trading API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(upbit.router, prefix="/api/upbit", tags=["upbit"])
app.include_router(binance.router, prefix="/api/binance", tags=["binance"])
app.include_router(portfolio.router, prefix="/api/portfolio", tags=["portfolio"])
app.include_router(signals.router, prefix="/api/signals", tags=["signals"])
app.include_router(system.router, prefix="/api/system", tags=["system"])

@app.get("/")
def read_root():
    return {"status": "ok", "message": "Realcoin API is running."}

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    # TODO: Connect to Redis PubSub and stream signals
    try:
        while True:
            data = await websocket.receive_text()
            await websocket.send_text(f"Message text was: {data}")
    except Exception:
        pass
