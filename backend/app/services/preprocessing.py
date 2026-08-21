import pandas as pd
import json
import os
from typing import List
from app.schemas.prediction import PredictionRequest
from app.core.config import settings

def load_valid_locations(filepath: str = None) -> List[str]:
    filepath = filepath or settings.LOCATIONS_PATH
    if not os.path.isabs(filepath):
        base_dir = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
        filepath = os.path.join(base_dir, filepath)

    if os.path.exists(filepath):
        try:
            with open(filepath, "r") as f:
                return json.load(f)
        except Exception:
            pass
    return []

VALID_LOCATIONS = load_valid_locations()

def prepare_input_dataframe(request: PredictionRequest) -> pd.DataFrame:
    """
    Turns a PredictionRequest into a one-row pandas DataFrame matching exact
    training features:
    ["carpet_area_sqft", "floor_num", "Bathroom", "Balcony", "location", "Furnishing", "Transaction", "Ownership", "facing"]
    """
    loc = request.location.strip().lower()
    
    # Map unknown location to "other" if locations list exists and loc is not recognized
    if VALID_LOCATIONS and loc not in VALID_LOCATIONS:
        loc = "other"

    data = {
        "carpet_area_sqft": [float(request.carpet_area_sqft)],
        "floor_num": [float(request.floor_num)],
        "Bathroom": [float(request.Bathroom)],
        "Balcony": [float(request.Balcony)],
        "location": [loc],
        "Furnishing": [str(request.Furnishing)],
        "Transaction": [str(request.Transaction)],
        "Ownership": [str(request.Ownership)],
        "facing": [str(request.facing)],
    }
    
    return pd.DataFrame(data)
