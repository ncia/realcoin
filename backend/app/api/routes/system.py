from fastapi import APIRouter
import random

router = APIRouter()

@router.get("/health")
async def get_system_health():
    """
    Returns the real-time health status of trading nodes, databases, and AI models.
    (Dummy data for initial dashboard rendering)
    """
    return {
        "nodes": [
            {
                "name": "KR Trading Node",
                "type": "Server",
                "status": "healthy",
                "metric": f"{random.randint(10, 20)}ms"
            },
            {
                "name": "US Trading Node",
                "type": "Server",
                "status": "healthy",
                "metric": f"{random.randint(40, 60)}ms"
            },
            {
                "name": "Apache Kafka",
                "type": "Stream",
                "status": "healthy",
                "metric": f"{round(random.uniform(1.0, 1.5), 1)}k msg/s"
            },
            {
                "name": "Redis Pub/Sub",
                "type": "Cache",
                "status": "healthy",
                "metric": "Active"
            },
            {
                "name": "Quant Predictive",
                "type": "AI Model",
                "status": "healthy",
                "metric": f"{random.randint(90, 110)}ms"
            },
            {
                "name": "News LLM Engine",
                "type": "LLM",
                "status": "degraded" if random.random() > 0.8 else "healthy",
                "metric": "API Rate Limit" if random.random() > 0.8 else f"{random.randint(800, 900)} Tokens/s"
            }
        ]
    }
