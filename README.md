# 🌸 Iris Intelligence Lab — MLOps Mini Project

![Python](https://img.shields.io/badge/Python-3.10+-blue.svg)
![Framework](https://img.shields.io/badge/Framework-FastAPI%2FFlask-green.svg)
![Model](https://img.shields.io/badge/Model-RandomForest-yellow.svg)
![Status](https://img.shields.io/badge/Build-Passing-brightgreen.svg)
![License](https://img.shields.io/badge/License-MIT-purple.svg)
![Deployment](https://img.shields.io/badge/Deployed-Live-success.svg)

A production-style **MLOps pipeline** for real-time Iris flower classification, featuring:

- Automated **training pipeline**
- **Model registry** and versioning
- **Build & deployment pipelines**
- **Containerized inference server**
- Interactive **UI for real-time predictions**

---

## 📁 Project Structure

📦 **MLOps-Mini-Project-iris**


├── 🧠 **app/** — Application entrypoints  
├── 🧪 **train/** — Model training pipeline  
├── ⚡ **server/** — FastAPI/Flask inference backend  
├── 🎨 **client/** — UI/Frontend components  
├── 🔧 **shared/** — Reusable helpers & preprocessing  
├── 🛠 **script/** — Automation scripts  
├── 📁 **attached_assets/** — Model artifacts & metadata  
├── 📄 requirements.txt  
├── 📄 .gitignore  
└── 📄 README.md  


---

## 🧠 System Architecture

A modern MLOps pipeline powering training, registry, deployment, and real-time inference.


             ┌─────────────────────────┐
             │       Data Source       │
             │   (Iris Measurements)   │
             └─────────────┬───────────┘
                           ▼
             ┌─────────────────────────┐
             │        Training         │
             │  • Load Iris dataset    │
             │  • Preprocess data      │
             │  • Train ML model       │
             └─────────────┬───────────┘
                           ▼
             ┌─────────────────────────┐
             │      Model Registry     │
             │  • Versioned artifacts  │
             │  • Metadata + logs      │
             └─────────────┬───────────┘
                           ▼
             ┌─────────────────────────┐
             │       Deployment        │
             │  • CI/CD automation     │
             │  • Dockerized server    │
             └─────────────┬───────────┘
                           ▼
             ┌─────────────────────────┐
             │       API Server        │
             │  • FastAPI / Flask      │
             │  • Real-time inference  │
             └─────────────┬───────────┘
                           ▼
             ┌─────────────────────────┐
             │     Interactive UI      │
             │  • Slider Playground    │
             │  • Live predictions     │
             └─────────────────────────┘


---

# 🖥️ Application UI (Screenshots)

The following UI images show the **interactive prediction dashboard** created for this project.

### 🌼 **Home Dashboard & Input Playground**
<img width="1919" height="727" alt="image" src="https://github.com/user-attachments/assets/03e76800-939c-4a96-a60c-092c916c0ca7" />


### 🔍 **Prediction Output, Class Probabilities & Logs**
<img width="1145" height="781" alt="image" src="https://github.com/user-attachments/assets/7e535f8d-67b5-449c-bbb1-0a1dd56b0c6a" />


---

# 🚀 Getting Started

## 📌 1. Install Dependencies
 pip install -r requirements.txt

## 📌 2. Train the Model
 python train/train_model.py

## 3. Start the Inference Server
 python server/app.py

## 4. Use the API for Predictions
curl -X POST http://localhost:8000/predict \
     -H "Content-Type: application/json" \
     -d '{"instances": [[5.1, 3.5, 1.4, 0.2]]}'

 **Expected Response:**
 
  {
  
  "class": "setosa",
  
  "confidence": 0.98,
  
  "latency_ms": 45
  
}

---

## ✨ Features
**🔹 Model Training Pipeline**

     1.Automated preprocessing

     2.Train/validation split

     3.Random Forest classifier

     4.Metrics & logs stored
##
**🔹 Model Registry**

     1.Stores .joblib artifacts

     2.Version number + metadata

     3.Supports rollback
##
**🔹 Real-Time Inference Server**

     1.FastAPI / Flask

     2.JSON → prediction output

     3.Latency < 80ms
##
**🔹 Interactive UI**

     1.Slider-based feature playground

     2.Real-time predictions

     3.Probability graph

     4.System logs panel
##
## 🔄 CI/CD Workflow

| 🔧 Step | 📌 Description |
|--------|----------------|
| ✔️ **Train** | Train & version the model |
| ✔️ **Build** | Build Docker container |
| ✔️ **Push** | Push image to registry |
| ✔️ **Deploy** | Deploy to Render / Docker |
| ✔️ **Test** | Run smoke tests & health checks |

---

## 🧩 How It Works (Pipeline Summary)

1️⃣ User adjusts parameters in the UI

2️⃣ Request sent → API Server

3️⃣ Latest model loaded from registry

4️⃣ Model predicts species

5️⃣ UI displays:

     🌸 Predicted species

     📊 Confidence score

     ⚡ Latency

     📜 Logs

   ---

## 🌟 Future Enhancements
**🚀 Advanced MLOps**

     1.MLflow experiment tracking

     2.Kubeflow Pipelines
##
**📈 Monitoring**

     1.Prometheus latency & drift metrics
##
**🔬 Model Improvements**

     1.A/B testing

     2.Model drift detection

     ---
 ## 🤝 Contributing

**Feel free to open issues or submit PRs.**

**Contributions are always welcome!** 

  





