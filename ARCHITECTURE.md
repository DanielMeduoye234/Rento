# System Architecture Document — RENTO

## 1. System Topology & Data Flow

```mermaid
graph TD
    Client[Angular 19 Frontend Web App] -->|Queries / Mutations| Convex[Convex Backend & State Machine]
    Client -->|HTTP REST / Pydantic| FastAPI[Python FastAPI AI Microservice]
    FastAPI -->|Inventory Validation| Convex
    Client -->|Three.js Canvas| WebGL[WebGL 3D Engine / 2D Fallback]
```

## 2. Booking State Machine Transitions

```mermaid
stateDiagram-v2
    [*] --> draft
    draft --> held: Create 15-min Temporary Hold
    held --> payment_pending: Enter Checkout Form
    payment_pending --> confirmed: Payment Succeeded
    confirmed --> preparation: Partner Logistics Assigned
    preparation --> dispatched: Rig In Transit
    dispatched --> setup: 90-min Site Installation
    setup --> active: Guest Stay Active
    active --> collection: Pickup Scheduled
    collection --> completed: Pod Recovered & Site Pristine
    held --> cancelled: Hold Expired / Cancelled
```

## 3. Server-Authoritative Pricing Engine
All quotes are calculated server-side to prevent price tampering:
- Base Nightly Rate x Nights
- White-glove site delivery fee (distance based)
- Setup & calibration fee
- Cleaning & sanitation fee
- Add-ons (Skyward Telescope, Star-Chart Projector, Finnish Sauna Deck)
- Platform fee (8%) & Tax (10%)
- Security deposit holding
