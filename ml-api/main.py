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
