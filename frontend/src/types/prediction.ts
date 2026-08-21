export interface PredictionRequest {
  location: string;
  carpet_area_sqft: number;
  floor_num: number;
  bathroom: number;
  balcony: number;
  furnishing: string;
  transaction: string;
  ownership: string;
  facing: string;
}

export interface PredictionResponse {
  status: string;
  predicted_price: number;
  formatted_price: string;
}

export interface HealthResponse {
  status: string;
  model_loaded: boolean;
}

export interface LocationsResponse {
  locations: string[];
}
