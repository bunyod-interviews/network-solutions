from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    admin_username: str
    admin_password: str
    database_url: str
    default_page_size: int
    max_page_size: int
    cors_origin: str

@lru_cache
def get_settings() -> Settings:
    return Settings()
