from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "CCT API"
    app_env: str = "development"
    app_port: int = 8000
    app_cors_origins: str = "http://localhost:5173"

    database_url: str = "sqlite:///./cct_dev.db"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")


settings = Settings()
