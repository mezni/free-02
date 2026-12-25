from fastapi import HTTPException, status
from app.modules.identity.models import User

# Initial RBAC baseline. Expand permissions centrally; never trust UI role claims.
ROLE_PERMISSIONS = {
    "platform_admin": {"portal:read", "teams:read", "users:read", "catalog:read", "executions:read"},
    "team_admin": {"portal:read", "teams:read", "catalog:read", "executions:read"},
    "member": {"portal:read", "catalog:read", "executions:read"},
    "viewer": {"portal:read", "catalog:read", "executions:read"},
}

def require_permission(user: User, permission: str) -> None:
    # Platform-wide role assignment is only represented by the seeded platform admin in MVP 1.
    if getattr(user, "_platform_role", None) == "platform_admin":
        return
    # Team role grants are loaded from memberships by the team service in later iterations.
    raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Permission denied")
