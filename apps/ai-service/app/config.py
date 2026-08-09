import os


class Settings:
    PROJECT_NAME: str = "RENTO AI Service"
    VERSION: str = "1.0.0"
    API_PREFIX: str = "/api"
    OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "")
    AI_DEMO_MODE: bool = os.getenv("AI_DEMO_MODE", "true").lower() in ("true", "1", "yes")
    CONVEX_BACKEND_URL: str = os.getenv("CONVEX_BACKEND_URL", "https://demo-rento-convex.convex.cloud")
    CORS_ORIGINS: list[str] = [
        origin.strip()
        for origin in os.getenv("CORS_ORIGINS", "http://localhost:4200").split(",")
        if origin.strip()
    ]

    def validate(self) -> None:
        if not self.AI_DEMO_MODE and not self.OPENAI_API_KEY:
            raise RuntimeError("OPENAI_API_KEY must be set when AI_DEMO_MODE is disabled.")


settings = Settings()
