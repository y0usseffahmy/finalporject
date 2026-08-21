# 🏠 House Price Prediction Project

An end-to-end Machine Learning web application for predicting residential house prices in India using **Scikit-Learn**, **FastAPI**, and **React + TypeScript + Vite**.

![Project Architecture](notebooks/image4.png)

---

## 📌 Table of Contents
- [Overview](#overview)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Dataset Download](#dataset-download)
- [Model Evaluation & Metrics](#model-evaluation--metrics)
- [Backend Setup (FastAPI)](#backend-setup-fastapi)
- [Frontend Setup (React + TS)](#frontend-setup-react--ts)
- [API Reference & Curl Example](#api-reference--curl-example)
- [Environment Variables](#environment-variables)
- [Testing](#testing)

---

## 🚀 Overview
This repository contains a full-stack Machine Learning solution for house price estimation:
- **Jupyter Notebook (`notebooks/house_price_model.ipynb`)**: Performs Data Cleaning, EDA with visualizations, Feature Engineering, training Linear Regression & Random Forest models, 5-Fold Cross Validation, and exporting the trained Scikit-Learn Pipeline (`house_price.pkl`) and valid location metadata (`locations.json`).
- **FastAPI Backend (`backend/`)**: RESTful API microservice serving real-time model predictions with request validation, CORS middleware, and automatic startup model loading (lifespan).
- **React + TypeScript Frontend (`frontend/`)**: Modern responsive web user interface providing client-side validation, location dropdowns, dynamic price formatting (e.g. `₹ 42.50 Lac` / `₹ 1.40 Cr`), and result visualization.

---

## 🏗️ Architecture

```mermaid
flowchart LR
    A[User / Browser] -->|Form Input| B[React Frontend :5173]
    B -->|POST /predict| C[FastAPI Backend :8000]
    C -->|Prepare 1-row DataFrame| D[Scikit-Learn Pipeline]
    D -->|Random Forest Predict| C
    C -->|Formatted JSON Response| B
    B -->|Render Valuation| A
```

---

## 🛠️ Tech Stack

### **Machine Learning & Analytics**
- **Python 3.11+**
- **Scikit-Learn 1.9.0** (ColumnTransformer, Pipeline, StandardScaler, OneHotEncoder, RandomForestRegressor)
- **Pandas 3.0.5** & **NumPy**
- **Matplotlib & Seaborn** (Data Visualization)

### **Backend (Microservice)**
- **FastAPI 0.141+**
- **Uvicorn** (ASGI Server)
- **Pydantic V2 & Pydantic-Settings** (Data validation & Environment management)
- **Joblib** (Model serialization)
- **Pytest & HTTPX** (Integration & API Unit Testing)

### **Frontend (User Interface)**
- **React 18 / 19** with **TypeScript**
- **Vite** (Next-generation frontend tooling)
- **React Router Dom V6** (Navigation & Routes)
- **Lucide React** (Modern Icons)

---

## 📂 Project Structure

```
Final-Project_ML/
├── notebooks/
│   ├── house_price_model.ipynb  # Jupyter Notebook (EDA, Data Cleaning, Modeling, Export)
│   ├── house_price_model.pkl    # Trained Scikit-Learn Model Pipeline
│   └── locations.json           # Exported list of unique locations
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI app, CORS, lifespan startup loader
│   │   ├── api/routes/
│   │   │   └── prediction.py    # GET /health, GET /locations, POST /predict
│   │   ├── core/config.py       # Pydantic Settings (.env)
│   │   ├── schemas/
│   │   │   └── prediction.py    # Pydantic Request & Response schemas
│   │   ├── services/
│   │   │   ├── preprocessing.py # Prepares DataFrame input
│   │   │   └── inference.py     # Loads .pkl & executes model prediction
│   │   └── models/
│   │       ├── house_price.pkl  # Model pickle served by backend
│   │       └── locations.json   # Exported location list
│   ├── tests/
│   │   └── test_prediction.py   # Pytest unit & health check tests
│   ├── requirements.txt         # Pinned backend dependencies
│   ├── .env.example
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── api/predictionClient.ts # Fetch wrapper (VITE_API_BASE_URL)
│   │   ├── components/PredictionForm.tsx # Form with validation
│   │   ├── pages/HomePage.tsx | ResultPage.tsx | NotFoundPage.tsx
│   │   ├── types/prediction.ts  # TypeScript types
│   │   ├── App.tsx              # Router setup
│   │   └── index.css            # Custom CSS styling
│   ├── .env.example
│   └── package.json
├── .gitignore
└── README.md
```

---

## 📊 Exploratory Data Analysis (EDA)

### 1. Price Distribution
![Price Distribution](./notebooks/imgs/Price%20Distribution.png)

### 2. Price vs Carpet Area
![Price vs Carpet Area](./notebooks/imgs/Price%20vs%20Carpet%20Area.png)

### 3. Average Price by Location
![Average Price by Location](./notebooks/imgs/Average%20Price%20by%20Location.png)

### 4. Price by Furnishing Status
![Price by Furnishing Status](./notebooks/imgs/Price%20by%20Furnishing%20Status.png)

## 📊 Model Evaluation & Metrics

| Model | MAE (INR) | RMSE (INR) | R² Score |
| :--- | :--- | :--- | :--- |
| **Linear Regression** | 4,101,658.23 | 6,915,288.66 | 0.6883 |
| **Random Forest (Log Transform)** | 920,530.54 | 3,898,422.00 | 0.9009 |
| **Random Forest (Original Price) - Winner** | **912,076.42** | **3,101,248.35** | **0.9373** |

- **5-Fold Cross-Validation**: Mean CV $R^2 = 0.9273 \pm 0.0088$.
- **Top Predictor Features**: Property size (`carpet_area_sqft`, ~63.6%), bathrooms (`Bathroom`, ~16.7%), and prime locations.

---

## 📥 Dataset Download
Due to GitHub file size limits, raw datasets are excluded from git.
1. Download the **Indian House Prices Dataset** from Kaggle or project source.
2. Place `house_prices.csv` into `data/house_prices.csv`.

---

## ⚙️ Backend Setup (FastAPI)

1. Navigate to backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a Python virtual environment:
   ```bash
   python -m venv .venv
   # Windows:
   .venv\Scripts\activate
   # Linux/macOS:
   source .venv/bin/activate
   ```
3. Install pinned dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Copy environment file:
   ```bash
   cp .env.example .env
   ```
5. Run ASGI server:
   ```bash
   uvicorn app.main:app --reload --port 8000
   ```
6. Open Swagger API Documentation:
   👉 `http://localhost:8000/docs`

---

## 💻 Frontend Setup (React + TS)

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Copy environment file:
   ```bash
   cp .env.example .env
   ```
4. Run development server:
   ```bash
   npm run dev
   ```
5. Open Web Interface:
   👉 `http://localhost:5173`

---

## 🌐 API Reference & Curl Example

### **1. Health Check**
`GET /health`
```bash
curl -X GET "http://localhost:8000/health"
```

### **2. Predict House Price**
`POST /predict`

**Request Body:**
```json
{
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
```

**Curl Command:**
```bash
curl -X POST "http://localhost:8000/predict" \
     -H "Content-Type: application/json" \
     -d '{
       "location": "thane",
       "carpet_area_sqft": 650.0,
       "floor_num": 5.0,
       "bathroom": 2.0,
       "balcony": 1.0,
       "furnishing": "Semi-Furnished",
       "transaction": "Resale",
       "ownership": "Freehold",
       "facing": "East"
     }'
```

**Response:**
```json
{
  "status": "ok",
  "predicted_price": 9800000.0,
  "formatted_price": "₹ 98.00 Lac"
}
```

---

## 🔧 Environment Variables

### **Backend (`backend/.env`)**
| Variable | Default Value | Description |
| :--- | :--- | :--- |
| `APP_NAME` | `"House Price Prediction API"` | Application Title |
| `ENVIRONMENT` | `development` | Environment mode |
| `LOG_LEVEL` | `INFO` | Logger verbosity |
| `MODEL_PATH` | `app/models/house_price.pkl` | Path to trained `.pkl` pipeline |
| `LOCATIONS_PATH` | `app/models/locations.json` | Path to location JSON metadata |
| `CORS_ORIGINS` | `["http://localhost:5173"]` | Allowed CORS origins |

### **Frontend (`frontend/.env`)**
| Variable | Default Value | Description |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | `http://localhost:8000` | FastAPI backend URL |

---

## 🧪 Testing

Run backend tests using `pytest`:
```bash
cd backend
pytest -v
```

Build production bundle for frontend:
```bash
cd frontend
npm run build
```
