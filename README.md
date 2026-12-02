# SmartRide AI – AI-Powered Bike-Sharing Demand Forecasting and Operational Insights System

## Project Overview

SmartRide AI is a machine learning-based application designed to analyse historical bike-sharing demand and predict hourly bicycle rental demand.

The system helps bike-sharing operators understand rental patterns, identify high-demand and low-demand periods, and make better operational planning decisions using historical data and machine learning predictions.

It combines a React-based dashboard, a Java Spring Boot backend, a Python FastAPI machine learning service, and a PostgreSQL database to provide an integrated bike-sharing demand forecasting application.

## Project Objectives

- Analyse historical bike rental demand.
- Identify demand patterns based on time, seasons, and weather conditions.
- Predict hourly bike rental demand using machine learning.
- Evaluate forecasting models using appropriate performance metrics.
- Provide operational insights based on predicted demand.
- Demonstrate an end-to-end integration of machine learning with a full-stack application.

## Main Features

### 1. Demand Analysis Dashboard

Visualise historical bike rental patterns through:

- Hourly demand analysis.
- Seasonal demand analysis.
- Daily demand patterns.
- Weekday and weekend comparisons.
- Weather-related demand patterns, including temperature, humidity, rainfall, and wind speed.

### 2. AI Demand Forecasting

Predict hourly bike rental demand using a hybrid forecasting approach.

**Models and approaches:**

- Moving Average – baseline forecasting approach.
- Random Forest Regression – main machine learning model.
- Hybrid Model – Random Forest predictions combined with a business rule for non-operating days.

**Hybrid business rule:**

When the selected day is a non-functioning day, the predicted rental demand is set to zero. Otherwise, the Random Forest model generates the prediction.

**Model evaluation metrics:**

- Mean Absolute Error (MAE)
- Root Mean Squared Error (RMSE)

### 3. Operational Insights

Provide demand-based operational insights, including:

- High-demand and low-demand periods.
- Seasonal demand patterns.
- Weather-related demand observations.
- Weekday and weekend demand comparisons.
- Recommendations to support bike availability planning.

These insights are based on overall hourly rental demand rather than individual station inventory.

### 4. Prediction History

- Store successful prediction records in PostgreSQL.
- View previously generated predictions.
- Display prediction timestamps and predicted rental counts.
- Refresh the prediction history.


## Dashboard Preview

### Overview
![SmartRide AI Overview](documentation/screenshots/overview.png)

### Demand Analysis
![Demand Analysis](documentation/screenshots/demand-analysis.png)

### AI Forecasting
![AI Forecasting](documentation/screenshots/ai-forecasting.png)

### Operational Insights
![Operational Insights](documentation/screenshots/operational-insights.png)

### Prediction History
![Prediction History](documentation/screenshots/prediction-history.png)


## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Styling | Tailwind CSS |
| Charts and Visualisation | Recharts |
| Main Backend | Java, Spring Boot |
| ML Service | Python, FastAPI |
| Database | PostgreSQL |
| Data Processing | Pandas, NumPy |
| Machine Learning | Scikit-learn |
| Model Persistence | Joblib |

## Dataset

**Dataset:** Seoul Bike Sharing Demand

**Source:** UCI Machine Learning Repository

**Original File:** `SeoulBikeData.csv`

**Number of Records:** 8,760 hourly observations

**Historical Coverage:** December 2017 – November 2018

**Target Variable:** `Rented Bike Count`

The dataset contains hourly bike rental counts along with relevant information such as:

- Hour
- Temperature
- Humidity
- Wind speed
- Visibility
- Dew point temperature
- Solar radiation
- Rainfall
- Snowfall
- Seasons
- Holidays
- Functioning day

**Dataset Link:** https://archive.ics.uci.edu/dataset/560/seoul+bike+sharing+demand

**License:** CC BY 4.0

### Download Instructions

The original dataset is not included in this repository.

To obtain the dataset:

1. Visit the UCI Machine Learning Repository link above.
2. Download the Seoul Bike Sharing Demand dataset.
3. Extract the downloaded files.
4. Place `SeoulBikeData.csv` inside:

`dataset/raw/SeoulBikeData.csv`

## Project Architecture

The application follows a three-layer application architecture with a separate machine learning service.

**Prediction workflow:**

React.js → Java Spring Boot → Python FastAPI → Hybrid ML Model

**Data storage workflow:**

Java Spring Boot → PostgreSQL

The React frontend sends prediction requests to the Spring Boot backend. Spring Boot communicates with the FastAPI machine learning service to obtain predictions.

The prediction results are then stored in PostgreSQL and returned to the frontend.


```mermaid
flowchart TD
    U["User"] --> FE["React.js Frontend"]

    FE -->|"Prediction Request"| BE["Java Spring Boot Backend"]

    BE -->|"Feature Data"| API["Python FastAPI ML Service"]

    subgraph ML["Hybrid Machine Learning Model"]
        RF["Random Forest Regressor"]
        RULE["Non-Operating Day Rule"]
        RF --> RULE
    end

    API --> RF
    RULE -->|"Predicted Bike Rentals"| API

    API -->|"Prediction Result"| BE

    BE -->|"Save Prediction and Input Data"| DB[("PostgreSQL Database")]

    FE -->|"Request Prediction History"| BE
    BE -->|"Retrieve History"| DB
    DB --> BE

    BE -->|"Prediction Results / History"| FE
```

## Model Evaluation

The forecasting approaches are evaluated using Mean Absolute Error (MAE) and Root Mean Squared Error (RMSE).

| Model | MAE | RMSE |
|---|---:|---:|
| Moving Average (Baseline) | 451.01 | 585.36 |
| Random Forest Regression | 221.45 | 320.36 |
| Hybrid Model | 206.22 | 313.18 |

Lower MAE and RMSE values indicate better prediction accuracy.

**Note:** The Moving Average baseline uses previous actual observations for its rolling one-step-ahead predictions, whereas the Random Forest and Hybrid models use input features. Therefore, the comparison should be interpreted with this evaluation difference in mind.

## What Makes SmartRide AI Different?

SmartRide AI combines machine learning predictions with a practical business rule to produce more realistic bike rental demand forecasts.

Key aspects of the approach:

- **Baseline Comparison:** Uses a Moving Average baseline to establish a reference point for evaluating the machine learning model.
- **Machine Learning:** Uses a Random Forest Regressor to learn relationships between weather conditions, time, and bike rental demand.
- **Business Rule Integration:** Automatically sets predicted demand to zero on non-functioning days, reflecting the fact that the bike rental service is not operating.
- **Hybrid Prediction:** Combines the Random Forest prediction with the operational rule to produce the final forecast.

This approach demonstrates how machine learning can be combined with real-world business logic to make predictions more practical and meaningful.



## Project Structure

```text
SmartRide-AI/
│
├── frontend/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   │
│   ├── src/
│   │   ├── assets/
│   │   │   ├── hero.png
│   │   │   ├── react.svg
│   │   │   └── vite.svg
│   │   │
│   │   ├── components/
│   │   │   └── Header.jsx
│   │   │
│   │   ├── layouts/
│   │   │   ├── DashboardLayout.jsx
│   │   │   └── Sidebar.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Overview.jsx
│   │   │   ├── DemandAnalysis.jsx
│   │   │   ├── AIForecasting.jsx
│   │   │   ├── OperationalInsights.jsx
│   │   │   └── PredictionHistory.jsx
│   │   │
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   └── package.json
│
├── backend/
│   ├── java-api/
│   │   └── src/
│   │       ├── main/
│   │       │   ├── java/com/smartride/javaapi/
│   │       │   │   ├── FastApiService.java
│   │       │   │   ├── HomeController.java
│   │       │   │   ├── JavaApiApplication.java
│   │       │   │   ├── Prediction.java
│   │       │   │   ├── PredictionController.java
│   │       │   │   └── PredictionRepository.java
│   │       │   │
│   │       │   └── resources/
│   │       │
│   │       └── test/
│   │           └── java/com/smartride/javaapi/
│   │               └── JavaApiApplicationTests.java
│   │
│   └── ml-service/
│       ├── main.py
│       ├── hybrid_model.py
│       └── requirements.txt
│
├── dataset/
│   ├── raw/
│   └── processed/
│
├── models/
│   ├── random_forest_model.pkl
│   └── smartride_hybrid_model.pkl
│
├── notebooks/
│   ├── 01_Dataset_Exploration.ipynb
│   ├── 02_Data_Analysis_and_Visualization.ipynb
│   ├── 03_Data_Preprocessing_and_Feature_Engineering.ipynb
│   ├── 04_Model_Training_and_Evaluation.ipynb
│   └── 05_Model_Testing_and_Prediction.ipynb
│
├── documentation/
│   ├── screenshots/
│   │   ├── overview.png
│   │   ├── demand-analysis.png
│   │   ├── ai-forecasting.png
│   │   ├── operational-insights.png
│   │   └── prediction-history.png
│   │
│   └── architecture-diagram.md
│
├── .gitignore
└── README.md
```
**Note:** The local `application.properties` file is not included in the GitHub repository because it contains local database configuration and credentials.

## Installation and Setup

### Prerequisites

Install the following software before running the application:

- Python 3.12
- Node.js and npm
- Java JDK 17
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/PularaNethuli/SmartRide-AI.git
cd SmartRide-AI
```

### 2. Set Up the Python ML Service

Create and activate a virtual environment:

```bash
python -m venv .venv
```

On Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

Install the Python dependencies:

```bash
pip install -r backend/ml-service/requirements.txt
```

Ensure the dataset and trained hybrid model are available in their expected locations.

Run the FastAPI service from the project root:

```bash
python -m uvicorn main:app --reload --app-dir backend/ml-service
```

The ML service runs at:

`http://localhost:8000`

FastAPI documentation:

`http://localhost:8000/docs`

### 3. Set Up the PostgreSQL Database

Create a PostgreSQL database named:

```sql
CREATE DATABASE smartride_db;
```

Configure the local database connection in:

`backend/java-api/src/main/resources/application.properties`

Example configuration:

```properties
spring.application.name=java-api

spring.datasource.url=jdbc:postgresql://localhost:5432/smartride_db
spring.datasource.username=postgres
spring.datasource.password=YOUR_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

Replace `YOUR_PASSWORD` with your local PostgreSQL password.

**Important:** Do not commit your local `application.properties` file or database credentials to GitHub.

### 4. Run the Java Spring Boot Backend

Open a terminal in:

`backend/java-api`

Run:

```powershell
.\mvnw.cmd spring-boot:run
```

The Spring Boot backend runs at:

`http://localhost:8080`

### 5. Run the React Frontend

Open another terminal in:

`frontend`

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The React frontend runs at:

`http://localhost:5173`

### 6. Access the Application

Open the frontend in your browser:

`http://localhost:5173`

Make sure PostgreSQL, FastAPI, and Spring Boot are running before using the application.

## API Endpoints

The Spring Boot backend provides the following main endpoints:

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/predict` | Generate and store a bike demand prediction |
| GET | `/api/history` | Retrieve prediction history |

The FastAPI machine learning service provides:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check ML service status |
| POST | `/predict` | Generate a prediction using the hybrid model |

## Project Limitations

- The system uses historical bike-sharing data rather than real-time rental information.
- The dataset represents overall hourly rental demand in Seoul.
- It does not contain individual station-level inventory information.
- Predictions outside the dataset's historical coverage may have uncertain accuracy.
- Operational recommendations are based on historical demand patterns and model predictions, not real-time bike availability.
- The application is currently designed for local development and demonstration, not production deployment.

## Project Status

The core SmartRide AI application has been implemented and tested locally.

- React frontend successfully connected to the Spring Boot backend.
- Spring Boot successfully communicates with the FastAPI ML service.
- Hybrid model predictions generated successfully.
- Prediction records successfully stored and retrieved from PostgreSQL.
- Dashboard pages and prediction history tested.

The project is currently intended for local development and demonstration.

## Documentation

- [System Architecture](documentation/architecture-diagram.md)
