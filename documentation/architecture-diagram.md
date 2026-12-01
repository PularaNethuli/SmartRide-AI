
# SmartRide AI - System Architecture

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
