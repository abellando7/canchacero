/* Cancha Cero · comportamiento compartido (home + comunidad) */
window.CC = Object.assign({
  calendlyPrograma: "https://calendly.com/canchacero/entrevista-de-admision-programa-online-cancha-ce-clon",
  calendlyComunidad: "https://calendly.com/canchacero/entrevista-admision-comunidad-2027",
  stripeComunidad: "https://buy.stripe.com/eVq7sNfhh19w7LSfUZcEw0c",
  whatsapp: "5491160458914",
  // Apps Script que guarda los datos de compra (ver comunidad-apps-script.gs). Vacío = no se envía.
  endpoint: "https://script.google.com/macros/s/AKfycbyQq89ruvC6ErFBbweFrH9dsIaesN0xcxleqnK4tndWq1C4h2dxeABNR93xuYiFkVU/exec",
  musica: "audio/cattaneo.mp3",
  // Fin del precio de lanzamiento (hora argentina). Pasada la fecha, la cuenta regresiva desaparece sola. Vacío = sin cuenta.
  lanzamientoHasta: "2026-12-19T23:59:59-03:00"
}, window.CC || {});

(function(){
  const $ = (s,el=document)=>el.querySelector(s), $$ = (s,el=document)=>[...el.querySelectorAll(s)];

  // links que dependen de la config
  $$("[data-link]").forEach(a=>{ const v = CC[a.dataset.link]; if(v){ a.href = a.dataset.link==="whatsapp" ? "https://wa.me/"+v : v; } });

  // cuenta regresiva del precio de lanzamiento: [data-cuenta] con [data-u=d|h|m|s|txt]
  const cuentas = $$("[data-cuenta]"), fin = Date.parse(CC.lanzamientoHasta||"");
  if(cuentas.length && fin > Date.now()){
    const dd = n=>String(n).padStart(2,"0");
    const pintar = ()=>{
      const r = Math.max(0, fin - Date.now()), t = Math.floor(r/1000);
      const d = Math.floor(t/86400), h = Math.floor(t%86400/3600), m = Math.floor(t%3600/60), s = t%60;
      if(r<=0){ cuentas.forEach(c=>c.hidden=true); clearInterval(iv); return; }
      cuentas.forEach(c=>{
        $$("[data-u]",c).forEach(el=>{ const u = el.dataset.u;
          el.textContent = u==="d" ? d : u==="h" ? dd(h) : u==="m" ? dd(m) : u==="s" ? dd(s) : `${d}d ${dd(h)}h ${dd(m)}m ${dd(s)}s`; });
        c.hidden = false;
      });
    };
    const iv = setInterval(pintar, 1000); pintar();
  }

  // mundo continuo: cada sección define fondo y tono
  const secs = $$("[data-bg]");
  const setWorld = el=>{ document.body.style.setProperty("--bg", el.dataset.bg); document.body.dataset.tone = el.dataset.tone || "dark"; };
  const worldIO = new IntersectionObserver(es=>{
    es.forEach(e=>{ if(e.isIntersecting) setWorld(e.target); });
  },{rootMargin:"-45% 0px -45% 0px"});
  secs.forEach(s=>worldIO.observe(s));
  if(secs[0]) setWorld(secs[0]);

  // nav sólida al scrollear
  const nav = $(".nav");
  const onScroll = ()=>{ if(nav) nav.classList.toggle("solid", scrollY>40); score(); };
  addEventListener("scroll", onScroll, {passive:true});

  // reveal
  const rvIO = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in"); rvIO.unobserve(e.target); } }),{threshold:.12});
  $$(".rv").forEach(el=>rvIO.observe(el));

  // marcador: 0 · 15 · 30 · 40 · GAME según el avance de la página
  const PTS = ["0","15","30","40","GAME"];
  const sb = $(".score .pts");
  let last = -1;
  function score(){
    if(!sb) return;
    const max = document.documentElement.scrollHeight - innerHeight;
    const f = max>0 ? scrollY/max : 0;
    const i = Math.min(PTS.length-1, Math.floor(f*PTS.length*.999 + (f>.97?1:0)));
    if(i!==last){ last=i; sb.textContent = PTS[i]; sb.classList.toggle("game", PTS[i]==="GAME"); sb.animate?.([{transform:"scale(1.25)"},{transform:"scale(1)"}],{duration:350,easing:"cubic-bezier(.22,1,.36,1)"}); }
  }
  onScroll();

  // música (Cattaneo). El botón solo aparece si el archivo existe.
  const mb = $(".music");
  if(mb && CC.musica){
    const au = new Audio(); au.src = (mb.dataset.base||"") + CC.musica; au.loop = true; au.preload = "none"; au.volume = 0;
    fetch(au.src,{method:"HEAD"}).then(r=>{ if(r.ok) mb.classList.add("ok"); }).catch(()=>{});
    let fade;
    const ramp = (to,cb)=>{ clearInterval(fade); fade=setInterval(()=>{ const v=au.volume+(to>au.volume?.04:-.04); au.volume=Math.max(0,Math.min(.55,v)); if(Math.abs(au.volume-to)<.05){ au.volume=to; clearInterval(fade); cb&&cb(); } },60); };
    mb.addEventListener("click",()=>{
      if(au.paused){ au.play().then(()=>{ mb.classList.add("on"); mb.setAttribute("aria-pressed","true"); ramp(.55); }).catch(()=>{}); }
      else { ramp(0,()=>au.pause()); mb.classList.remove("on"); mb.setAttribute("aria-pressed","false"); }
    });
    try{ navigator.audioSession && (navigator.audioSession.type="playback"); }catch(e){}
  }

  // videos de Vimeo: portada liviana, el reproductor carga al tocar
  const VIMEO_H = {
    "1098551249":"358f8f15c0", // presentación
    "1101208987":"c62dc7101b", // Vale y Fabi
    "1101209130":"fde2eb89bc", // Geraldine
    "1101209066":"83995f7b7d", // Verónica
    "1101209023":"778bff8c83", // Jorge
    "1101208934":"f49ac1a094", // Guillermo
    "1101209163":"1602c839b2"  // Gonzalo
  };
  $$(".vid[data-vimeo]").forEach(v=>{
    const go = ()=>{
      if(v.querySelector("iframe")) return;
      const f = document.createElement("iframe");
      // los videos son "no listados" en Vimeo: sin el código h= el reproductor da "Lo sentimos"
      const id = v.dataset.vimeo, h = v.dataset.h || VIMEO_H[id];
      f.src = `https://player.vimeo.com/video/${id}?${h ? "h="+h+"&" : ""}autoplay=1&title=0&byline=0&portrait=0&dnt=1`;
      f.allow = "autoplay; fullscreen; picture-in-picture; clipboard-write"; f.allowFullscreen = true; f.title = v.getAttribute("aria-label")||"Video";
      f.referrerPolicy = "strict-origin-when-cross-origin";
      v.appendChild(f); v.classList.add("playing"); v.querySelector(".play")?.remove();
    };
    v.addEventListener("click", go);
    v.addEventListener("keydown", e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); go(); } });
  });
})();
