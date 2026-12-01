
# Import required libraries
from fastapi import FastAPI, HTTPException
import joblib
import pandas as pd

# Create the FastAPI application
app = FastAPI(
    title="SmartRide AI",
    description="Bike-sharing demand forecasting API",
    version="1.0.0"
)

# Define the project model path
model_path = "models/smartride_hybrid_model.pkl"

# Load the saved Hybrid Model
hybrid_model = joblib.load(model_path)

# Retrieve the feature names used during model training
feature_columns = hybrid_model.rf_model.feature_names_in_.tolist()


# Define the root endpoint
@app.get("/")
def home():
    return {
        "message": "SmartRide AI ML Service is running!"
    }


# Define the bike demand prediction endpoint
@app.post("/predict")
def predict(input_data: dict[str, float]):

    # Check for missing features
    missing_features = set(feature_columns) - set(input_data.keys())

    # Check for unexpected features
    extra_features = set(input_data.keys()) - set(feature_columns)

    if missing_features or extra_features:
        raise HTTPException(
            status_code=400,
            detail={
                "missing_features": sorted(missing_features),
                "unexpected_features": sorted(extra_features)
            }
        )

    # Arrange input features in the correct training order
    input_df = pd.DataFrame(
        [input_data],
        columns=feature_columns
    )

    # Generate the bike demand prediction
    prediction = hybrid_model.predict(input_df)

    # Return the prediction
    return {
        "predicted_rentals": round(float(prediction[0]), 2)
    }
