// pagina.ts — trilingual companion-corner page (EN default, PT, ES).
// The hero is the corner chair: a small robot seated in an amber armchair
// under a floor lamp, rug and side table — warmth with visible boundaries.

export const DICIONARIOS = {
  en: {
    title: "Personal Robot Companion Scenarios",
    subtitle: "A warm corner chair for companion robots — score the companionship benefit against attachment and boundary risks before the robot moves in. Local, private, offline.",
    chair: "The companion corner", chairhint: "Click a scenario card to inspect its flags and safeguards.",
    indicators: "Scenario indicators", scenarios: "Scenarios", mean: "Mean overall",
    ready: "Ready", redesign: "Redesign", cards: "Scenario cards",
    benefit: "Benefit", attachment: "Attachment risk", boundary: "Boundary risk", overall: "Overall",
    detail: "Selected scenario", flags: "Flags", safeguards: "Safeguards", noflags: "No flags raised.",
    try: "Score your scenarios",
    tryhint: "Paste JSON like the example ({\"scenarios\":[...]}) and evaluate locally. Nothing leaves this machine.",
    evaluate: "Evaluate",
    limits: "Honest limits: a planning aid over numbers you provide. It is not a clinical, psychological or ethical certification, and it does not replace professional care, family conversation or the robot maker's safety documentation.",
    ok: "Scenarios updated.", err: "Invalid JSON or scenario fields.",
    verdict_ready: "ready", verdict_safeguards: "proceed with safeguards", verdict_redesign: "redesign first",
    setting_home: "home", setting_care: "care setting", setting_school: "school", setting_work: "work",
    "flag_dependency-watch": "dependency watch", "flag_human-contact-low": "human contact is thin",
    "flag_simulated-feelings": "robot claims feelings", "flag_data-sharing-high": "much data leaves home",
    "flag_consent-unclear": "consent unclear", "flag_no-off-switch": "no easy off switch",
    "flag_no-exit-plan": "no exit plan", "flag_vulnerable-user": "vulnerable user",
    "safe_schedule-human-time": "schedule human time first", "safe_protect-human-contact": "protect daily human contact",
    "safe_honest-framing": "honest framing: it does not feel", "safe_local-data-mode": "switch to local-data mode",
    "safe_plain-language-consent": "plain-language consent talk", "safe_add-off-switch": "add a physical off switch",
    "safe_write-exit-plan": "write an exit plan", "safe_involve-caregiver": "involve a caregiver or family member",
    "safe_review-quarterly": "review every quarter",
  },
  pt: {
    title: "Cenários de Robô Companheiro Pessoal",
    subtitle: "Uma poltrona acolhedora no canto para robôs companheiros — pese o benefício da companhia contra os riscos de apego e de limites antes de o robô se mudar. Local, privado, offline.",
    chair: "O canto do companheiro", chairhint: "Clique num cartão de cenário para ver alertas e proteções.",
    indicators: "Indicadores dos cenários", scenarios: "Cenários", mean: "Média geral",
    ready: "Prontos", redesign: "Redesenhar", cards: "Cartões de cenários",
    benefit: "Benefício", attachment: "Risco de apego", boundary: "Risco de limites", overall: "Geral",
    detail: "Cenário selecionado", flags: "Alertas", safeguards: "Proteções", noflags: "Nenhum alerta levantado.",
    try: "Avalie seus cenários",
    tryhint: "Cole JSON como o exemplo ({\"scenarios\":[...]}) e avalie localmente. Nada sai desta máquina.",
    evaluate: "Avaliar",
    limits: "Limites honestos: ajuda de planejamento sobre números que você fornece. Não é certificação clínica, psicológica nem ética, e não substitui cuidado profissional, conversa em família nem a documentação de segurança do fabricante.",
    ok: "Cenários atualizados.", err: "JSON ou campos de cenário inválidos.",
    verdict_ready: "pronto", verdict_safeguards: "seguir com proteções", verdict_redesign: "redesenhar antes",
    setting_home: "casa", setting_care: "ambiente de cuidado", setting_school: "escola", setting_work: "trabalho",
    "flag_dependency-watch": "vigiar dependência", "flag_human-contact-low": "contato humano escasso",
    "flag_simulated-feelings": "robô alega sentimentos", "flag_data-sharing-high": "muitos dados saem de casa",
    "flag_consent-unclear": "consentimento confuso", "flag_no-off-switch": "sem botão de desligar fácil",
    "flag_no-exit-plan": "sem plano de saída", "flag_vulnerable-user": "usuário vulnerável",
    "safe_schedule-human-time": "agendar tempo humano primeiro", "safe_protect-human-contact": "proteger o contato humano diário",
    "safe_honest-framing": "enquadramento honesto: ele não sente", "safe_local-data-mode": "mudar para modo de dados locais",
    "safe_plain-language-consent": "conversa de consentimento em linguagem simples", "safe_add-off-switch": "adicionar botão físico de desligar",
    "safe_write-exit-plan": "escrever um plano de saída", "safe_involve-caregiver": "envolver cuidador ou familiar",
    "safe_review-quarterly": "revisar a cada trimestre",
  },
  es: {
    title: "Escenarios de Robot Compañero Personal",
    subtitle: "Un sillón cálido en la esquina para robots compañeros — sopesa el beneficio de la compañía frente a los riesgos de apego y de límites antes de que el robot se mude. Local, privado, sin conexión.",
    chair: "El rincón del compañero", chairhint: "Haz clic en una tarjeta de escenario para ver alertas y protecciones.",
    indicators: "Indicadores de escenarios", scenarios: "Escenarios", mean: "Media general",
    ready: "Listos", redesign: "Rediseñar", cards: "Tarjetas de escenarios",
    benefit: "Beneficio", attachment: "Riesgo de apego", boundary: "Riesgo de límites", overall: "General",
    detail: "Escenario seleccionado", flags: "Alertas", safeguards: "Protecciones", noflags: "Sin alertas.",
    try: "Evalúa tus escenarios",
    tryhint: "Pega JSON como el ejemplo ({\"scenarios\":[...]}) y evalúa localmente. Nada sale de esta máquina.",
    evaluate: "Evaluar",
    limits: "Límites honestos: ayuda de planificación sobre números que aportas. No es una certificación clínica, psicológica ni ética, y no sustituye el cuidado profesional, la conversación familiar ni la documentación de seguridad del fabricante.",
    ok: "Escenarios actualizados.", err: "JSON o campos de escenario no válidos.",
    verdict_ready: "listo", verdict_safeguards: "seguir con protecciones", verdict_redesign: "rediseñar antes",
    setting_home: "hogar", setting_care: "entorno de cuidado", setting_school: "escuela", setting_work: "trabajo",
    "flag_dependency-watch": "vigilar dependencia", "flag_human-contact-low": "contacto humano escaso",
    "flag_simulated-feelings": "el robot alega sentimientos", "flag_data-sharing-high": "muchos datos salen del hogar",
    "flag_consent-unclear": "consentimiento confuso", "flag_no-off-switch": "sin apagado fácil",
    "flag_no-exit-plan": "sin plan de salida", "flag_vulnerable-user": "usuario vulnerable",
    "safe_schedule-human-time": "programar tiempo humano primero", "safe_protect-human-contact": "proteger el contacto humano diario",
    "safe_honest-framing": "encuadre honesto: no siente", "safe_local-data-mode": "pasar a modo de datos locales",
    "safe_plain-language-consent": "charla de consentimiento en lenguaje claro", "safe_add-off-switch": "añadir interruptor físico",
    "safe_write-exit-plan": "escribir un plan de salida", "safe_involve-caregiver": "involucrar a un cuidador o familiar",
    "safe_review-quarterly": "revisar cada trimestre",
  },
} as const;

export function paginaHtml(): string {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 2089 — Personal Robot Companion Scenarios</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:radial-gradient(900px 520px at 12% -10%,#451a03,transparent),radial-gradient(820px 520px at 112% 112%,#3b2f0b,transparent),#140c02;color:#fef3c7}
.wrap{max-width:1180px;margin:auto;padding:22px}header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
.pill{display:inline-flex;flex-wrap:wrap;gap:6px;background:rgba(255,255,255,.07);border:1px solid rgba(245,158,11,.35);border-radius:999px;padding:6px;backdrop-filter:blur(12px)}
.pill button{border:0;border-radius:999px;padding:8px 16px;background:transparent;color:#fde68a;font-weight:700;cursor:pointer}
.pill button.on{background:linear-gradient(90deg,#f59e0b,#fbbf24);color:#451a03}
h1{font-size:clamp(28px,5vw,50px);margin:18px 0 4px;line-height:1.08}.sub{color:#e7c98f;max-width:760px;line-height:1.55}
.grid{display:grid;grid-template-columns:1.05fr 1fr;gap:18px;margin-top:22px}@media(max-width:880px){.grid{grid-template-columns:1fr}}
.card{background:rgba(255,251,235,.06);border:1px solid rgba(245,158,11,.28);border-radius:28px;padding:22px;backdrop-filter:blur(14px)}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(128px,1fr));gap:14px}
.kpi{background:rgba(255,255,255,.05);border:1px solid rgba(245,158,11,.25);border-radius:20px;padding:16px}
.kpi b{font-size:30px;display:block;color:#fbbf24}.kpi span{color:#e7c98f;font-size:12px;text-transform:uppercase;letter-spacing:.08em}
.ficha{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;padding:13px 16px;border-radius:18px;background:rgba(255,255,255,.05);margin-top:10px;cursor:pointer;border:1px solid transparent}
.ficha.sel{border-color:#f59e0b;background:rgba(245,158,11,.12)}
.ficha .big{font-size:26px;font-weight:800;color:#fbbf24}
.tag{border:1px solid rgba(245,158,11,.5);border-radius:999px;padding:3px 10px;font-size:12px;color:#fde68a}
.bar{height:9px;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden;margin:5px 0 12px}
.bar i{display:block;height:100%;border-radius:99px}
textarea{width:100%;min-height:130px;border-radius:16px;border:1px solid rgba(245,158,11,.35);background:#1c1103;color:#fef3c7;padding:14px;font-family:monospace}
.btn{border:0;border-radius:999px;padding:12px 24px;font-weight:800;background:linear-gradient(90deg,#f59e0b,#fbbf24);color:#451a03;cursor:pointer;margin-top:12px}
.note{color:#d9b878;font-size:14px;line-height:1.55;margin-top:16px}
ul{margin:6px 0 0;padding-left:20px;line-height:1.6}
</style></head><body><div class="wrap">
<header><div class="pill"><strong style="padding:8px 10px">ARA 2089 · #f59e0b</strong></div>
<nav class="pill"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p>
<div class="grid">
<section class="card"><h2 data-i18n="chair"></h2>
<svg viewBox="0 0 640 470" style="width:100%;height:auto" role="img" aria-label="companion corner chair">
<rect x="30" y="24" width="580" height="330" rx="26" fill="#241503"/>
<rect x="30" y="330" width="580" height="112" rx="20" fill="#170d02"/>
<line x1="220" y1="24" x2="220" y2="354" stroke="#f59e0b" stroke-opacity=".25" stroke-width="3"/>
<line x1="450" y1="24" x2="450" y2="354" stroke="#f59e0b" stroke-opacity=".18" stroke-width="3"/>
<circle cx="520" cy="118" r="86" fill="#f59e0b" opacity=".16"/>
<path d="M520 150 L488 226 L552 226 Z" fill="#fbbf24"/>
<rect x="516" y="226" width="8" height="128" rx="4" fill="#92400e"/>
<ellipse cx="520" cy="362" rx="52" ry="10" fill="#451a03"/>
<ellipse cx="300" cy="408" rx="220" ry="34" fill="#78350f" opacity=".75"/>
<ellipse cx="300" cy="404" rx="168" ry="25" fill="#92400e" opacity=".8"/>
<rect x="176" y="128" width="248" height="196" rx="58" fill="#b45309"/>
<rect x="202" y="152" width="196" height="150" rx="44" fill="#d97706"/>
<rect x="138" y="238" width="66" height="118" rx="30" fill="#92400e"/>
<rect x="396" y="238" width="66" height="118" rx="30" fill="#92400e"/>
<rect x="188" y="306" width="224" height="58" rx="26" fill="#f59e0b"/>
<rect x="214" y="360" width="18" height="44" rx="8" fill="#451a03"/><rect x="368" y="360" width="18" height="44" rx="8" fill="#451a03"/>
<circle cx="300" cy="206" r="52" fill="#fef3c7"/>
<rect x="252" y="178" width="96" height="62" rx="30" fill="#1c1103"/>
<circle cx="278" cy="208" r="9" fill="#fbbf24"/><circle cx="322" cy="208" r="9" fill="#fbbf24"/>
<path d="M282 228 Q300 240 318 228" stroke="#fbbf24" stroke-width="5" fill="none" stroke-linecap="round"/>
<rect x="292" y="140" width="16" height="22" rx="8" fill="#92400e"/><circle cx="300" cy="134" r="11" fill="#f59e0b"/>
<rect x="258" y="256" width="84" height="66" rx="26" fill="#fef3c7"/>
<circle cx="300" cy="288" r="15" fill="#f59e0b"/>
<path d="M262 278 Q222 300 206 330" stroke="#fef3c7" stroke-width="17" fill="none" stroke-linecap="round"/>
<path d="M338 278 Q378 300 394 330" stroke="#fef3c7" stroke-width="17" fill="none" stroke-linecap="round"/>
<rect x="64" y="300" width="86" height="14" rx="7" fill="#92400e"/>
<rect x="78" y="314" width="12" height="58" rx="6" fill="#451a03"/><rect x="124" y="314" width="12" height="58" rx="6" fill="#451a03"/>
<rect x="82" y="272" width="48" height="28" rx="5" fill="#fbbf24"/><rect x="90" y="280" width="32" height="5" rx="2" fill="#92400e"/>
</svg>
<p class="note" data-i18n="chairhint"></p></section>
<section class="card"><h2 data-i18n="indicators"></h2><div class="kpis">
<div class="kpi"><span data-i18n="scenarios"></span><b id="k-count">–</b></div>
<div class="kpi"><span data-i18n="mean"></span><b id="k-mean">–</b></div>
<div class="kpi"><span data-i18n="ready"></span><b id="k-ready">–</b></div>
<div class="kpi"><span data-i18n="redesign"></span><b id="k-redesign">–</b></div></div>
<h2 data-i18n="cards"></h2><div id="cards"></div></section>
</div>
<section class="card" style="margin-top:18px"><h2 data-i18n="detail"></h2><div id="detail"></div></section>
<section class="card" style="margin-top:18px"><h2 data-i18n="try"></h2><p class="note" data-i18n="tryhint"></p>
<textarea id="input"></textarea><br><button class="btn" id="run" data-i18n="evaluate"></button><p id="msg" class="note"></p></section>
<p class="note" data-i18n="limits"></p></div>
<script id="i18n-data" type="application/json">${JSON.stringify(DICIONARIOS)}</script>
<script>
const I18N=JSON.parse(document.getElementById("i18n-data").textContent);
let lang=localStorage.getItem("ara2089-lang") || "en"; if(!I18N[lang])lang="en";
let data=null,sel=0;
function bar(label,v,color){return '<div>'+label+' · <strong>'+v+'</strong></div><div class="bar"><i style="width:'+v+'%;background:'+color+'"></i></div>';}
function apply(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;
 document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=I18N[lang][e.dataset.i18n]);
 document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
 if(data)render();}
function render(){const d=data,t=I18N[lang];
 document.getElementById("k-count").textContent=d.count;
 document.getElementById("k-mean").textContent=d.meanOverall;
 document.getElementById("k-ready").textContent=d.ready;
 document.getElementById("k-redesign").textContent=d.redesign;
 document.getElementById("cards").innerHTML=d.scenarios.map((s,i)=>
  '<div class="ficha'+(i===sel?" sel":"")+'" data-i="'+i+'"><span><strong>'+s.name+'</strong><br><span class="tag">'+t["setting_"+s.setting]+'</span> <span class="tag">'+t["verdict_"+s.verdict]+'</span></span><span class="big">'+s.overall+'</span></div>').join("");
 const s=d.scenarios[sel];
 document.getElementById("detail").innerHTML='<h3>'+s.name+' · '+t.overall+' '+s.overall+' · '+t["verdict_"+s.verdict]+'</h3>'
  +bar(t.benefit,s.benefitScore,"#f59e0b")+bar(t.attachment,s.attachmentRisk,"#fb923c")+bar(t.boundary,s.boundaryRisk,"#f87171")
  +'<strong>'+t.flags+'</strong>'+(s.flags.length?'<ul>'+s.flags.map(f=>'<li>'+t["flag_"+f]+'</li>').join("")+'</ul>':'<p class="note">'+t.noflags+'</p>')
  +'<strong>'+t.safeguards+'</strong><ul>'+s.safeguards.map(g=>'<li>'+t["safe_"+g]+'</li>').join("")+'</ul>';
 document.querySelectorAll("[data-i]").forEach(e=>e.onclick=()=>{sel=+e.dataset.i;render();});}
document.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem("ara2089-lang",lang);apply();});
document.getElementById("run").onclick=async()=>{try{const r=await fetch("/api/evaluate",{method:"POST",headers:{"Content-Type":"application/json"},body:document.getElementById("input").value});
 if(!r.ok)throw 0; data=await r.json(); sel=0; render(); document.getElementById("msg").textContent=I18N[lang].ok;}
 catch(e){document.getElementById("msg").textContent=I18N[lang].err;}};
fetch("/api/demo").then(r=>r.json()).then(d=>{data=d;apply();});
document.getElementById("input").value=JSON.stringify({scenarios:[{id:"X1",name:"Evening Reader",setting:"home",hoursPerDay:2,benefit:7,attachment:4,humanContactHours:4,consentClarity:9,dataSharing:1,vulnerability:3,claimsFeelings:false,offSwitch:true,exitPlan:true}]},null,2);
apply();
</script></body></html>
`;
}
