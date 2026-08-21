from pydantic import BaseModel, Field, ConfigDict

class PredictionRequest(BaseModel):
    model_config = ConfigDict(
        populate_by_name=True,
        json_schema_extra={
            "example": {
                "location": "thane",
                "carpet_area_sqft": 650.0,
                "floor_num": 5.0,
                "bathroom": 2.0,
                "balcony": 1.0,
                "furnishing": "Semi-Furnished",
                "transaction": "Resale",
                "ownership": "Freehold",
                "facing": "East"
            }
        }
    )

    location: str = Field(..., description="Location name")
    carpet_area_sqft: float = Field(..., gt=0, description="Carpet area in sqft")
    floor_num: float = Field(default=0.0, ge=0, alias="floor_num")
    Bathroom: float = Field(default=1.0, ge=0, alias="bathroom")
    Balcony: float = Field(default=0.0, ge=0, alias="balcony")
    Furnishing: str = Field(default="Not Available", alias="furnishing")
    Transaction: str = Field(default="Not Available", alias="transaction")
    Ownership: str = Field(default="Not Available", alias="ownership")
    facing: str = Field(default="Not Available", alias="facing")

class PredictionResponse(BaseModel):
    status: str = "ok"
    predicted_price: float
    formatted_price: str
