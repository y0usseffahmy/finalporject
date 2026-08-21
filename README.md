# 🏠 Real Estate Price Estimation Engine

An end-to-end Machine Learning web application designed to estimate residential property prices across major Indian cities. The system leverages a Scikit-Learn regression pipeline served through a FastAPI REST API and features a modern React + TypeScript web interface.

---

## 📌 Quick Navigation
* [System Overview](#-system-overview)
* [Technical Architecture](#-technical-architecture)
* [Technology Stack](#-technology-stack)
* [Repository Layout](#-repository-layout)
* [Data Source & Setup](#-data-source--setup)
* [Model Performance & Evaluation](#-model-performance--evaluation)
* [Backend Service (FastAPI)](#-backend-service-fastapi)
* [Frontend Client (React + TS)](#-frontend-client-react--ts)
* [API Endpoints & Usage](#-api-endpoints--usage)
* [Configuration Variables](#-configuration-variables)
* [Validation & Testing](#-validation--testing)

---

## 🚀 System Overview

This project provides an end-to-end machine learning solution for housing market analysis:

* **Data Engineering & Modeling (`notebooks/`):** Jupyter Notebook handling text parsing (Lac/Cr conversions), feature scaling, outlier filtering, EDA, model comparisons (Linear Regression vs. Random Forest), and pipeline serialization (`house_price.pkl` & `locations.json`).
* **Microservice API (`backend/`):** High-performance FastAPI application serving model inference with startup model caching, Pydantic schema validation, and CORS handling.
* **Web Client (`frontend/`):** Single Page Application (SPA) built with React, Vite, and TypeScript. Includes interactive form inputs, dynamic location selection, and price formatting (e.g., ₹ 42.50 Lac / ₹ 1.40 Cr).

---

## 🏗️ Technical Architecture

