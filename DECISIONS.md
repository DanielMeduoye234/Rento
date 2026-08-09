# Architectural Decision Records (ADRs) — RENTO

## ADR 001: Monorepo Architecture with Angular 19 & Python FastAPI
- **Context**: The platform requires high-performance WebGL 3D rendering, structured AI output generation, and real-time backend state management.
- **Decision**: Adopt a monorepo structure with `apps/web` (Angular 19), `apps/ai-service` (Python FastAPI), `convex` (Source of Truth DB), and `packages/shared` (TS Contracts).
- **Consequences**: Enables strict type sharing between frontend and backend, isolated AI service testing with pytest, and seamless full-stack deployment.

## ADR 002: Three.js Modular Engine with Browser-Only Guards & 2D Fallback
- **Context**: WebGL rendering must remain performant across mobile and laptop devices while supporting SSR and reduced-motion accessibility.
- **Decision**: Build a custom Three.js engine service wrapped in Angular `typeof window !== 'undefined'` guards with procedural terrain generation and an explicit 2D fallback component.
- **Consequences**: Zero WebGL SSR hydration errors, smooth 60 FPS performance, and full WCAG 2.2 AA accessibility compliance.
