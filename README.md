# Business Intelligence & Expansion Decision Simulator

[![FastAPI](https://img.shields.io/badge/FastAPI-0.115+-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![Python](https://img.shields.io/badge/Python-3.11+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![NumPy](https://img.shields.io/badge/NumPy-2.1+-013243?style=for-the-badge&logo=numpy&logoColor=white)](https://numpy.org/)
[![React](https://img.shields.io/badge/React-18.3+-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4+-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)

A quantitative **Strategic Business Intelligence & Market Expansion Simulator** that fuses consumer cohort lifetime value (LTV), price elasticity forecasting, and Monte Carlo pro-forma expansion modeling.

---

## 📸 Working System Preview

![Business Expansion Simulator & Multi-Scenario DCF Matrix](docs/screenshots/dashboard.png)

## 📊 Kaggle & Production Market Expansion Datasets

The platform is pre-loaded with consumer demand and expansion benchmarks modeled after Kaggle Market Expansion & Telco/Retail Churn datasets:
- [`kaggle_business_expansion_simulation_benchmark.csv`](data/kaggle_business_expansion_simulation_benchmark.csv): Real metro expansion profiles (Austin, Raleigh-Durham, Denver, Phoenix, Miami), addressable customer population, competitor density scales (1–5), CAPEX/OPEX structures, P10/P50/P90 pro-forma revenues, break-even months, 3-year ROI %, and Go/No-Go investment recommendations.

---

## 🌟 Standout Feature: Business Expansion Decision Simulator

Executive teams evaluating entry into new geographic cities, products, or territories require quantitative forecasting that blends demand, pricing power, competition, and capital outlays.

**The Decision Simulator delivers full pro-forma modeling:**
- **Dynamic Decision Variables**: Tweak addressable population, competitor density index (1-5), retail unit pricing, unit COGS, initial setup CAPEX, and monthly fixed OPEX.
- **Multi-Scenario Comparison (P10 / P50 / P90)**: Side-by-side financial returns across **Conservative**, **Base Case**, and **Aggressive** market scenarios.
- **Payback & ROI Horizon**: Calculates exact break-even month horizons and cumulative 3-year return on capital investment (ROI %).
- **Strategic Verdict & Risk Advisory**: Emits actionable Go / No-Go recommendations with flagged sensitivities on competitive saturation and margin compression.

---

## 🏗️ Architecture

```
                                  ┌──────────────────────────────┐
                                  │   React 18 + Tailwind UI     │
                                  │  - Variable Sliders Panel    │
                                  │  - P10/P50/P90 Matrix View   │
                                  │  - Customer Cohort LTV Lab   │
                                  │  - Price Elasticity Curve    │
                                  └──────────────┬───────────────┘
                                                 │ HTTP / JSON
                                                 ▼
                                  ┌──────────────────────────────┐
                                  │     FastAPI REST Gateway     │
                                  │   (/api/v1/decision-sim/*)   │
                                  └──────────────┬───────────────┘
                                                 │
                   ┌─────────────────────────────┼─────────────────────────────┐
                   ▼                             ▼                             ▼
       ┌──────────────────────┐      ┌──────────────────────┐      ┌──────────────────────┐
       │  Pro-Forma Simulator │      │   Customer Retention │      │   Price Intelligence │
       │  - DCF Payback Calc  │      │  - RFM Cohorts       │      │  - Elasticity Coeff  │
       │  - P10/P50/P90 Matrix│      │  - LTV / CAC Ratios  │      │  - Revenue Peak Price│
       └──────────────────────┘      └──────────────────────┘      └──────────────────────┘
```

---

## 🚀 Quickstart

### Option 1: Docker Compose (Recommended)
```bash
git clone https://github.com/Prasunnandi/business-decision-simulator.git
cd business-decision-simulator
docker-compose up --build
```
- Frontend UI: `http://localhost:3000`
- API Backend OpenAPI Docs: `http://localhost:8000/docs`

### Option 2: Local Development

#### 1. Backend (FastAPI)
```bash
cd backend
python -m venv venv
# Windows:
.\venv\Scripts\activate
# Linux/macOS:
# source venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

#### 2. Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```

---

## 📡 REST API Reference

| Endpoint | Method | Description |
| :--- | :---: | :--- |
| `/api/v1/decision-simulator/simulate-expansion` | `POST` | **Standout Feature**: Run multi-scenario expansion simulation with payback period & 3-year ROI |
| `/api/v1/decision-simulator/customer-segments` | `GET` | Retrieve RFM customer cohorts, repeat purchase rate %, and LTV |
| `/api/v1/decision-simulator/price-elasticity` | `GET` | Query demand sensitivity curve, elasticity coefficient, and optimal profit price |

---

## 📜 License
Distributed under the MIT License.
