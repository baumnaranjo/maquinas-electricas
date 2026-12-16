// Motor de la ruleta: usa window.PREGUNTAS (banco) y window.GRUPOS (temas, opcional).
(() => {
  const $ = id => document.getElementById(id);
  const cv = $("cv"), ctx = cv.getContext("2d");
  const W = cv.width, CX = W / 2, CY = W / 2 + 14, R = W * 0.44;
  const BASE = window.PREGUNTAS;
  const gid = q => q.grupo || ("c" + q.clase);
  const grupos = (window.GRUPOS || []).slice();
  for (const q of BASE) if (!grupos.some(g => g.id === gid(q))) grupos.push({ id: gid(q), nombre: "Clase " + q.clase, corto: "C" + q.clase });
  const usados = grupos.filter(g => BASE.some(q => gid(q) === g.id));
  const gi = id => Math.max(0, usados.findIndex(g => g.id === id));
  const PAL = ["#2563eb", "#0d9488", "#7c3aed", "#d69624", "#be185d", "#4b4e54", "#0369a1"];
  const PAL2 = ["#1d4fbf", "#0a7a70", "#6428cc", "#b07d12", "#9d1250", "#363940", "#02557f"];
  const filtro = { grupo: "0", tipo: "0" };
  let usadas = new Set(), slices = [], ang = 0, spinning = false, hit = -1, anim = null;

  // botones de grupo
  const fg = $("fgrupo");
  fg.innerHTML = `<button data-f="grupo" data-v="0" class="on">Todos</button>` + usados.map(g => `<button data-f="grupo" data-v="${g.id}">${g.nombre}</button>`).join("");

  function disponibles() {
    return BASE.filter(p => (filtro.grupo === "0" || gid(p) === filtro.grupo) && (filtro.tipo === "0" || p.tipo === filtro.tipo));
  }
  function rebuild() {
    const d = disponibles();
    let pool = d.filter(p => p.tipo === "calculo" || !usadas.has(p.id));
    if (!pool.length) { usadas = new Set(); pool = d; }
    $("left").textContent = d.length ? `Quedan ${pool.length} de ${d.length} preguntas en juego (las de cálculo cambian sus datos en cada salida).` : "Sin preguntas con este filtro.";
    slices = pool.slice().sort(() => Math.random() - .5).slice(0, 12);
    hit = -1;
  }
  rebuild();

  function draw() {
    ctx.clearRect(0, 0, W, W);
    const n = slices.length || 1, step = 6.2832 / n;
    ctx.save(); ctx.translate(CX, CY); ctx.rotate(ang);
    for (let i = 0; i < n; i++) {
      const q = slices[i], a0 = i * step, a1 = a0 + step;
      let c = ["#ccc", "#bbb"];
      if (q) { const k = gi(gid(q)) % PAL.length; c = q.tipo === "calculo" ? ["#e05a1e", "#c24a14"] : [PAL[k], PAL2[k]]; }
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, R, a0, a1); ctx.closePath();
      ctx.fillStyle = (i === hit) ? "#d69624" : c[i % 2]; ctx.fill();
      ctx.strokeStyle = "#f6f5f0"; ctx.lineWidth = 3; ctx.stroke();
      if (q) {
        ctx.save(); ctx.rotate(a0 + step / 2); ctx.fillStyle = "#fff"; ctx.textAlign = "right"; ctx.textBaseline = "middle";
        ctx.font = `700 ${W * 0.034}px system-ui`;
        const t = q.titulo.length > 17 ? q.titulo.slice(0, 16) + "…" : q.titulo;
        ctx.fillText(t, R - 18, 0);
        ctx.font = `600 ${W * 0.026}px system-ui`; ctx.globalAlpha = .8;
        const g = usados[gi(gid(q))]; ctx.textAlign = "left"; ctx.fillText(g ? g.corto : "", W * 0.1, 0);
        ctx.restore();
      }
    }
    ctx.restore();
    ctx.lineWidth = 12; ctx.strokeStyle = "#4b4e54"; ctx.beginPath(); ctx.arc(CX, CY, R + 6, 0, 6.2832); ctx.stroke();
    ctx.fillStyle = "#4b4e54"; ctx.beginPath(); ctx.arc(CX, CY, W * 0.045, 0, 6.2832); ctx.fill();
    ctx.fillStyle = "#f1f0ea"; ctx.beginPath(); ctx.arc(CX, CY, W * 0.02, 0, 6.2832); ctx.fill();
    ctx.fillStyle = "#1b1d21"; ctx.beginPath(); ctx.moveTo(CX - 24, CY - R - 24); ctx.lineTo(CX + 24, CY - R - 24); ctx.lineTo(CX, CY - R + 22); ctx.closePath(); ctx.fill();
  }

  function startSpin() {
    spinning = true; hit = -1; $("spin").disabled = true;
    const n = slices.length, step = 6.2832 / n, target = Math.floor(Math.random() * n);
    const end0 = -Math.PI / 2 - (target + 0.5) * step + (Math.random() - .5) * step * .7;
    const from = ang, turns = 5 + Math.floor(Math.random() * 3);
    let to = end0 - Math.ceil((end0 - from) / 6.2832) * 6.2832;
    to -= turns * 6.2832;
    const dur = 4600, t0 = performance.now();
    anim = (now) => {
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 4);
      ang = from + (to - from) * e;
      if (k >= 1) { anim = null; spinning = false; hit = target; draw(); setTimeout(() => show(slices[target]), 700); }
    };
  }
  (function loop(now) { if (anim) anim(now); draw(); requestAnimationFrame(loop); })(performance.now());

  // ----- tarjeta -----
  let timerId = null, secs = 120;
  function show(q) {
    const g = q.gen();
    usadas.add(q.id);
    const gr = usados[gi(gid(q))];
    $("meta").innerHTML = `<span class="tag g${gi(gid(q)) % 7}">${gr.nombre}</span><span class="tag ${q.tipo === "calculo" ? "tk" : ""}" style="${q.tipo === "calculo" ? "" : "background:#6b6e75"}">${q.tipo === "calculo" ? "Cálculo" : "Concepto"}</span>`;
    $("titulo").textContent = q.titulo;
    $("q").textContent = g.enunciado; $("sol").textContent = g.solucion; $("sol").style.display = "none";
    if (window.renderMathInElement) for (const id of ["q", "sol"]) renderMathInElement($(id), { delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }], throwOnError: false, strict: false });
    $("ctrl").style.display = "flex";
    secs = q.tipo === "calculo" ? 240 : 90; tick(true);
    $("tgo").textContent = "Iniciar"; clearInterval(timerId);
    const li = document.createElement("li"); li.textContent = `${gr.nombre} · ${q.titulo}`; $("hist").prepend(li);
    $("spin").disabled = false;
  }
  function tick(init) {
    if (!init) secs = Math.max(0, secs - 1);
    $("timer").textContent = String(Math.floor(secs / 60)).padStart(2, "0") + ":" + String(secs % 60).padStart(2, "0");
    if (secs === 0) { clearInterval(timerId); $("tgo").textContent = "Iniciar"; }
  }
  $("tgo").onclick = () => {
    if (timerId && $("tgo").textContent === "Pausa") { clearInterval(timerId); timerId = null; $("tgo").textContent = "Seguir"; return; }
    clearInterval(timerId); timerId = setInterval(() => tick(false), 1000); $("tgo").textContent = "Pausa";
  };
  $("reveal").onclick = () => { $("sol").style.display = "block"; clearInterval(timerId); };
  $("again").onclick = spin;
  $("spin").onclick = spin;
  function spin() {
    if (spinning) return;
    clearInterval(timerId); rebuild(); if (!slices.length) return; startSpin();
    $("meta").textContent = "Girando…"; $("titulo").textContent = ""; $("q").textContent = ""; $("sol").style.display = "none"; $("ctrl").style.display = "none";
  }
  document.querySelectorAll("button[data-f]").forEach(b => b.onclick = () => {
    filtro[b.dataset.f] = b.dataset.v;
    document.querySelectorAll(`button[data-f="${b.dataset.f}"]`).forEach(x => x.classList.toggle("on", x === b));
    rebuild(); draw();
  });
})();
