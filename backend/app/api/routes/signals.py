from fastapi import APIRouter

router = APIRouter()

@router.get("/")
def get_recent_signals():
    return {
        "status": "mock",
        "data": [
            {"id": 1, "type": "LONG", "symbol": "AAPL", "reason": "Positive earnings report"},
            {"id": 2, "type": "SHORT", "symbol": "SOXS", "reason": "Semiconductor sector downturn expected"}
        ]
    }
