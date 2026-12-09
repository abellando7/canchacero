/* Cancha Cero · v2 editorial: hero parallax, chat de WhatsApp, testimonios y cancha de 8 semanas.
   Corre antes de js/cc.js (config, música, marcador, videos de Vimeo, reveal). */
(function(){
const $ = (s,el=document)=>el.querySelector(s), $$ = (s,el=document)=>[...el.querySelectorAll(s)];
const esc = s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
const clamp01 = v=>Math.min(1,Math.max(0,v));

/* ---------- nav: transparente sobre el hero, sólida después ---------- */
const nav = $(".topnav"), hero = $("#hero"), stage = $("#stage");
const menuBtn = $(".topnav .menu"), menu = $("#menu");
menuBtn.addEventListener("click",()=>{ const o = menu.classList.toggle("open"); menuBtn.setAttribute("aria-expanded", o); });
$$("#menu a").forEach(a=>a.addEventListener("click",()=>{ menu.classList.remove("open"); menuBtn.setAttribute("aria-expanded", false); }));

/* ---------- hero: progreso de scroll → capas (titular, retrato, panel crema) ---------- */
function heroP(){
  const r = hero.getBoundingClientRect(), travel = hero.offsetHeight - innerHeight;
  const p = travel>0 ? clamp01(-r.top/travel) : 0;
  stage.style.setProperty("--p", reduce ? 0 : p.toFixed(4));
  nav.classList.toggle("solid", r.bottom < 90);
  nav.classList.toggle("mob-bg", scrollY > 20);
  nav.classList.toggle("sobre-crema", !reduce && p > .3 && r.bottom >= 90);
  document.body.classList.toggle("en-hero", r.bottom > innerHeight*.6);
}

/* ---------- 01 · el chat de tu cabeza (globitos de WhatsApp) ---------- */
const TH = ["No puedo errar","Otra doble falta","Siempre pierdo con este","¿Qué va a pensar mi entrenador?","Tengo que cerrarlo ya","Entreno bien y acá no me sale","Se me fue el drive","No me puede ganar","Estoy jugando horrible","Si pierdo este game, se terminó","Me tiembla el brazo","Otra vez lo mismo","Cuidá la pelota","No arriesgues"];
const thoughts = $("#thoughts"), rc = $("#rc"), sec = $("#ruido");
const R = n=>{ let x=Math.sin(n*99.13)*43758.5; return x-Math.floor(x); };
const TICK = `<svg class="tick" viewBox="0 0 16 11" aria-hidden="true"><path d="M11.07.65 4.9 8.27 2.4 5.9l-.9.95 3.5 3.3L12 1.5zM15.07.65 8.9 8.27l-.75-.7-.9.95 1.75 1.65L16 1.5z" fill="#53BDEB"/></svg>`;
const BAN = `<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M3.6 12.4 12.4 3.6" stroke="currentColor" stroke-width="1.4"/></svg>`;
const els = TH.map((t,i)=>{
  const out = i%2===1, d=document.createElement("div");
  d.className = "bub " + (out?"out":"in");
  const hora = "21:" + String(38+i).padStart(2,"0");
  d.innerHTML = (out?"":`<span class="who">Tu cabeza</span>`) +
    `<span class="txt">${esc(t)}</span><span class="del">${BAN}${out?"Eliminaste este mensaje":"Se eliminó este mensaje"}</span>` +
    `<span class="meta">${hora}${out?TICK:""}</span>`;
  thoughts.appendChild(d);
  return {d, out, k:.85+R(i+3)*.4, rot:(R(i+11)-.5)*6, at:i/TH.length*.5}; });
// mide cada globito (con y sin "eliminado") y lo ubica sin pisarse ni tapar el titular:
// los de "Tu cabeza" hacia la izquierda y tus respuestas hacia la derecha, como en un chat
function layout(){
  const W=innerWidth, H=innerHeight, base = W<600 ? 13.5 : W<1000 ? 15 : 17;
  const m=12, top=W<600?118:150, pad=W<600?5:12;
  const sg=rc.parentElement.getBoundingClientRect(), st=rc.querySelector(".stack").getBoundingClientRect();
  const gap=W<600?12:30, bandT=st.top-sg.top-gap, bandB=st.bottom-sg.top+gap, bottom=W<600?84:96;
  const placed=[];
  els.forEach((o,i)=>{
    o.d.style.display=""; o.d.style.maxWidth=(W-2*m)+"px";
    o.d.style.fontSize = (base*o.k).toFixed(1)+"px";
    o.d.classList.remove("gone"); const w1=o.d.offsetWidth;
    o.d.classList.add("gone"); const w2=o.d.offsetWidth; o.d.classList.remove("gone");
    o.w=Math.max(w1,w2); o.h=o.d.offsetHeight; o.hide=false;
    for(let t=0;t<120;t++){
      const rx=R(i*31+t*7.31), ry=R(i*17+t*3.97);
      const lo=o.w/2+m, hi=W-o.w/2-m;
      let cx = o.out ? W*(.38+rx*.6) : W*(.02+rx*.6);
      cx=Math.min(hi,Math.max(lo,cx));
      const cy = top+o.h/2 + ry*(H-top-bottom-o.h);           // abajo quedan el botón de música y el marcador
      if(cy+o.h/2 > bandT && cy-o.h/2 < bandB) continue;       // franja del titular
      const r={l:cx-o.w/2-pad,r:cx+o.w/2+pad,t:cy-o.h/2-pad,b:cy+o.h/2+pad};
      if(placed.some(q=>r.l<q.r&&r.r>q.l&&r.t<q.b&&r.b>q.t)) continue;
      placed.push(r); o.cx=cx; o.cy=cy; return;
    }
    o.hide=true; o.d.style.display="none";                   // no entra: en pantallas chicas se muestran menos
  });
}
const back = t=>{ const c=1.7; t-=1; return 1+t*t*((c+1)*t+c); };
function ruido(){
  const r = sec.getBoundingClientRect(), total = r.height - innerHeight;
  if(r.bottom < -50 || r.top > innerHeight+50) return;
  const p = clamp01(-r.top/total), W=innerWidth, H=innerHeight;
  els.forEach((o,i)=>{ if(o.hide) return;
    let op = 0, sc = 1, dx = o.cx-W/2, dy = o.cy-H/2;
    if(p>o.at){ const t=Math.min(1,(p-o.at)/.045); op=Math.min(1,t*1.6); sc=.55+.45*back(t); } else sc=.55;
    // se "eliminan" de a uno a partir de 0.55 y salen volando a partir de 0.62
    o.d.classList.toggle("gone", p>.55+i*.004);
    if(p>.62){ const k=(p-.62)/.2; op*=Math.max(0,1-k*1.4); dx*=1+k*.8; dy*=1+k*.8; sc*=1-k*.2; }
    o.d.style.transformOrigin = o.out ? "100% 0" : "0 0";
    o.d.style.opacity = reduce ? (p<.62 && p>o.at ? 1 : 0) : op;
    o.d.style.transform = `translate(${(W/2+dx-o.w/2).toFixed(1)}px, ${(H/2+dy-o.h/2).toFixed(1)}px) rotate(${o.rot}deg) scale(${reduce?1:sc})`;
  });
  rc.classList.toggle("clear", p>.68);
}

/* ---------- 03 · la cancha de 8 semanas se recorre con el scroll ---------- */
const court = $("#court"), route = $("#route"), wks = $$(".wk"), wkLab = $("#wk-lab");
const len = route.getTotalLength(); court.style.setProperty("--len", len.toFixed(0));
let lastWk = -1;
function courtP(){
  const r = court.getBoundingClientRect();
  if(r.bottom < 0 || r.top > innerHeight) return;
  const p = reduce ? 1 : clamp01((innerHeight*.9 - r.top) / (innerHeight*.5));
  court.style.setProperty("--cp", p.toFixed(3));
  const n = Math.max(1, Math.min(8, Math.floor(p*7.999)+1));
  if(n!==lastWk){ lastWk=n; wks.forEach((w,i)=>w.classList.toggle("on", i<n)); wkLab.textContent = `Semana ${n} / 8`; }
}

/* ---------- 04 · marcadores reales (comunidad, jun–dic 2026) ---------- */
const BOARDS = [
  {tag:["Final","Nacional +45"], vos:[5,6,14], rival:[7,3,12], quote:"La clave fue lo que nos enseña Santi. Identificar el error del rival y jugar para que aparezca, sobre todo cuando el partido quema.", who:"Saúl V. · remontó un 1-6 y salvó dos match points"},
  {tag:["4º partido","Siempre le ganaba"], vos:[6,6], rival:[1,0], quote:"Siempre sentí que me faltaba mente, no tenía un plan de juego claro. Hoy, con el curso terminado, logré un juego sólido mentalmente.", who:"Jugador de Chile · antes: 1-6 1-6, 1-6 2-6, 6-4 5-7 8-10"},
  {tag:["Final","No pasaba de 3ª ronda"], vos:[1,6,10], rival:[6,4,5], quote:"Cuando me levanté del banco dije, como hablamos en los encuentros: bueno, si la tengo que pudrir la voy a pudrir, pero hoy voy a ganar.", who:"Jugador de Uruguay"},
  {tag:["Octavos","Venía 0-5 abajo"], vos:[7,6], rival:[5,0], quote:"Arranqué perdiendo 5-0, pero pude darlo vuelta. Gracias Santi y equipo por ayudarme a mantener los patitos en fila.", who:"Nico · 13 games seguidos"},
  {tag:["2º set","3 match points en contra"], vos:[7], rival:[5], quote:"Iba 3-5, 0-40 sacando el rival. Me empecé a decir CERTEZA y CONFÍA EN MÍ, y remonté los 3 match points.", who:"Jugador de Chile"},
  {tag:["Singles","Venía 1-4 abajo"], vos:[6,7], rival:[4,5], quote:"Gracias a la respiración antes de sacar, un game entero lo gané solo con el saque. Cada vez estaba más tranquila y mi rival, más nerviosa.", who:"Jugadora de Tucumán"}
];
const cells = arr=>arr.map(n=>`<td class="s">${n}</td>`).join("");
$("#boards").innerHTML = BOARDS.map(b=>`
  <article class="sb rv">
    <div class="tag"><span>${esc(b.tag[0])}</span><span>${esc(b.tag[1])}</span></div>
    <table aria-label="Resultado"><tr class="win"><td>Cancha Cero</td>${cells(b.vos)}</tr><tr class="lose"><td>Rival</td>${cells(b.rival)}</tr></table>
    <blockquote>“${esc(b.quote)}”</blockquote><cite>${esc(b.who)}</cite>
  </article>`).join("");

// a = ancho/alto del video · s = zoom · y = de dónde se recorta (0 arriba, .5 centro, 1 abajo).
// Vale y Fabi y Verónica son grabaciones de pantalla más altas que la tarjeta; Guillermo trae un borde negro.
const VIDEOS = [
  {id:"1101208987", a:1080/2338, s:1, y:.62, name:"Vale y Fabi", q:"No podíamos controlar nuestras emociones durante el juego. Necesitábamos enfocarnos y relajarnos más."},
  {id:"1101209130", name:"Geraldine", q:"Sentía que no era para mí. Después de Cancha Cero me sentí más confiada."},
  {id:"1101209066", a:1080/2338, s:1.46, y:.5, name:"Verónica", q:"Cambié mi actitud frente a los errores. Mi single cambió."},
  {id:"1101209023", name:"Jorge", q:"Me reconocí en ese lugar y necesitaba orientar mi juego a un nivel competitivo."},
  {id:"1101208934", s:1.07, y:.5, name:"Guillermo", q:"Me sentí identificado con todo lo que decía Santi."},
  {id:"1101209163", name:"Gonzalo", q:"Es mucho más profundo de lo que pensaba. Me ayudó cuando me sentí estancado."}
];
$("#vrow").innerHTML = VIDEOS.map(v=>`
  <div class="vid" data-vimeo="${v.id}" role="button" tabindex="0" aria-label="Testimonio de ${esc(v.name)}" style="--a:${v.a||9/16};--s:${v.s||1};--y:${v.y??.5}">
    <img class="th" src="img/testimonios/${v.id}.webp" alt="" loading="lazy"><span class="sh" aria-hidden="true"></span>
    <span class="qm" aria-hidden="true">“</span><span class="play" aria-hidden="true"></span>
    <div class="inr"><small>TESTIMONIO EN VIDEO</small><div><b>${esc(v.name)}</b><p>${esc(v.q)}</p></div></div>
  </div>`).join("");

/* ---------- loop ---------- */
let tick=false;
function frame(){ heroP(); ruido(); courtP(); tick=false; }
addEventListener("scroll",()=>{ if(!tick){ tick=true; requestAnimationFrame(frame); } },{passive:true});
addEventListener("resize",()=>{ layout(); frame(); });
layout(); frame();
document.fonts && document.fonts.ready.then(()=>{ layout(); frame(); });
})();
