import {getApiUrl} from "./config";
export function gasCall(action,params={}) {
 const apiUrl=getApiUrl();
 if(!apiUrl) return Promise.reject(new Error("URL Google Apps Script belum diatur. Buka Pengaturan untuk memasukkannya."));
 return new Promise((resolve,reject)=>{
  const cb="adhdhiyaa_"+Math.random().toString(36).slice(2), script=document.createElement("script"), url=new URL(apiUrl);
  url.searchParams.set("action",action); url.searchParams.set("callback",cb);
  Object.entries(params).forEach(([k,v])=>{if(v!==undefined&&v!==null)url.searchParams.set(k,typeof v==="object"?JSON.stringify(v):String(v));});
  const timer=setTimeout(()=>finish(new Error("API timeout. Periksa URL dan deployment Apps Script.")),20000);
  function finish(err,data){clearTimeout(timer);delete window[cb];script.remove();err?reject(err):resolve(data);}
  window[cb]=data=>finish(null,data);script.onerror=()=>finish(new Error("Gagal menghubungi Apps Script."));
  script.src=url.toString();document.body.appendChild(script);
 }).then(r=>{if(!r?.ok)throw new Error(r?.error||"Respons API tidak valid");return r;});
}
export const api={
 dashboard:(month,year)=>gasCall("dashboard",{month,year}),
 transactions:(month,year)=>gasCall("listTransactions",{month,year}),
 categories:()=>gasCall("listCategories"),
 cashbox:(month,year)=>gasCall("listCashbox",{month,year}),
 requests:()=>gasCall("listFundRequests"), receipts:()=>gasCall("listReceipts"),
 createTransaction:d=>gasCall("createTransaction",d),
 createCashbox:d=>gasCall("createCashboxReceipt",d),
 createRequest:d=>gasCall("createFundRequest",d),
 createReceipt:d=>gasCall("createReceipt",d)
};