import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchLocations, predictHousePrice } from '../api/predictionClient';
import type { PredictionRequest } from '../types/prediction';
import { Calculator, MapPin, Maximize2, Layers, Bath, Sun, Compass, Key, Home, AlertCircle, Loader2 } from 'lucide-react';

export const PredictionForm: React.FC = () => {
  const navigate = useNavigate();

  const [locations, setLocations] = useState<string[]>([]);
  const [loadingLocations, setLoadingLocations] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const [formData, setFormData] = useState<PredictionRequest>({
    location: '',
    carpet_area_sqft: 750,
    floor_num: 3,
    bathroom: 2,
    balcony: 1,
    furnishing: 'Semi-Furnished',
    transaction: 'Resale',
    ownership: 'Freehold',
    facing: 'East',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    async function loadLocs() {
      try {
        const locs = await fetchLocations();
        setLocations(locs);
        if (locs.length > 0) {
          setFormData((prev) => ({ ...prev, location: prev.location || locs[0] }));
        }
      } catch (err) {
        console.error('Failed to load locations', err);
      } finally {
        setLoadingLocations(false);
      }
    }
    loadLocs();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'number' ? (value === '' ? '' : Number(value)) : value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.location) {
      newErrors.location = 'Please select a location';
    }

    if (!formData.carpet_area_sqft || Number(formData.carpet_area_sqft) <= 0) {
      newErrors.carpet_area_sqft = 'Carpet area must be greater than 0 sqft';
    }

    if (formData.floor_num === undefined || Number(formData.floor_num) < 0) {
      newErrors.floor_num = 'Floor number cannot be negative';
    }

    if (formData.bathroom === undefined || Number(formData.bathroom) < 0) {
      newErrors.bathroom = 'Bathrooms cannot be negative';
    }

    if (formData.balcony === undefined || Number(formData.balcony) < 0) {
      newErrors.balcony = 'Balconies cannot be negative';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null);

    if (!validate()) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await predictHousePrice(formData);
      navigate('/result', { state: { response, request: formData } });
    } catch (err: any) {
      setApiError(err.message || 'Failed to estimate price. Please ensure backend server is running.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card form-card">
      <div className="card-header">
        <h2 className="card-title">
          <Calculator className="title-icon" /> House Details
        </h2>
        <p className="card-subtitle">Enter property parameters to calculate AI market price estimate</p>
      </div>

      {apiError && (
        <div className="alert alert-danger">
          <AlertCircle size={20} />
          <span>{apiError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="form-grid">
        {/* Location Dropdown */}
        <div className="form-group full-width">
          <label htmlFor="location">
            <MapPin size={16} /> Location / City <span className="req">*</span>
          </label>
          <select
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            disabled={loadingLocations}
            className={errors.location ? 'input-error' : ''}
          >
            {loadingLocations ? (
              <option value="">Loading locations...</option>
            ) : (
              locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc.toUpperCase()}
                </option>
              ))
            )}
          </select>
          {errors.location && <span className="error-text">{errors.location}</span>}
        </div>

        {/* Carpet Area */}
        <div className="form-group">
          <label htmlFor="carpet_area_sqft">
            <Maximize2 size={16} /> Carpet Area (sqft) <span className="req">*</span>
          </label>
          <input
            type="number"
            id="carpet_area_sqft"
            name="carpet_area_sqft"
            value={formData.carpet_area_sqft}
            onChange={handleChange}
            placeholder="e.g. 750"
            min="1"
            className={errors.carpet_area_sqft ? 'input-error' : ''}
          />
          {errors.carpet_area_sqft && <span className="error-text">{errors.carpet_area_sqft}</span>}
        </div>

        {/* Floor Number */}
        <div className="form-group">
          <label htmlFor="floor_num">
            <Layers size={16} /> Floor Number <span className="req">*</span>
          </label>
          <input
            type="number"
            id="floor_num"
            name="floor_num"
            value={formData.floor_num}
            onChange={handleChange}
            placeholder="0 for Ground"
            min="0"
            className={errors.floor_num ? 'input-error' : ''}
          />
          {errors.floor_num && <span className="error-text">{errors.floor_num}</span>}
        </div>

        {/* Bathrooms */}
        <div className="form-group">
          <label htmlFor="bathroom">
            <Bath size={16} /> Bathrooms <span className="req">*</span>
          </label>
          <input
            type="number"
            id="bathroom"
            name="bathroom"
            value={formData.bathroom}
            onChange={handleChange}
            min="0"
            className={errors.bathroom ? 'input-error' : ''}
          />
          {errors.bathroom && <span className="error-text">{errors.bathroom}</span>}
        </div>

        {/* Balconies */}
        <div className="form-group">
          <label htmlFor="balcony">
            <Sun size={16} /> Balconies <span className="req">*</span>
          </label>
          <input
            type="number"
            id="balcony"
            name="balcony"
            value={formData.balcony}
            onChange={handleChange}
            min="0"
            className={errors.balcony ? 'input-error' : ''}
          />
          {errors.balcony && <span className="error-text">{errors.balcony}</span>}
        </div>

        {/* Furnishing Status */}
        <div className="form-group">
          <label htmlFor="furnishing">
            <Home size={16} /> Furnishing Status
          </label>
          <select id="furnishing" name="furnishing" value={formData.furnishing} onChange={handleChange}>
            <option value="Unfurnished">Unfurnished</option>
            <option value="Semi-Furnished">Semi-Furnished</option>
            <option value="Furnished">Furnished</option>
            <option value="Not Available">Not Available</option>
          </select>
        </div>

        {/* Transaction Type */}
        <div className="form-group">
          <label htmlFor="transaction">
            <Key size={16} /> Transaction Type
          </label>
          <select id="transaction" name="transaction" value={formData.transaction} onChange={handleChange}>
            <option value="Resale">Resale</option>
            <option value="New Property">New Property</option>
            <option value="Other">Other</option>
            <option value="Not Available">Not Available</option>
          </select>
        </div>

        {/* Ownership Type */}
        <div className="form-group">
          <label htmlFor="ownership">
            <Key size={16} /> Ownership Type
          </label>
          <select id="ownership" name="ownership" value={formData.ownership} onChange={handleChange}>
            <option value="Freehold">Freehold</option>
            <option value="Co-operative Society">Co-operative Society</option>
            <option value="Leasehold">Leasehold</option>
            <option value="Power Of Attorney">Power Of Attorney</option>
            <option value="Not Available">Not Available</option>
          </select>
        </div>

        {/* Facing Direction */}
        <div className="form-group">
          <label htmlFor="facing">
            <Compass size={16} /> Facing Direction
          </label>
          <select id="facing" name="facing" value={formData.facing} onChange={handleChange}>
            <option value="East">East</option>
            <option value="West">West</option>
            <option value="North">North</option>
            <option value="South">South</option>
            <option value="North - East">North - East</option>
            <option value="North - West">North - West</option>
            <option value="South - West">South - West</option>
            <option value="South - East">South - East</option>
            <option value="Not Available">Not Available</option>
          </select>
        </div>

        {/* Submit Button */}
        <div className="form-actions full-width">
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? (
              <>
                <Loader2 className="spinner" size={20} />
                Calculating Price...
              </>
            ) : (
              <>
                <Calculator size={20} /> Predict House Price
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
