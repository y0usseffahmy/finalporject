import joblib
import os
import logging
import pandas as pd
from app.core.config import settings
from app.services.preprocessing import prepare_input_dataframe
from app.schemas.prediction import PredictionRequest

logger = logging.getLogger("house_price_backend")

class ModelService:
    def __init__(self):
        self.model = None

    def load_model(self, model_path: str = None):
        path = model_path or settings.MODEL_PATH
        if not os.path.isabs(path):
            base_dir = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
            path = os.path.join(base_dir, path)

        if not os.path.exists(path):
            alt_path = os.path.join(os.path.dirname(__file__), "..", "models", "house_price.pkl")
            if os.path.exists(alt_path):
                path = alt_path
            else:
                raise FileNotFoundError(f"Model file not found at {path}")

        logger.info(f"Loading model from {path}...")
        self.model = joblib.load(path)
        logger.info("Model loaded successfully.")

    def predict(self, request: PredictionRequest) -> float:
        if self.model is None:
            raise RuntimeError("Model is not loaded.")
        
        df = prepare_input_dataframe(request)
        preds = self.model.predict(df)
        return float(preds[0])

model_service = ModelService()
