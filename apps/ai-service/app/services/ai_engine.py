from app.models.schemas import (
    ConciergeRequest, ConciergeResponse, PodRecommendation,
    TripPlanRequest, TripPlanResponse, ItineraryDay,
    SemanticSearchRequest, SemanticSearchResponse,
    SEOPartnerRequest, SEOPartnerResponse,
    ReviewSummaryRequest, ReviewSummaryResponse,
    SiteCheckRequest, SiteCheckResponse
)

POD_INVENTORY = [
    {
        "slug": "aurora-one",
        "title": "Aurora One",
        "category": "stargazing",
        "capacity": 2,
        "price": 450,
        "features": ["360° Clear Dome", "Skyward Telescope", "Star-Chart Projector"],
        "location": "Aspen, Colorado"
    },
    {
        "slug": "solace-spa",
        "title": "Solace Spa",
        "category": "wellness",
        "capacity": 2,
        "price": 620,
        "features": ["Wood-Fired Sauna Deck", "Hydrotherapy Tub", "Aromatherapy Steam"],
        "location": "Lake Tahoe, California"
    },
    {
        "slug": "nomad-studio",
        "title": "Nomad Studio",
        "category": "creator",
        "capacity": 3,
        "price": 520,
        "features": ["Starlink Satellite WiFi", "Acoustic Soundproofing", "4K Cinema Monitor"],
        "location": "Moab, Utah"
    },
    {
        "slug": "orbit-office",
        "title": "Orbit Office",
        "category": "remote-work",
        "capacity": 4,
        "price": 580,
        "features": ["Dual 4K Workstations", "Ergonomic Seating", "Gigabit Satellite Link"],
        "location": "Jackson Hole, Wyoming"
    },
    {
        "slug": "vow-sphere",
        "title": "Vow Sphere",
        "category": "celebration",
        "capacity": 2,
        "price": 680,
        "features": ["Champagne Chiller", "Custom Floral Arch", "Surround Audio System"],
        "location": "Sedona, Arizona"
    },
    {
        "slug": "wildling-family",
        "title": "Wildling Family",
        "category": "family",
        "capacity": 4,
        "price": 490,
        "features": ["Bunk Pod Suite", "Nature Explorer Kit", "Campfire Ring & Grill"],
        "location": "Bar Harbor, Maine"
    }
]

class AIEngine:
    @staticmethod
    def generate_concierge_response(req: ConciergeRequest) -> ConciergeResponse:
        query = req.message.lower()
        
        # Grounding algorithm based on user intent
        if "stargaz" in query or "dome" in query or "night" in query or "astronomy" in query:
            recs = [
                PodRecommendation(
                    pod_slug="aurora-one",
                    title="Aurora One",
                    match_score=0.98,
                    reason="Features aviation-grade 360° clear dome canopy with automated Skyward Telescope.",
                    highlight_features=["360° Clear Dome", "Skyward Telescope", "Climate Heat Pump"]
                ),
                PodRecommendation(
                    pod_slug="vow-sphere",
                    title="Vow Sphere",
                    match_score=0.88,
                    reason="Romantic stargazing setting with plush king suite & atmospheric lighting.",
                    highlight_features=["Champagne Chiller", "Surround Audio"]
                )
            ]
            reply = "For stargazing and celestial viewing, I highly recommend Aurora One in Aspen. Its transparent aviation-acrylic dome offers uninterrupted views of the night sky with complete climate comfort."
        elif "spa" in query or "wellness" in query or "sauna" in query or "relax" in query:
            recs = [
                PodRecommendation(
                    pod_slug="solace-spa",
                    title="Solace Spa",
                    match_score=0.99,
                    reason="Includes red-cedar sauna deck, cold plunge, and hydrotherapy soak setup.",
                    highlight_features=["Wood-Fired Sauna Deck", "Hydrotherapy Tub", "Steam Lounge"]
                )
            ]
            reply = "If wellness and relaxation are your priority, Solace Spa at Lake Tahoe is the ultimate choice. It features a private cedar sauna deck delivered right to your chosen scenic spot."
        elif "work" in query or "office" in query or "team" in query or "wifi" in query:
            recs = [
                PodRecommendation(
                    pod_slug="orbit-office",
                    title="Orbit Office",
                    match_score=0.96,
                    reason="Equipped with dual 4K monitors, Starlink satellite link, and Herman Miller seating.",
                    highlight_features=["Dual 4K Workstations", "Gigabit Satellite Link", "Espresso Bar"]
                ),
                PodRecommendation(
                    pod_slug="nomad-studio",
                    title="Nomad Studio",
                    match_score=0.89,
                    reason="Ideal for digital creators with soundproofing and high-speed satellite link.",
                    highlight_features=["Starlink WiFi", "Acoustic Insulation"]
                )
            ]
            reply = "For remote work or executive retreats, Orbit Office gives you a high-tech sanctuary with dual 4K workstations and satellite connectivity amidst nature."
        else:
            recs = [
                PodRecommendation(
                    pod_slug="aurora-one",
                    title="Aurora One",
                    match_score=0.95,
                    reason="Top-rated 2-person stargazing dome in Aspen.",
                    highlight_features=["360° Clear Canopy", "Climate Controlled"]
                ),
                PodRecommendation(
                    pod_slug="solace-spa",
                    title="Solace Spa",
                    match_score=0.91,
                    reason="Nordic sauna deck micro-suite near Lake Tahoe.",
                    highlight_features=["Cedar Sauna Deck", "Hydrotherapy Tub"]
                ),
                PodRecommendation(
                    pod_slug="wildling-family",
                    title="Wildling Family",
                    match_score=0.87,
                    reason="4-person family wilderness adventure pod.",
                    highlight_features=["Bunk Pod Suite", "Campfire Ring"]
                )
            ]
            reply = "Welcome to RENTO! Here are our top featured escape pods. Tell me about your occasion, preferred location, or vibe, and I will find your perfect match."

        prompts = [
            "Show me stargazing pods under $500/night",
            "Plan a 3-day romantic anniversary retreat",
            "Which pods include satellite WiFi for remote work?",
            "What delivery zones are available near Lake Tahoe?"
        ]

        return ConciergeResponse(
            reply=reply,
            recommended_pods=recs,
            suggested_prompts=prompts,
            grounded_in_inventory=True
        )

    @staticmethod
    def generate_trip_plan(req: TripPlanRequest) -> TripPlanResponse:
        selected_pod = "aurora-one"
        if "wellness" in req.vibe.lower() or "spa" in req.vibe.lower():
            selected_pod = "solace-spa"
        elif "work" in req.vibe.lower():
            selected_pod = "orbit-office"

        recs = [
            PodRecommendation(
                pod_slug=selected_pod,
                title=selected_pod.replace("-", " ").title(),
                match_score=0.97,
                reason=f"Perfect match for your {req.occasion} with a {req.vibe} atmosphere in {req.location}.",
                highlight_features=["Custom delivery to site", "Pre-configured 3D interior", "Full logistics support"]
            )
        ]

        itinerary = [
            ItineraryDay(
                day=1,
                title="Delivery, Setup & Sunset Orientation",
                schedule=[
                    {"time": "14:00", "activity": "Delivery & Placement", "details": "RENTO logistics truck arrives on-site; automated hydraulic placement & 90-min setup."},
                    {"time": "16:00", "activity": "3D Smart Control Walkthrough", "details": "Host concierge demonstrates environmental controls, climate heat pump, and lighting presets."},
                    {"time": "19:30", "activity": "Sunset & Twilight Lounge", "details": "Enjoy welcome champagne lounge session as night sky canopy activates."}
                ]
            ),
            ItineraryDay(
                day=2,
                title="Immersive Experience & Stargazing Session",
                schedule=[
                    {"time": "08:30", "activity": "Sunrise Morning Coffee", "details": "360° panoramic view breakfast inside climate-controlled interior."},
                    {"time": "14:00", "activity": "Nature Excursion", "details": "Explore surrounding terrain with RENTO trail kit & GPS map."},
                    {"time": "21:00", "activity": "Celestial Stargazing Night", "details": "Calibrated telescope & star-chart projection mode with ambient aurora glow."}
                ]
            ),
            ItineraryDay(
                day=3,
                title="Morning Wellness & Smooth Collection",
                schedule=[
                    {"time": "09:00", "activity": "Morning Detox & Coffee", "details": "Final morning relaxation session."},
                    {"time": "11:00", "activity": "Automated Check-out & Pick-up", "details": "Logistics team performs 30-minute tear-down; zero site footprint left behind."}
                ]
            )
        ]

        summary = f"Custom {req.occasion} trip plan for {req.guests} guest(s) in {req.location}. Features RENTO premium mobile pod delivery with full white-glove setup."
        delivery_notes = "Site terrain verified feasible for standard delivery vehicle. All utilities and solar battery power included."

        return TripPlanResponse(
            summary=summary,
            recommended_pods=recs,
            itinerary=itinerary,
            delivery_notes=delivery_notes
        )

    @staticmethod
    def extract_search_filters(req: SemanticSearchRequest) -> SemanticSearchResponse:
        q = req.query.lower()
        cat = None
        if "stargaz" in q or "dome" in q: cat = "stargazing"
        elif "spa" in q or "sauna" in q: cat = "wellness"
        elif "work" in q or "office" in q: cat = "remote-work"
        elif "family" in q or "kids" in q: cat = "family"

        return SemanticSearchResponse(
            extracted_category=cat,
            extracted_min_guests=4 if "family" in q else 2,
            extracted_max_price=700,
            extracted_location="Colorado" if "aspen" in q else None,
            extracted_amenities=["wifi"] if "wifi" in q else [],
            ranked_pod_slugs=["aurora-one", "solace-spa", "orbit-office"]
        )

    @staticmethod
    def analyze_site_photo(req: SiteCheckRequest) -> SiteCheckResponse:
        feasible = req.slope_degrees <= 15.0 and req.overhead_clearance_meters >= 4.0 and req.has_vehicle_access
        score = 0.95 if feasible else 0.45

        recs = [
            "Ensure ground area is clear of loose gravel and large boulders.",
            "Maintain 2-meter clearance radius around pod footprint for deck deployment.",
            f"Confirm the final delivery position at {req.location_name} before dispatch."
        ]
        warnings = []
        equipment = ["Standard Hydraulic Rig", "Heavy Duty Leveling Blocks"]
        if req.slope_degrees > 12.0:
            warnings.append("Slope exceeds 12°: Leveling jack pads required during installation.")
        if req.overhead_clearance_meters < 4.0:
            warnings.append("Overhead clearance is below 4 meters: Choose a location without low branches or structures.")
        if not req.has_vehicle_access:
            warnings.append("No direct vehicle access: Compact tracked delivery robot needed ($150 fee).")
            equipment.append("Compact Tracked Delivery Robot")
        if req.terrain_type == "forest":
            recs.append("Prune low branches along the access route before delivery.")
        elif req.terrain_type == "lakeside":
            recs.append("Keep the pod footprint above the high-water mark and away from soft shoreline soil.")
        elif req.terrain_type == "desert":
            recs.append("Stabilize loose sand beneath the leveling pads before installation.")

        return SiteCheckResponse(
            feasible=feasible,
            feasibility_score=score,
            recommendations=recs,
            warnings=warnings,
            required_equipment=equipment
        )
