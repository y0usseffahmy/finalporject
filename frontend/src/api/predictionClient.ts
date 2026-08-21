import type { PredictionRequest, PredictionResponse, LocationsResponse, HealthResponse } from '../types/prediction';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export async function checkHealth(): Promise<HealthResponse> {
  const res = await fetch(`${BASE_URL}/health`);
  if (!res.ok) {
    throw new Error(`Health check failed with status: ${res.status}`);
  }
  return res.json();
}

export async function fetchLocations(): Promise<string[]> {
  try {
    const res = await fetch(`${BASE_URL}/locations`);
    if (!res.ok) throw new Error('Failed to fetch locations');
    const data: LocationsResponse = await res.json();
    return data.locations || [];
  } catch (err) {
    console.warn('Using fallback locations due to network error:', err);
    return ['thane', 'gurgaon', 'new-delhi', 'kolkata', 'bangalore', 'hyderabad', 'ahmedabad', 'chennai', 'jaipur', 'faridabad'];
  }
}

export async function predictHousePrice(payload: PredictionRequest): Promise<PredictionResponse> {
  const res = await fetch(`${BASE_URL}/predict`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    let errorDetail = 'Prediction request failed';
    try {
      const errJson = await res.json();
      errorDetail = errJson.detail || errorDetail;
    } catch (_) {}
    throw new Error(errorDetail);
  }

  return res.json();
}
