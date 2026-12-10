const STORAGE_KEY = "adh-dhiyaa-gas-web-app-url";
export const CONFIG={APP_NAME:"Adh-Dhiyaa Finance",TIMEZONE:"Asia/Jakarta"};
export function getApiUrl(){
  try { return (localStorage.getItem(STORAGE_KEY) || import.meta.env.VITE_GAS_WEB_APP_URL || "").trim(); }
  catch { return (import.meta.env.VITE_GAS_WEB_APP_URL || "").trim(); }
}
export function saveApiUrl(value){
  const url=String(value||"").trim();
  if(!/^https:\/\/script\.google\.com\/macros\/s\/[^\s]+\/exec(?:\?.*)?$/.test(url)) throw new Error("Masukkan URL Web App Google Apps Script yang valid dan berakhiran /exec.");
  localStorage.setItem(STORAGE_KEY,url);
  return url;
}
