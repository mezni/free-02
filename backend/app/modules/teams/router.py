from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.session import get_db
from app.modules.identity.dependencies import get_current_user
from app.modules.identity.models import User
from app.modules.teams.models import Team, Membership

router = APIRouter(prefix="/teams", tags=["teams"])

@router.get("")
async def list_my_teams(user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    rows = (await db.execute(
        select(Team.id, Team.name, Team.slug, Membership.role)
        .join(Membership, Membership.team_id == Team.id)
        .where(Membership.user_id == user.id)
        .order_by(Team.name)
    )).all()
    return [{"id": str(r.id), "name": r.name, "slug": r.slug, "role": r.role} for r in rows]
