// Centralized public configuration for the Adh-Dhiyaa Finance frontend.
// VITE_* variables are embedded into the browser bundle at build time.
// Do not hardcode an old Apps Script deployment URL here.
const gasUrl = String(import.meta.env.VITE_GAS_WEB_APP_URL || "").trim();

export const CONFIG = {
  APP_NAME: "Adh-Dhiyaa Finance",
  API_URL: gasUrl,
  TIMEZONE: "Asia/Jakarta",
  CURRENCY: "IDR"
};

if (import.meta.env.DEV && !CONFIG.API_URL) {
  console.warn("[Adh-Dhiyaa Finance] VITE_GAS_WEB_APP_URL belum diatur.");
}
