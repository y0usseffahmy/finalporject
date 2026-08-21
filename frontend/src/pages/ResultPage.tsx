import React from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';
import type { PredictionResponse, PredictionRequest } from '../types/prediction';
import { CheckCircle2, ArrowLeft, Building2, MapPin, Maximize2, Layers, Bath, Sun, Home, Key, Compass } from 'lucide-react';

interface LocationState {
  response?: PredictionResponse;
  request?: PredictionRequest;
}

export const ResultPage: React.FC = () => {
  const location = useLocation();
  const state = location.state as LocationState;

  if (!state || !state.response || !state.request) {
    return <Navigate to="/" replace />;
  }

  const { response, request } = state;

  return (
    <div className="result-page">
      <div className="result-header">
        <Link to="/" className="back-link">
          <ArrowLeft size={18} /> Back to Search
        </Link>
        <div className="result-badge">
          <CheckCircle2 size={16} /> Estimation Successful
        </div>
      </div>

      <div className="card result-card">
        <div className="price-display">
          <span className="price-label">Estimated Market Valuation</span>
          <h1 className="predicted-price">{response.formatted_price}</h1>
          <span className="exact-price">Raw Value: ₹ {response.predicted_price.toLocaleString('en-IN')} INR</span>
        </div>

        <div className="summary-section">
          <h3 className="summary-title">Property Highlights Summary</h3>
          <div className="summary-grid">
            <div className="summary-item">
              <MapPin size={18} className="item-icon" />
              <div>
                <span className="item-label">Location</span>
                <span className="item-value">{request.location.toUpperCase()}</span>
              </div>
            </div>

            <div className="summary-item">
              <Maximize2 size={18} className="item-icon" />
              <div>
                <span className="item-label">Carpet Area</span>
                <span className="item-value">{request.carpet_area_sqft} sqft</span>
              </div>
            </div>

            <div className="summary-item">
              <Layers size={18} className="item-icon" />
              <div>
                <span className="item-label">Floor</span>
                <span className="item-value">{request.floor_num === 0 ? 'Ground Floor' : `Floor ${request.floor_num}`}</span>
              </div>
            </div>

            <div className="summary-item">
              <Bath size={18} className="item-icon" />
              <div>
                <span className="item-label">Bathrooms</span>
                <span className="item-value">{request.bathroom}</span>
              </div>
            </div>

            <div className="summary-item">
              <Sun size={18} className="item-icon" />
              <div>
                <span className="item-label">Balconies</span>
                <span className="item-value">{request.balcony}</span>
              </div>
            </div>

            <div className="summary-item">
              <Home size={18} className="item-icon" />
              <div>
                <span className="item-label">Furnishing</span>
                <span className="item-value">{request.furnishing}</span>
              </div>
            </div>

            <div className="summary-item">
              <Key size={18} className="item-icon" />
              <div>
                <span className="item-label">Transaction</span>
                <span className="item-value">{request.transaction}</span>
              </div>
            </div>

            <div className="summary-item">
              <Compass size={18} className="item-icon" />
              <div>
                <span className="item-label">Facing</span>
                <span className="item-value">{request.facing}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="result-actions">
          <Link to="/" className="btn btn-primary">
            <Building2 size={18} /> Predict Another Property
          </Link>
        </div>
      </div>
    </div>
  );
};
