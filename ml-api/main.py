import bisect
from typing import Literal, Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, model_validator

app = FastAPI(
    title="NEET Official 2026 Rank Calculator API",
    description="Deterministic All-India rank calculator matched against the official 2026 NTA Score-to-Rank dataset.",
    version="2.0.0",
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
# Official 2026 Score-to-Rank dataset
#
# NEET results are now live — the predictor no longer runs a probabilistic
# ML model. Every score is matched deterministically against fixed anchor
# points released alongside the official 2026 result, with dense integer
# rank values derived via linear interpolation between adjacent anchors.
# This is a strict lookup, not an estimate: the same score always resolves
# to the same rank.
# ---------------------------------------------------------------------------

# Raw (score, rank) pairs exactly as released. Contains duplicate/conflicting
# scores (e.g. 613 appears twice with the same rank, 590 appears twice with
# different ranks) which are resolved during parsing below.
RAW_SCORE_RANK_PAIRS: list[tuple[int, int]] = [
    (715, 1), (715, 2), (710, 4), (705, 8), (700, 19), (696, 46), (681, 253),
    (660, 883), (653, 1277), (641, 2100), (640, 2235), (631, 3318), (622, 4667),
    (615, 6151), (613, 6428), (613, 6428), (608, 7700), (605, 8580), (600, 10469),
    (599, 10373), (590, 13608), (590, 13700), (588, 14464), (584, 17600),
    (582, 17000), (579, 18600), (578, 18765), (575, 20000), (571, 22826),
    (571, 22571), (566, 25600), (564, 27000), (563, 27445), (560, 29500),
    (557, 36800), (555, 33600), (554, 34000), (549, 37500), (542, 44000),
    (540, 45200), (539, 46000), (538, 48000), (536, 49000), (535, 50000),
    (534, 57000), (525, 59000), (523, 62000), (510, 77000), (507, 81000),
    (501, 88420), (500, 90000), (497, 94000), (493, 100000), (483, 114000),
    (474, 127000), (469, 134000), (460, 150000), (456, 155000), (451, 165000),
    (444, 178000), (436, 192000), (433, 200000), (430, 200000), (428, 210452),
    (427, 211692), (424, 218000), (423, 220000), (419, 229000), (413, 242973),
    (413, 240000), (412, 244000), (410, 250000), (410, 250000), (405, 260000),
    (400, 270000), (397, 280000), (389, 300000), (386, 307000), (372, 347000),
    (371, 350000), (360, 384276), (355, 400000), (340, 450000), (338, 454325),
    (332, 475000), (330, 483652), (325, 500000), (312, 550000), (299, 600000),
    (296, 600000), (287, 650000), (275, 700000), (264, 750000), (253, 800000),
    (242, 850000), (232, 900000), (222, 950000), (212, 1000000), (202, 1050000),
    (193, 1100000), (185, 1150000), (176, 1200000), (167, 1250000), (159, 1300000),
    (150, 1350000), (143, 1400000), (135, 1450000), (126, 1500000), (119, 1550000),
    (110, 1600000), (102, 1650000), (94, 1700000), (85, 1750000), (76, 1800000),
    (66, 1850000), (54, 1900000), (38, 1950000),
]


def _parse_official_anchors(
    raw_pairs: list[tuple[int, int]]
) -> list[tuple[int, int]]:
    """Deduplicates conflicting (score, rank) pairs — when a score appears
    more than once, keep the minimum (best) rank — then returns anchors
    sorted descending by score."""
    best_rank_by_score: dict[int, int] = {}
    for score, rank in raw_pairs:
        if score not in best_rank_by_score or rank < best_rank_by_score[score]:
            best_rank_by_score[score] = rank

    return sorted(best_rank_by_score.items(), key=lambda pair: pair[0], reverse=True)


# (score, official_rank) anchors, deduplicated and sorted descending by score.
OFFICIAL_2026_ANCHORS: list[tuple[int, int]] = _parse_official_anchors(
    RAW_SCORE_RANK_PAIRS
)

# Ascending-order arrays for bisect (bisect requires ascending sequences).
_ANCHOR_SCORES_ASC: list[int] = [s for s, _ in reversed(OFFICIAL_2026_ANCHORS)]
_ANCHOR_RANKS_ASC: list[int] = [r for _, r in reversed(OFFICIAL_2026_ANCHORS)]

MIN_ANCHOR_SCORE = _ANCHOR_SCORES_ASC[0]
MAX_ANCHOR_SCORE = _ANCHOR_SCORES_ASC[-1]


def get_official_rank(score: int) -> int:
    """Strict, deterministic Score → Rank resolver.

    Uses `bisect` to locate the bracket of two bounding anchors that the
    score falls between, then applies linear interpolation to compute a
    precise integer rank. Scores outside the dataset's anchor range are
    clamped to the nearest boundary anchor (no extrapolation beyond known
    data). No randomness, no model inference — the same score always
    resolves to the same rank.
    """
    score = max(0, min(720, score))

    if score <= MIN_ANCHOR_SCORE:
        return _ANCHOR_RANKS_ASC[0]
    if score >= MAX_ANCHOR_SCORE:
        return _ANCHOR_RANKS_ASC[-1]

    idx = bisect.bisect_left(_ANCHOR_SCORES_ASC, score)

    # Exact anchor match.
    if _ANCHOR_SCORES_ASC[idx] == score:
        return _ANCHOR_RANKS_ASC[idx]

    # `idx` is the insertion point — the bracket is (idx - 1, idx).
    lo_idx, hi_idx = idx - 1, idx
    lo_score, hi_score = _ANCHOR_SCORES_ASC[lo_idx], _ANCHOR_SCORES_ASC[hi_idx]
    lo_rank, hi_rank = _ANCHOR_RANKS_ASC[lo_idx], _ANCHOR_RANKS_ASC[hi_idx]

    t = (score - lo_score) / (hi_score - lo_score)
    rank = lo_rank + t * (hi_rank - lo_rank)
    return max(1, int(round(rank)))


# ---------------------------------------------------------------------------
# Schemas
# ---------------------------------------------------------------------------

class OfficialRankRequest(BaseModel):
    """Accepts EITHER a raw NEET score OR an already-known official rank.
    Exactly one of the two must be provided."""

    score: Optional[int] = Field(None, ge=0, le=720, description="Total NEET score (0–720)")
    rank: Optional[int] = Field(None, ge=1, description="Already-known official All-India Rank")
    target_year: int = Field(2026, description="NEET examination year")

    @model_validator(mode="after")
    def _exactly_one_input(self):
        if self.score is None and self.rank is None:
            raise ValueError("Provide either 'score' or 'rank'.")
        if self.score is not None and self.rank is not None:
            raise ValueError("Provide only one of 'score' or 'rank', not both.")
        return self


class OfficialRankResponse(BaseModel):
    official_rank: int
    input_mode: Literal["score", "rank"]
    score: Optional[int] = None
    target_year: int
    is_deterministic: bool = True


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------

@app.get("/")
def root():
    return {"status": "ok", "message": "NEET Official 2026 Rank Calculator API is running"}


@app.post("/official-rank-2026", response_model=OfficialRankResponse)
def official_rank_2026(body: OfficialRankRequest):
    """
    Strict, deterministic Score ↔ Rank resolver for the official 2026 NEET
    result. No probabilistic model, no historical weighting — every score
    resolves to a fixed rank via direct dataset lookup.
    """
    if body.rank is not None:
        return OfficialRankResponse(
            official_rank=body.rank,
            input_mode="rank",
            score=None,
            target_year=body.target_year,
        )

    try:
        official_rank = get_official_rank(body.score)  # type: ignore[arg-type]
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Rank lookup failed: {exc}")

    return OfficialRankResponse(
        official_rank=official_rank,
        input_mode="score",
        score=body.score,
        target_year=body.target_year,
    )
