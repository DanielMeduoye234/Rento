import logging

from fastapi import APIRouter, HTTPException
from app.models.schemas import (
    ConciergeRequest, ConciergeResponse,
    TripPlanRequest, TripPlanResponse,
    SemanticSearchRequest, SemanticSearchResponse,
    SEOPartnerRequest, SEOPartnerResponse,
    ReviewSummaryRequest, ReviewSummaryResponse,
    SiteCheckRequest, SiteCheckResponse
)
from app.services.ai_engine import AIEngine

router = APIRouter()
logger = logging.getLogger(__name__)

@router.post("/concierge/chat", response_model=ConciergeResponse)
async def concierge_chat(request: ConciergeRequest):
    try:
        return AIEngine.generate_concierge_response(request)
    except Exception:
        logger.exception("Unable to generate concierge response")
        raise HTTPException(status_code=500, detail="Unable to generate concierge response.") from None

@router.post("/trip-builder/plan", response_model=TripPlanResponse)
async def plan_trip(request: TripPlanRequest):
    try:
        return AIEngine.generate_trip_plan(request)
    except Exception:
        logger.exception("Unable to generate trip plan")
        raise HTTPException(status_code=500, detail="Unable to generate trip plan.") from None

@router.post("/search/semantic", response_model=SemanticSearchResponse)
async def semantic_search(request: SemanticSearchRequest):
    try:
        return AIEngine.extract_search_filters(request)
    except Exception:
        logger.exception("Unable to process semantic search")
        raise HTTPException(status_code=500, detail="Unable to process semantic search.") from None

@router.post("/partner/seo-suggest", response_model=SEOPartnerResponse)
async def partner_seo_suggest(request: SEOPartnerRequest):
    return SEOPartnerResponse(
        suggested_description=f"Experience luxury in the heart of {request.location} with {request.title}. Featuring {', '.join(request.key_features)}.",
        seo_title=f"{request.title} — Luxury {request.category.title()} Pod in {request.location}",
        seo_meta_description=f"Book {request.title} delivered directly to your selected location in {request.location}. 3D interior configurator & instant availability.",
        target_keywords=[request.category, request.location, "3d rental", "escape pod", "glamping luxury"]
    )

@router.post("/reviews/summarize", response_model=ReviewSummaryResponse)
async def summarize_reviews(request: ReviewSummaryRequest):
    return ReviewSummaryResponse(
        overall_sentiment="Overwhelmingly Positive (4.96 / 5.0)",
        key_themes=["Punctual Delivery", "Immaculate Cleanliness", "Unrivaled Stargazing Views", "Cozy Climate Control"],
        pros=["100% transparent dome with panoramic sky view", "Effortless setup by RENTO technician", "Super comfortable queen suite"],
        guest_tips=["Bring a camera for astrophotography", "Set lighting to Aurora Mint for nocturnal ambiance"]
    )

@router.post("/site-check/analyze", response_model=SiteCheckResponse)
async def analyze_site(request: SiteCheckRequest):
    try:
        return AIEngine.analyze_site_photo(request)
    except Exception:
        logger.exception("Unable to analyze site")
        raise HTTPException(status_code=500, detail="Unable to analyze site.") from None
