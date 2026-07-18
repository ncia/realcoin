from fastapi import APIRouter

router = APIRouter()

@router.get("/")
def get_portfolio_summary():
    return {
        "status": "mock", 
        "data": {
            "total_assets": 50000000,
            "long_ratio": 60,
            "short_ratio": 40
        }
    }
