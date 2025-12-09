# app/app.py
from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
import os

MODEL_PATH = os.environ.get('MODEL_PATH', 'model/iris_rf_pipeline.joblib')
VERSION = os.environ.get('APP_VERSION', '1.0.0')

app = Flask(__name__)
CORS(app)

# Load model at startup
model = None
try:
    model = joblib.load(MODEL_PATH)
    print(f"Model loaded from {MODEL_PATH}")
except Exception as e:
    print(f"Error loading model: {e}")
    model = None

@app.route('/health')
def health():
    return jsonify({
        "status": "ok" if model else "error",
        "version": VERSION,
        "model_loaded": model is not None
    })

@app.route('/predict', methods=['POST'])
def predict():
    """
    Expects JSON: {"instances": [[sepal_length, sepal_width, petal_length, petal_width]]}
    Returns predicted class index, class name, and probabilities.
    """
    if model is None:
        return jsonify({"error": "Model not loaded"}), 500
        
    data = request.get_json()
    if not data or 'instances' not in data:
        return jsonify({
            "error": "Request must contain 'instances' key with a list of feature lists."
        }), 400

    try:
        instances = np.array(data['instances'])
        predictions = model.predict(instances)
        probabilities = model.predict_proba(instances)
        
        # Class names mapping
        class_names = ['setosa', 'versicolor', 'virginica']
        
        results = []
        for pred, probs in zip(predictions, probabilities):
            results.append({
                "predicted_class": int(pred),
                "predicted_label": class_names[int(pred)],
                "confidence": float(np.max(probs)),
                "probabilities": {
                    "setosa": float(probs[0]),
                    "versicolor": float(probs[1]),
                    "virginica": float(probs[2])
                }
            })

        return jsonify({"predictions": results})
    
    except Exception as e:
        return jsonify({"error": str(e)}), 400

if __name__ == '__main__':
    port = int(os.environ.get('FLASK_PORT', 8080))
    print(f"Starting Flask server on port {port}...")
    app.run(host='0.0.0.0', port=port, debug=False)
