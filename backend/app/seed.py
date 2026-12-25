import asyncio
from sqlalchemy import select
from app.db.session import SessionLocal
from app.modules.identity.models import User
from app.modules.teams.models import Team, Membership
from app.modules.identity.security import hash_password
from app.core.config import settings

async def seed():
    async with SessionLocal() as db:
        user = await db.scalar(select(User).where(User.email == settings.seed_admin_email.lower()))
        if user is None:
            user = User(email=settings.seed_admin_email.lower(), full_name="Platform Administrator",
                        password_hash=hash_password(settings.seed_admin_password))
            db.add(user)
            await db.flush()
        team = await db.scalar(select(Team).where(Team.slug == "platform"))
        if team is None:
            team = Team(name="Platform Team", slug="platform")
            db.add(team)
            await db.flush()
        membership = await db.scalar(select(Membership).where(
            Membership.user_id == user.id, Membership.team_id == team.id))
        if membership is None:
            db.add(Membership(user_id=user.id, team_id=team.id, role="platform_admin"))
        await db.commit()

if __name__ == "__main__":
    asyncio.run(seed())
