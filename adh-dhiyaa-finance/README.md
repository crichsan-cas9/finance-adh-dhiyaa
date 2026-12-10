# Adh-Dhiyaa' Finance — React Frontend Milestone 2

## Setup
1. Extract ZIP and run `npm install`.
2. Copy `.env.example` to `.env`.
3. Set `VITE_GAS_WEB_APP_URL` to your deployed Apps Script `/exec` URL.
4. Run `npm run dev`; verify with `npm run build`.

## Vercel
- Import the GitHub repository.
- Framework: Vite.
- Build command: `npm run build`.
- Output directory: `dist`.
- Add Environment Variable `VITE_GAS_WEB_APP_URL` and redeploy.

## API connection
Uses JSONP via the existing Apps Script `doGet` callback support. It connects dashboard, transaction, category, cashbox, fund request, and receipt endpoints.

## Scope and cautions
This is an initial single-user frontend pilot. The current API uses GET+JSONP for write operations to avoid browser CORS/redirect issues. GET mutations are not suitable for a public financial application. Before real production use, replace write calls with authenticated server-side requests/proxy, add authorization and replay protection, and test data integrity. CSV export is provided as an interim Excel-compatible export; PDF/XLSX document templates are the next development stage. Transfer between the separate DKM and Kotak Amal balances is not yet implemented. Confirm the balance calculation with the treasurer before relying on dashboard totals.
