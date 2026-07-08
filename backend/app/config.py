import os
from dotenv import load_dotenv

load_dotenv()

class Settings:
    PROJECT_NAME: str = "SmartFarm AI Backend"
    API_V1_STR: str = "/api/v1"
    
    # Database
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./smartfarm.db")
    
    # Security
    SECRET_KEY: str = os.getenv("SECRET_KEY", "SUPER_SECRET_KEY_FOR_DEMO_2026_CHANGE_IN_PROD")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24  # 24 hours for demo
    
    # IBM watsonx.ai
    WATSONX_API_URL: str = os.getenv("WATSONX_API_URL", "https://us-south.ml.cloud.ibm.com/ml/v1/text/generation?version=2023-05-29")
    WATSONX_PROJECT_ID: str = os.getenv("WATSONX_PROJECT_ID", "mock-project-id-12345")
    WATSONX_API_KEY: str = os.getenv("WATSONX_API_KEY", "mock-api-key-abcdef")
    
    # External APIs
    OPENWEATHER_API_KEY: str = os.getenv("OPENWEATHER_API_KEY", "mock-weather-key-999")
    GOOGLE_MAPS_API_KEY: str = os.getenv("GOOGLE_MAPS_API_KEY", "mock-maps-key-888")
    
settings = Settings()
