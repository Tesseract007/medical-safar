import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import r2_score
import joblib

# ── 1. Load dataset ───────────────────────────────────────────────────────────
print("Loading dataset...")
df = pd.read_csv("neet_historical_data.csv")
print(f"   Rows loaded: {len(df):,}")

# ── 2. Separate features and target ──────────────────────────────────────────
FEATURES = [
    "Year",
    "Total_Score",
    "Biology_Score",
    "Chemistry_Score",
    "Physics_Score",
    "Total_Applicants",
    "Difficulty_Proxy",
]
TARGET = "All_India_Rank"

X = df[FEATURES]
y = df[TARGET]

print(f"   Features : {FEATURES}")
print(f"   Target   : {TARGET}")

# ── 3. Initialise model ───────────────────────────────────────────────────────
print("\nInitialising RandomForestRegressor (n_estimators=100, random_state=42)...")
model = RandomForestRegressor(n_estimators=100, random_state=42, n_jobs=-1)

# ── 4. Train on the full dataset ──────────────────────────────────────────────
print("Training model on full dataset — this may take a few seconds...")
model.fit(X, y)

# ── 5. Save model to disk ─────────────────────────────────────────────────────
# Save next to train_model.py (backend/) AND into ml-api/ so Render's
# ml-api service can find it via the _MODEL_CANDIDATES lookup in main.py.
import os as _os

_here = _os.path.dirname(_os.path.abspath(__file__))
output_paths = [
    _os.path.join(_here, "neet_rf_model.pkl"),                   # backend/
    _os.path.join(_here, "..", "ml-api", "neet_rf_model.pkl"),   # ml-api/
]

for output_path in output_paths:
    joblib.dump(model, output_path)
    print(f"\nModel saved to: {output_path}")

# ── 6. Validate with in-sample R² score ──────────────────────────────────────
y_pred = model.predict(X)
r2 = r2_score(y, y_pred)
print(f"Training R² score : {r2:.6f}  (1.000 = perfect fit on training data)")
print("\nDone. Training complete. Model is ready for production use.")
