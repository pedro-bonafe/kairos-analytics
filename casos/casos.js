/* ==========================================================================
   Página "Problemas que resolvimos" (/casos): historias problema → solución
   agrupadas por eje, con las demos como apoyo en un modal. El contenido sale
   de data.js (HISTORIAS, VERTICALES, SERVICIOS) y las demos de demos.js.
   Enlaces directos: /casos/#medir (un eje), /casos/#caja (una historia),
   /casos/#demo-costeo (abre la demo).
   ========================================================================== */
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;

  $$("[data-brand]").forEach((el) => (el.textContent = BRAND));
  $("#year").textContent = new Date().getFullYear();

  // Aviso breve (copiar enlace)
  const toastEl = $("#toast");
  let toastT;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }
  async function copy(text, msg) {
    try { await navigator.clipboard.writeText(text); toast(msg); } catch (e) { toast(text); }
  }

  // Tema claro / oscuro (misma preferencia guardada que la landing)
  const themeBtn = $("#themeBtn");
  const isDark = () => (root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
  const syncThemeBtn = () => themeBtn.setAttribute("aria-label", isDark() ? "Cambiar a tema claro" : "Cambiar a tema oscuro");
  syncThemeBtn();
  themeBtn.addEventListener("click", () => {
    root.dataset.theme = isDark() ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
    syncThemeBtn();
  });

  const nav = $("#nav");
  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 8), { passive: true });

  /* ------------------------------------------------------------------------
     Historias: una por problema, agrupadas por eje (Conectar, Medir, Construir)
     ------------------------------------------------------------------------ */
  const PROYECTOS = VERTICALES.flatMap((v) => v.grupos.flatMap((g) => g.proyectos.map((p) => ({ ...p, vertical: v }))));
  const proyecto = Object.fromEntries(PROYECTOS.map((p) => [p.id, p]));
  const conDemo = PROYECTOS.filter((p) => p.demo);
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const lista = (arr) => `<ul>${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;

  function historia(h, n) {
    const p = proyecto[h.caso];
    const propuesta = p && p.estado === "prop"; // todavía no está construido: se cuenta en futuro
    const demos = (h.demos || []).map((k) => conDemo.find((x) => x.demo === k)).filter(Boolean);
    return `
      <article class="historia reveal" id="${h.id}">
        <div class="historia-problema">
          <div class="label-sm">${String(n).padStart(2, "0")} · el problema</div>
          <h3>${esc(h.problema)}</h3>
          <div class="historia-bloque"><b>¿te suena?</b>${lista(h.teSuena)}</div>
        </div>
        <div class="historia-flecha" aria-hidden="true"><svg viewBox="0 0 48 16" width="48" height="16"><path d="M0 8h44M37 2l7 6-7 6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></div>
        <div class="historia-solucion">
          <div class="label-sm">${propuesta ? "lo que proponemos" : "lo que hicimos"}</div>
          <p>${esc(h.hicimos)}</p>
          <div class="historia-bloque"><b>${propuesta ? "qué va a cambiar" : "qué cambia"}</b>${lista(h.cambia)}</div>
        </div>
        <div class="historia-pie">
          <dl>
            <div><dt>dónde lo vimos</dt><dd>${esc(h.visto)}</dd></div>
            <div><dt>pasa también en</dt><dd>${esc(cap(h.tambien))}</dd></div>
          </dl>
          <div class="actions">
            ${demos.map((d) => `<button class="btn btn-secondary btn-sm" type="button" data-demo="${d.demo}" title="Demo con datos ficticios: ${esc(d.demoTitulo)}">${demos.length > 1 ? esc(d.demoTitulo) : "Ver cómo funciona"} <span class="arrow" aria-hidden="true">→</span></button>`).join("")}
            ${p ? `<a class="link-btn" href="../#caso-${p.vertical.id}">Ver el caso completo</a>` : ""}
          </div>
        </div>
      </article>`;
  }

  let n = 0;
  $("#historiasCount").textContent = HISTORIAS.length;
  $("#casosEjes").innerHTML = SERVICIOS.map((s, i) => {
    const k = HISTORIAS.filter((h) => h.eje === s.id).length;
    return k ? `<a href="#${s.verbo}"><span class="label-sm">0${i + 1}</span> ${esc(cap(s.verbo))} <span class="label-sm">${k}</span></a>` : "";
  }).join("");
  $("#historias").innerHTML = SERVICIOS.map((s, i) => {
    const hs = HISTORIAS.filter((h) => h.eje === s.id);
    if (!hs.length) return "";
    return `
      <section class="casos-eje${i % 2 ? " section-alt" : ""}" id="${s.verbo}" aria-labelledby="t-${s.verbo}">
        <div class="wrap">
          <div class="casos-eje-head">
            <div class="label">0${i + 1} · ${esc(s.t.toLowerCase())}</div>
            <h2 id="t-${s.verbo}">${esc(cap(s.verbo))}.</h2>
            <p class="lead">${esc(s.frase)}</p>
          </div>
          <div class="historias">${hs.map((h) => historia(h, ++n)).join("")}</div>
        </div>
      </section>`;
  }).join("");

  const io = "IntersectionObserver" in window && !reduced
    ? new IntersectionObserver((ents) => ents.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        io.unobserve(en.target);
      }), { threshold: .12 })
    : null;
  $$(".reveal").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));

  /* ------------------------------------------------------------------------
     Modal de demos
     ------------------------------------------------------------------------ */
  const modal = $("#demoModal");
  let lastFocus = null, currentKey = null;
  function openDemo(key) {
    const p = conDemo.find((x) => x.demo === key);
    if (!p || !DEMOS[key]) return;
    lastFocus = document.activeElement;
    currentKey = key;
    $("#demoTitle").textContent = p.demoTitulo;
    $("#demoSub").textContent = p.titulo;
    const body = $("#demoBody");
    body.innerHTML = `<span class="disclaimer">Demo ilustrativa con datos ficticios. No representa información de clientes.</span><div id="demoRoot"></div>`;
    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add("open"));
    document.body.style.overflow = "hidden";
    try { DEMOS[key]($("#demoRoot")); } catch (err) { $("#demoRoot").innerHTML = `<div class="alert alert-bad">No se pudo cargar la demo.</div>`; console.error(err); }
    history.replaceState(null, "", `#demo-${key}`);
    $(".modal-head [data-close]", modal).focus();
  }
  function closeDemo() {
    modal.classList.remove("open");
    modal.hidden = true;
    document.body.style.overflow = "";
    $("#demoBody").innerHTML = "";
    currentKey = null;
    history.replaceState(null, "", location.pathname + location.search);
    if (lastFocus) lastFocus.focus();
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-demo]");
    if (b) openDemo(b.dataset.demo);
  });
  $$("[data-close]", modal).forEach((el) => el.addEventListener("click", closeDemo));
  $("#demoShare").addEventListener("click", () => copy(`${location.origin}${location.pathname}#demo-${currentKey}`, "Enlace a la demo copiado"));
  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") return closeDemo();
    if (e.key !== "Tab") return;
    // Mantener el foco dentro del modal
    const f = $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', modal.querySelector(".modal-dialog"))
      .filter((el) => !el.disabled && el.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  function demoFromHash() {
    const dm = location.hash.match(/^#demo-(\w+)$/);
    if (dm && currentKey !== dm[1]) openDemo(dm[1]);
  }
  addEventListener("hashchange", demoFromHash);
  demoFromHash();

  // Las historias se dibujan con JS: si se llegó con #caja o #medir, ir ahí
  const destino = location.hash.length > 1 && !location.hash.startsWith("#demo-") && document.getElementById(location.hash.slice(1));
  if (destino) requestAnimationFrame(() => destino.scrollIntoView());
})();
