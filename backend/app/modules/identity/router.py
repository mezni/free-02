from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.session import get_db
from app.modules.identity.models import User
from app.modules.identity.schemas import LoginRequest, TokenResponse, UserRead
from app.modules.identity.security import verify_password, create_access_token
from app.modules.identity.dependencies import get_current_user
from app.core.config import settings

router = APIRouter(prefix="/auth", tags=["identity"])

@router.post("/login", response_model=TokenResponse)
async def login(payload: LoginRequest, db: AsyncSession = Depends(get_db)):
    user = await db.scalar(select(User).where(User.email == payload.email.lower()))
    if user is None or not user.is_active or not verify_password(payload.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    token = create_access_token(str(user.id))
    return TokenResponse(access_token=token, expires_in=settings.access_token_expire_minutes * 60, user=user)

@router.get("/me", response_model=UserRead)
async def me(user: User = Depends(get_current_user)):
    return user
