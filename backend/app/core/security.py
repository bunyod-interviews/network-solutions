from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBasic, HTTPBasicCredentials
from app.core.config import Settings, get_settings

basic = HTTPBasic()

def require_admin(
    creds: HTTPBasicCredentials = Depends(basic),
    settings: Settings = Depends(get_settings),
) -> str:
    if (
        creds.username != settings.admin_username
        or creds.password != settings.admin_password
    ):
        raise HTTPException(
            status.HTTP_401_UNAUTHORIZED,
            "Invalid admin credentials",
            headers={"WWW-Authenticate": "Basic"},
        )
    return creds.username
