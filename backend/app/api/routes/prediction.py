from fastapi import APIRouter, HTTPException, status
from app.schemas.prediction import PredictionRequest, PredictionResponse
from app.services.inference import model_service
from app.services.preprocessing import VALID_LOCATIONS

router = APIRouter()

@router.get("/health")
def health_check():
    return {
        "status": "healthy",
        "model_loaded": model_service.model is not None
    }

@router.get("/locations")
def get_locations():
    return {"locations": VALID_LOCATIONS}

@router.post("/predict", response_model=PredictionResponse)
def predict_price(request: PredictionRequest):
    try:
        price = model_service.predict(request)
        
        # Format price cleanly in Indian numbering standard (Lacs / Crs)
        if price >= 10_000_000:
            formatted = f"₹ {price / 10_000_000:.2f} Cr"
        elif price >= 100_000:
            formatted = f"₹ {price / 100_000:.2f} Lac"
        else:
            formatted = f"₹ {price:,.2f}"

        return PredictionResponse(
            status="ok",
            predicted_price=round(price, 2),
            formatted_price=formatted
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Prediction error: {str(e)}"
        )
