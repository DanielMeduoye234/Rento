# Security Model & Policy — RENTO

## Security Boundaries
- **Browser Confidentiality**: API keys, Stripe secret keys, and Convex administrative secrets are strictly kept on backend environments and never exposed to the client.
- **Server-Side Authorization**: Every sensitive mutation (booking creation, hold release, role switching) validates ownership and permissions server-side.
- **Input Sanitization**: All user inputs, search queries, and custom notes are sanitized against XSS and injection.
- **Stripe Test Mode Compliance**: Credit card numbers are never stored in plain text or database records.
