
class HybridBikeDemandPredictor:

    def __init__(self, rf_model):
        self.rf_model = rf_model

    # Generate predictions using the hybrid model
    def predict(self, X):

        # Generate Random Forest predictions
        predictions = self.rf_model.predict(X)

        # Apply the business rule internally
        non_operating = X['Functioning Day_No'].values == 1
        predictions[non_operating] = 0

        return predictions
