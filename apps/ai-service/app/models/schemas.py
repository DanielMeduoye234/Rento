from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any

class ConciergeRequest(BaseModel):
    message: str
    user_context: Optional[Dict[str, Any]] = None

class PodRecommendation(BaseModel):
    pod_slug: str
    title: str
    match_score: float
    reason: str
    highlight_features: List[str]

class ConciergeResponse(BaseModel):
    reply: str
    recommended_pods: List[PodRecommendation]
    suggested_prompts: List[str]
    grounded_in_inventory: bool = True

class TripPlanRequest(BaseModel):
    occasion: str
    vibe: str
    location: str
    dates: Dict[str, str] # {"start": "YYYY-MM-DD", "end": "YYYY-MM-DD"}
    guests: int
    budget: str
    accessibility_needed: bool = False
    preferred_add_ons: List[str] = []

class ItineraryDay(BaseModel):
    day: int
    title: str
    schedule: List[Dict[str, str]]

class TripPlanResponse(BaseModel):
    summary: str
    recommended_pods: List[PodRecommendation]
    itinerary: List[ItineraryDay]
    delivery_notes: str

class SemanticSearchRequest(BaseModel):
    query: str

class SemanticSearchResponse(BaseModel):
    extracted_category: Optional[str]
    extracted_min_guests: Optional[int]
    extracted_max_price: Optional[int]
    extracted_location: Optional[str]
    extracted_amenities: List[str]
    ranked_pod_slugs: List[str]

class SEOPartnerRequest(BaseModel):
    title: str
    category: str
    key_features: List[str]
    location: str

class SEOPartnerResponse(BaseModel):
    suggested_description: str
    seo_title: str
    seo_meta_description: str
    target_keywords: List[str]

class ReviewSummaryRequest(BaseModel):
    pod_slug: str
    reviews: List[Dict[str, Any]]

class ReviewSummaryResponse(BaseModel):
    overall_sentiment: str # 'Overwhelmingly Positive' | 'Very Good'
    key_themes: List[str]
    pros: List[str]
    guest_tips: List[str]

class SiteCheckRequest(BaseModel):
    location_name: str
    terrain_type: str # 'mountain' | 'forest' | 'lakeside' | 'desert' | 'backyard'
    has_vehicle_access: bool
    slope_degrees: float
    overhead_clearance_meters: float

class SiteCheckResponse(BaseModel):
    feasible: bool
    feasibility_score: float
    recommendations: List[str]
    warnings: List[str]
    required_equipment: List[str]
    disclaimer: str = "Automated AI estimate only. Does not replace professional physical site inspection."
