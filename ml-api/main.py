import os
import joblib
import numpy as np
import pandas as pd
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(
    title="NEET Rank Predictor API",
    description="Predicts an all-India rank from a NEET score.",
    version="0.1.0",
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
# Schemas
# ---------------------------------------------------------------------------

class PredictRequest(BaseModel):
    score: int = Field(..., ge=0, le=720, description="NEET score (0–720)")


class PredictResponse(BaseModel):
    score: int
    predicted_rank: int
    confidence: str


# ---------------------------------------------------------------------------
# Placeholder rank formula
#
# NEET 2024 stats (approx):
#   ~24 lakh candidates, max score 720
#   A linear inversion gives a rough ballpark until the real ML model is ready.
#
#   rank ≈ MAX_CANDIDATES × (1 − score / MAX_SCORE) + 1
#   Clamped to [1, MAX_CANDIDATES].
# ---------------------------------------------------------------------------

MAX_SCORE = 720
MAX_CANDIDATES = 2_400_000


def placeholder_predict(score: int) -> int:
    rank = int(MAX_CANDIDATES * (1 - score / MAX_SCORE)) + 1
    return max(1, min(rank, MAX_CANDIDATES))


# ---------------------------------------------------------------------------
# ML Model — loaded once at startup from the sibling backend directory.
# The .pkl lives in backend/, while this API runs from ml-api/.
# Resolve the path relative to this file so it works in any working directory.
# ---------------------------------------------------------------------------

_MODEL_PATH = os.path.join(
    os.path.dirname(__file__), "..", "backend", "neet_rf_model.pkl"
)

_rf_model = None

def get_model():
    global _rf_model
    if _rf_model is None:
        if not os.path.exists(_MODEL_PATH):
            raise RuntimeError(
                f"Model file not found at: {_MODEL_PATH}. "
                "Run backend/train_model.py first."
            )
        _rf_model = joblib.load(_MODEL_PATH)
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
# ML request / response schemas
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


@app.post("/predict", response_model=PredictResponse)
def predict(body: PredictRequest):
    if body.score < 0 or body.score > MAX_SCORE:
        raise HTTPException(status_code=422, detail="Score must be between 0 and 720.")

    predicted_rank = placeholder_predict(body.score)

    # Rough confidence tier based on score range
    if body.score >= 650:
        confidence = "high"
    elif body.score >= 450:
        confidence = "medium"
    else:
        confidence = "low"

    return PredictResponse(
        score=body.score,
        predicted_rank=predicted_rank,
        confidence=confidence,
    )


@app.post("/predict-rank", response_model=RankPredictionResponse)
def predict_rank(body: RankPredictionRequest):
    """
    ML-powered rank predictor using the trained RandomForestRegressor.

    Accepts subject-wise scores and the target exam year.  Returns a clean
    integer All-India Rank derived from historical NTA anchor data (2023–2025).
    """
    # Resolve year context — fall back to 2026 defaults for unknown years
    ctx = YEAR_CONTEXT.get(body.target_year, DEFAULT_YEAR_CONTEXT)

    # Build a DataFrame matching the exact feature order used during training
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
