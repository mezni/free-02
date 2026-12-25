from fastapi import APIRouter, Depends
from app.modules.identity.dependencies import get_current_user
from app.modules.identity.models import User

router = APIRouter(prefix="/dashboard", tags=["dashboard"])

@router.get("/summary")
async def summary(user: User = Depends(get_current_user)):
    return {
        "welcome_name": user.full_name,
        "metrics": [
            {"label": "Available agents", "value": 4},
            {"label": "Executions today", "value": 12},
            {"label": "Pending approvals", "value": 0},
            {"label": "Teams", "value": 1},
        ],
        "activity": [
            {"title": "Portal initialized", "detail": "MVP 1 foundation is ready", "when": "Just now"},
            {"title": "Agent catalog preview", "detail": "Demo data — registry arrives in MVP 2", "when": "Today"},
        ],
    }
