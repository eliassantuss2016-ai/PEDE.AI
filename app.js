import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
import { SUPABASE_URL, SUPABASE_ANON_KEY, VENDEDOR_PIN } from "./config.js";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export const money = (v)=> (Number(v)||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
export const esc = (s)=> String(s ?? "").replace(/[&<>"']/g,m=>({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[m]));
export const num = (s)=> {
  const n = parseFloat(String(s ?? "").replace(",", "."));
  return Number.isFinite(n) ? n : 0;
};

export const qs = (k)=> new URL(location.href).searchParams.get(k);

export function genCode(){
  return Math.random().toString(36).slice(2,6).toUpperCase()+"-"+Math.random().toString(36).slice(2,6).toUpperCase();
}

export function isVendedor(){
  return sessionStorage.getItem("vendedor_ok") === "1";
}

export async function pedirPin(){
  if(isVendedor()) return true;
  const pin = prompt("PIN do vendedor:");
  if(pin === VENDEDOR_PIN){
    sessionStorage.setItem("vendedor_ok","1");
    return true;
  }
  alert("PIN inválido.");
  return false;
}

export async function logEvento(sessao_id, tipo, detalhe="", autor="cliente"){
  // evita travar UI caso falhe
  try{
    await supabase.from("sessao_eventos").insert({ sessao_id, tipo, detalhe, autor });
  }catch(e){}
}

export function baseStyles(){
  return `
    :root{
      --bg:#0b0f19; --card:rgba(255,255,255,.06); --bd:rgba(255,255,255,.10);
      --txt:#e8eefc; --mut:rgba(232,238,252,.72);
      --in:rgba(0,0,0,.18); --inbd:rgba(255,255,255,.14);
      --ok:#2dd4bf; --warn:#fbbf24; --bad:#fb7185;
    }
    *{box-sizing:border-box}
    body{margin:0;font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial;background:var(--bg);color:var(--txt)}
    a{color:var(--txt);text-decoration:none}
    .wrap{max-width:1200px;margin:22px auto;padding:0 14px}
    .topbar{display:flex;justify-content:space-between;gap:12px;align-items:flex-start;flex-wrap:wrap}
    .title h1{margin:0 0 6px;font-size:22px}
    .muted{color:var(--mut)}
    .row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
    .card{background:var(--card);border:1px solid var(--bd);border-radius:18px;padding:14px}
    input,select,button,textarea{
      background:var(--in);border:1px solid var(--inbd);color:var(--txt);
      border-radius:12px;padding:10px;outline:none;
    }
    textarea{min-height:80px;resize:vertical}
    button{cursor:pointer}
    button.primary{border-color:rgba(45,212,191,.45)}
    button.danger{border-color:rgba(251,113,133,.45)}
    .pill{display:inline-flex;align-items:center;gap:8px;padding:6px 10px;border-radius:999px;border:1px solid var(--bd);font-size:12px;color:var(--mut)}
    .grid{display:grid;grid-template-columns:1.2fr .8fr;gap:14px;margin-top:14px}
    @media (max-width:980px){.grid{grid-template-columns:1fr}}
    table{width:100%;border-collapse:collapse}
    th,td{padding:10px;border-bottom:1px solid rgba(255,255,255,.10);text-align:left;vertical-align:top}
    .item{display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px dashed rgba(255,255,255,.12)}
    .item:last-child{border-bottom:none}
    .big{font-weight:800;font-size:22px}
    .kpi{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:14px}
    @media (max-width:980px){.kpi{grid-template-columns:1fr 1fr}}
    @media (max-width:520px){.kpi{grid-template-columns:1fr}}
    .badge{font-weight:700}
    .ok{color:var(--ok)} .warn{color:var(--warn)} .bad{color:var(--bad)}
    dialog{border:none;border-radius:18px;padding:0;background:transparent}
    dialog::backdrop{background:rgba(0,0,0,.55)}
    .dlg{max-width:560px;width:min(560px,95vw)}
  `;
}