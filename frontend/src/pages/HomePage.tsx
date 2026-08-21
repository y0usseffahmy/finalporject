import React from 'react';
import { PredictionForm } from '../components/PredictionForm';
import { Sparkles, TrendingUp, ShieldCheck, Cpu } from 'lucide-react';

export const HomePage: React.FC = () => {
  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-badge">
          <Sparkles size={14} /> AI-Powered Machine Learning Model
        </div>
        <h1 className="hero-title">
          Smart House Price <span className="gradient-text">Estimator</span>
        </h1>
        <p className="hero-description">
          Predict market valuation for residential property listings in India based on area size, floor number, city location, and key amenities.
        </p>
      </div>

      <div className="content-container">
        <PredictionForm />
      </div>

      <div className="features-grid">
        <div className="feature-card">
          <Cpu className="feature-icon" />
          <h3>Random Forest AI</h3>
          <p>Trained on 187,000+ real estate records with high accuracy (R² = 0.937).</p>
        </div>
        <div className="feature-card">
          <TrendingUp className="feature-icon" />
          <h3>Instant Evaluation</h3>
          <p>Real-time model inference served directly via FastAPI backend.</p>
        </div>
        <div className="feature-card">
          <ShieldCheck className="feature-icon" />
          <h3>Verified Metrics</h3>
          <p>Validated via 5-Fold Cross Validation for reliable market estimations.</p>
        </div>
      </div>
    </div>
  );
};
