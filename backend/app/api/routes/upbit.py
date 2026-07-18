from fastapi import APIRouter

router = APIRouter()

@router.get("/balance")
def get_balance():
    return {"status": "mock", "balance": 50000000, "currency": "KRW"}

@router.post("/order")
def place_order():
    return {"status": "mock", "message": "Upbit order placed successfully"}
