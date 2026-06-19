import os
import joblib
import numpy as np
import pandas as pd
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(
    title="NEET Rank Predictor API",
    description="ML-powered all-India rank predictor for NEET aspirants.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://medicalsafar.com",          # Custom domain
        "https://www.medicalsafar.com",      # www variant
        "https://medical-safar.vercel.app",  # Vercel deployment URL
        "http://localhost:3000",              # Next.js dev server
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------------------------------------------------------------
# ML Model — resolved with two candidate paths so it works both locally
# (where the .pkl lives in backend/) and on Render (where train_model.py
# saves it next to main.py inside the ml-api service root).
# ---------------------------------------------------------------------------

_HERE = os.path.dirname(os.path.abspath(__file__))

_MODEL_CANDIDATES = [
    os.path.join(_HERE, "neet_rf_model.pkl"),            # Render: saved in ml-api/
    os.path.join(_HERE, "..", "backend", "neet_rf_model.pkl"),  # local dev
]

_rf_model = None


def get_model():
    global _rf_model
    if _rf_model is None:
        model_path = next((p for p in _MODEL_CANDIDATES if os.path.exists(p)), None)
        if model_path is None:
            raise RuntimeError(
                "neet_rf_model.pkl not found. "
                "Run: python generate_data.py && python train_model.py"
            )
        _rf_model = joblib.load(model_path)
    return _rf_model


# ---------------------------------------------------------------------------
# Year context — macro features used during training.
# 2026 uses projected values as the default for future predictions.
# ---------------------------------------------------------------------------

YEAR_CONTEXT: dict[int, dict] = {
    2023: {"applicants": 2_087_000, "difficulty_proxy": 720},
    2024: {"applicants": 2_406_000, "difficulty_proxy": 720},
    2025: {"applicants": 2_276_000, "difficulty_proxy": 686},
    2026: {"applicants": 2_500_000, "difficulty_proxy": 712},  # Projected
}

DEFAULT_YEAR_CONTEXT = YEAR_CONTEXT[2026]


# ---------------------------------------------------------------------------
# Schemas
# ---------------------------------------------------------------------------

class RankPredictionRequest(BaseModel):
    total_score: int = Field(..., ge=0, le=720, description="Total NEET score (0–720)")
    biology_score: int = Field(..., ge=0, le=360, description="Biology marks")
    chemistry_score: int = Field(..., ge=0, le=180, description="Chemistry marks")
    physics_score: int = Field(..., ge=0, le=180, description="Physics marks")
    target_year: int = Field(2026, description="NEET examination year for context")


class RankPredictionResponse(BaseModel):
    predicted_rank: int
    target_year: int
    total_score: int


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------

@app.get("/")
def root():
    return {"status": "ok", "message": "NEET Rank Predictor API is running"}


@app.post("/predict-rank", response_model=RankPredictionResponse)
def predict_rank(body: RankPredictionRequest):
    """
    ML-powered rank predictor using the trained RandomForestRegressor.

    Accepts subject-wise scores and the target exam year. Returns a clean
    integer All-India Rank derived from historical NTA anchor data (2023–2025)
    with index-based rank compression to eliminate ghost density.
    """
    ctx = YEAR_CONTEXT.get(body.target_year, DEFAULT_YEAR_CONTEXT)

    features = pd.DataFrame(
        [[
            body.target_year,
            body.total_score,
            body.biology_score,
            body.chemistry_score,
            body.physics_score,
            ctx["applicants"],
            ctx["difficulty_proxy"],
        ]],
        columns=[
            "Year",
            "Total_Score",
            "Biology_Score",
            "Chemistry_Score",
            "Physics_Score",
            "Total_Applicants",
            "Difficulty_Proxy",
        ],
    )

    try:
        model = get_model()
        raw_rank = float(model.predict(features)[0])
        final_rank = max(1, int(round(raw_rank)))
    except RuntimeError as exc:
        raise HTTPException(status_code=503, detail=str(exc))
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {exc}")

    return RankPredictionResponse(
        predicted_rank=final_rank,
        target_year=body.target_year,
        total_score=body.total_score,
    )
