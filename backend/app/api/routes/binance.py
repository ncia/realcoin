from fastapi import APIRouter

router = APIRouter()

@router.get("/balance")
def get_balance():
    return {"status": "mock", "balance": 15000, "currency": "USDT"}

@router.post("/order/futures")
def place_futures_order():
    return {"status": "mock", "message": "Binance Futures short/long order placed successfully"}
