# RENTO — Room-first property tours and booking

> **"Walk in before you check in."**

RENTO is a room-first short-stay property platform. Guests can follow a four-stop arrival journey, open a full room-to-room tour, understand how each space connects, and continue into booking. Real property photography remains visible beneath an optional Three.js navigation layer, with a complete non-WebGL and reduced-motion path.

---

## 🌟 Key Technical Features

- **Angular 19+ Modern Frontend**: Built with standalone components, Angular Signals (`signal`, `computed`), typed reactive forms, modern `@if`/`@for` control flow, and Angular CDK.
- **Three.js 3D Engine & Fallbacks**:
  - Scroll-driven day-to-night sun rotation floating over procedural terrain.
  - Interactive 3D fleet gallery cards with hover tilt & volumetric lighting.
  - Full-screen 3D Product Configurator with material swaps (Obsidian, Cedar, Titanium, Smoked Glass), interior packages, lighting presets, and modular add-ons.
  - Virtual 3D guided walkthrough with camera paths & mini-map.
  - Interactive 3D Customer Trip Pass / Memory Orb.
  - 3D Partner Digital Twin telemetry & maintenance heatmap.
  - Accessible WebGL 2D fallback mode when hardware acceleration is unavailable or reduced motion is enabled.
- **Convex Source of Truth Backend**: Schema definition, real-time sync, 15-minute temporary checkout hold timer, server-authoritative pricing engine, and state machine transitions.
- **Python FastAPI AI Microservice**: Conversational AI Concierge, multi-step Trip Planner wizard, natural language filter extraction, SEO suggestions, and site-photo checklist analysis.
- **Role-Based Workflows**: Pre-configured demo accounts for **Guest**, **Customer**, **Partner/Host**, and **Admin**.

---

## 🛠️ Repository Architecture & Structure

```text
Rento/
├── apps/
│   ├── web/                  # Angular 19 Frontend App (Three.js, Signals, Tailwind CSS)
│   └── ai-service/           # Python FastAPI AI Microservice (Pydantic, Pytest)
├── convex/                   # Convex Backend (Schema, Queries, Mutations, Holds, State Machine)
├── packages/
│   └── shared/               # Shared TypeScript Contracts & Pricing Engine
├── e2e/                      # Playwright End-to-End Test Suite
├── README.md                 # Setup, architecture & deployment guide
├── ARCHITECTURE.md           # System design & data flow document
├── DECISIONS.md              # Architecture decision records (ADRs)
├── SECURITY.md               # Security & authentication model
├── PORTFOLIO_CASE_STUDY.md   # Recruiter & technical case study
└── ATTRIBUTIONS.md           # Licensing & asset attributions
```

---

## 🚀 Quick Start & Local Setup

### Prerequisites
- **Node.js**: v22.17+
- **Python**: v3.11+
- **npm**: v11.6+

### 1. Install Workspace Dependencies & Build Shared Package
```bash
# Install dependencies
npm install

# Build shared package
npm run build:shared
```

### 2. Run Python AI Microservice Tests
```bash
# Run pytest inside ai-service
cd apps/ai-service
python -m pytest tests
```

### 3. Start Development Services
```bash
# Terminal 1: Start Angular Web Frontend (http://localhost:4200)
npm run dev:web

# Terminal 2: Start Python AI Microservice (http://localhost:8000)
npm run dev:ai
```

### 4. Deploy on Vercel

Deploy `apps/ai-service` and `apps/web` as separate Vercel projects, each with its **Root Directory** set to that folder. Set these environment variables in Vercel Project Settings:

- Backend: `CORS_ORIGINS=https://your-rento-web.vercel.app`
- Frontend: `RENTO_AI_API_URL=https://your-rento-ai-api.vercel.app`

The checked-in `vercel.json` files configure the API routing and Angular single-page-app fallback. Local and deployment variable templates are available in `.env.example`, `apps/web/.env.example`, and `apps/ai-service/.env.example`.

---

## 🔑 Demo Accounts & Role Switcher

You can easily switch roles using the role dropdown in the top navigation bar:
- **Guest**: `guest@rento.pod` — Browse fleet, inspect 3D configurator, use AI concierge.
- **Customer**: `customer@rento.pod` — Book, pay test-mode checkout, view 3D trip pass badge.
- **Partner / Host**: `partner@rento.pod` — Manage pod listings, view 3D digital twin & occupancy charts.
- **Admin**: `admin@rento.pod` — Moderate platform GMV, bookings, and platform audit log.

---

## 🧪 Testing & Verification

```bash
# Run Python AI service unit tests
npm run test:ai

# Run Playwright End-to-End tests
npm run test:e2e
```
