import joblib
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import classification_report
import os

MODEL_DIR = os.environ.get("MODEL_DIR", "../app/model")
os.makedirs(MODEL_DIR, exist_ok=True)

def main():
    iris = load_iris()
    X, y = iris.data, iris.target
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    pipe = Pipeline([
        ("scaler", StandardScaler()),
        ("clf", RandomForestClassifier(n_estimators=100, random_state=42))
    ])

    pipe.fit(X_train, y_train)
    preds = pipe.predict(X_test)

    print("Classification report:\n", classification_report(y_test, preds))

    model_path = os.path.join(MODEL_DIR, "iris_rf_pipeline.joblib")
    joblib.dump(pipe, model_path)
    print(f"Saved model to {model_path}")

if __name__ == '__main__':
    main()
