from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    app_name: str = "Enterprise Agent Platform"
    app_env: str = "development"
    api_v1_prefix: str = "/api/v1"
    secret_key: str = "unsafe-development-key-change-me"
    access_token_expire_minutes: int = 30
    database_url: str = "postgresql+asyncpg://agent_platform:agent_platform_local@localhost:5432/agent_platform"
    cors_origins: str = "http://localhost:5173"
    seed_admin_email: str = "admin@example.local"
    seed_admin_password: str = "ChangeMe-Local-Only-123!"
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    @property
    def cors_origin_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]

settings = Settings()
