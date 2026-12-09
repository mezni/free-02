from typing import Literal

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Fail-fast application settings loaded from environment or .env."""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    app_env: Literal["dev", "test", "staging", "prod"] = "dev"
    log_level: Literal["DEBUG", "INFO", "WARNING", "ERROR"] = "INFO"
    request_timeout_seconds: float = Field(default=4.0, gt=0.1, le=30.0)
    max_input_tokens: int = Field(default=2500, ge=100, le=32000)
    max_output_tokens: int = Field(default=400, ge=50, le=8192)
    escalation_confidence_threshold: float = Field(default=0.75, ge=0.0, le=1.0)
