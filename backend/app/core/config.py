from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import List, Union
import json
import os

class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore"
    )

    APP_NAME: str = "House Price Prediction API"
    ENVIRONMENT: str = "development"
    LOG_LEVEL: str = "INFO"
    MODEL_PATH: str = "app/models/house_price.pkl"
    LOCATIONS_PATH: str = "app/models/locations.json"
    CORS_ORIGINS: Union[List[str], str] = ["http://localhost:5173", "http://127.0.0.1:5173"]

settings = Settings()
