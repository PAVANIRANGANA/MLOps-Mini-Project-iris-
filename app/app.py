from flask import Flask, request, jsonify
import joblib
import numpy as np
import os

MODEL_PATH = os.environ.get('MODEL_PATH', 'model/iris_rf_pipeline.joblib')
model = None
VERSION = os.environ.get('APP_VERSION', '0.0.1')

app = Flask(__name__)

@app.before_first_request
def load_model():
    global model
    model = joblib.load(MODEL_PATH)

@app.route('/health')
def health():
    return jsonify({"status": "ok", "version": VERSION})

@app.route('/predict', methods=['POST'])
def predict():
    """
    Expects JSON: {"instances": [[...], [...]]}
    Returns predicted class index and class name.
    """
    data = request.get_json()
    if not data or 'instances' not in data:
        return jsonify({"error": "Request must contain 'instances' key with a list of feature lists."}), 400

    instances = np.array(data['instances'])
    preds = model.predict(instances)
    # if a pipeline, the model likely has .steps[0][1] etc. We'll include class names
    try:
        class_names = model.classes_.tolist()
    except Exception:
        class_names = None

    result = []
    for p in preds:
        item = {"predicted_class": int(p)}
        if class_names:
            item["predicted_label"] = class_names[int(p)]
        result.append(item)

    return jsonify({"predictions": result})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=int(os.environ.get('PORT', 8080)))
