// Portafolio elyu14 — cristal 3D, roturas en pedazos de cristal y cargas entre vistas.
const $ = (s, el = document) => el.querySelector(s);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches || location.search.includes("quieto");
const pad3 = (n) => String(Math.round(n)).padStart(3, "0");

/* ───────────────────────── Proyectos ───────────────────────── */
const P = [
  {
    id: "astra", title: "ASTRA Rocketry", tags: "Next.js · Three.js · LoRa", status: "En vivo", year: "2026",
    cover: "capturas/astra/02-repeticion-vuelo-escritorio.png", pos: "top left",
    meta: [["Tipo", "Sitio web + telemetría"], ["Rol", "Diseño, firmware y web"], ["Stack", "Next.js, Three.js, Supabase, C++"], ["Estado", "En vivo, probado en vuelo"]],
    desc: "Sitio y telemetría del equipo representativo de cohetería de la Universidad Iberoamericana. Del radio del cohete al navegador de cualquiera, en vivo.",
    points: [
      "Estación terrena propia: una placa RP2040 con radio LoRa valida cada paquete y lo manda al navegador.",
      "Retransmisión en vivo para cualquiera con Supabase Realtime.",
      "Hecho para el desierto: sin internet graba todo y lo sube al reconectar.",
      "Repetición del vuelo con actitud en 3D y reconstrucción física de los tramos sin señal, siempre marcados como estimados.",
      "Probado en un vuelo real en Laguna Salada, Baja California, en octubre de 2026.",
    ],
    links: [["Ver sitio en vivo ↗", "https://astra-rocketry.vercel.app"]],
    gallery: [
      { src: "capturas/astra/02-repeticion-vuelo-escritorio.png", cap: "Repetición del vuelo" },
      { pair: [["capturas/astra/01-inicio-escritorio.png", "Inicio"], ["capturas/astra/04-vuelos-escritorio.png", "Vuelos grabados"]] },
      { src: "capturas/astra/03-inicio-celular.png", cap: "Celular", narrow: true },
    ],
  },
  {
    id: "aegis", title: "AEGIS", tags: "Python · IA · MITRE ATT&CK", status: "Código abierto", year: "2026",
    cover: "capturas/aegis/03-simulacion-ataque.png",
    meta: [["Tipo", "Herramienta de seguridad"], ["Rol", "Todo"], ["Stack", "Python, Claude u Ollama, YAML"], ["Estado", "Código abierto · 39 pruebas"]],
    desc: "Guardián de ciberseguridad personal con IA: engaña, detecta y responde. Pensado para la era de los agentes de IA.",
    points: [
      "Honeytokens: archivos trampa que avisan en cuanto alguien los toca, con el proceso culpable.",
      "Auditoría de agentes de IA: servidores MCP, prompt injection, Unicode oculto y AI-BOM.",
      "SOC autónomo con reglas mapeadas a 28 técnicas de MITRE ATT&CK y niveles de respuesta.",
      "Privacidad primero: todo lo que va a un modelo en la nube se redacta antes.",
    ],
    links: [["Ver código ↗", "https://github.com/elyu14/aegis"]],
    gallery: [
      { src: "capturas/aegis/03-simulacion-ataque.png", cap: "Simulación de ataque sobre un señuelo" },
      { pair: [["capturas/aegis/02-senuelos.png", "Señuelos y disparos"], ["capturas/aegis/01-resumen.png", "Resumen"]] },
    ],
  },
  {
    id: "alia", title: "Alia", tags: "Expo · React Native · IA", status: "App personal", year: "2026",
    cover: "capturas/alia/portada.png",
    meta: [["Tipo", "App móvil Android"], ["Rol", "Diseño y desarrollo"], ["Stack", "Expo, React Native, SQLite, Supabase, Gemini"], ["Estado", "En uso diario"]],
    desc: "Mi app todo en uno de salud, gimnasio, nutrición y agenda. Funciona sin internet y usa IA para armar comidas y planes.",
    points: [
      "Nutrición con anillo de calorías y macros, escáner de códigos de barras y foto de la comida analizada con IA.",
      "Asistente IA: recetas con lo que hay en la despensa y plan semanal de comidas con lista del súper y running.",
      "Gym con rutinas, sesiones guiadas y búsqueda de ejercicios en español.",
      "Salud conectada al reloj por Health Connect: pasos, sueño y calorías activas.",
      "Primero local con SQLite y sincronización a Supabase cuando hay internet.",
    ],
    links: [],
    note: "Capturas de mi propio uso; los datos personales de salud están ocultos.",
    gallery: [
      { phones: [["capturas/alia/01-inicio.png", "Inicio"], ["capturas/alia/02-nutricion.png", "Nutrición"], ["capturas/alia/03-gym.png", "Gym"], ["capturas/alia/04-asistente-ia.png", "Asistente IA"]] },
    ],
  },
  {
    id: "tienda", title: "Tienda interna", tags: "PHP · PostgreSQL · Clip", status: "En producción", year: "2025",
    cover: "capturas/tienda/01-catalogo.png",
    meta: [["Tipo", "E-commerce para empresa"], ["Rol", "Desarrollo completo"], ["Stack", "PHP, PostgreSQL, Entra ID, Clip"], ["Estado", "En producción"]],
    desc: "Tienda para que el personal de una empresa compre con precio especial, con pagos reales e inventario por almacén.",
    points: [
      "Carrito con apartado temporal del inventario y tope mensual por persona.",
      "Pagos con Clip por enlace o QR; un webhook confirma y una tarea concilia los pendientes.",
      "Inventario por almacén, lotes, mermas con aprobación y cupones.",
      "Cinco roles: cliente y administradores de productos, almacén, descuentos y sistema.",
    ],
    links: [],
    note: "Capturas en entorno local con datos de prueba. No se publica código ni información de la empresa.",
    gallery: [
      { src: "capturas/tienda/01-catalogo.png", cap: "Catálogo" },
      { pair: [["capturas/tienda/02-carrito.png", "Carrito"], ["capturas/tienda/02b-pago-clip.png", "Pago con Clip"]] },
      { pair: [["capturas/tienda/03-inventario.png", "Inventario"], ["capturas/tienda/04-usuarios-roles.png", "Usuarios y roles"]] },
    ],
  },
  {
    id: "evaluaciones", title: "Evaluaciones", tags: "PHP · Entra ID · Power Automate", status: "En producción", year: "2025",
    cover: "capturas/evaluaciones/03-evaluacion-revision.png",
    meta: [["Tipo", "Sistema interno de RH"], ["Rol", "Desarrollo completo"], ["Stack", "PHP, PostgreSQL, Entra ID"], ["Estado", "En producción"]],
    desc: "Evaluación de desempeño por objetivos en la que evaluador y colaborador avanzan juntos, fase por fase, con doble firma.",
    points: [
      "Cinco fases: objetivos, tres revisiones de avance y cierre.",
      "Cada fase avanza solo cuando firman las dos partes; quien no está de acuerdo rechaza con motivo.",
      "Al firmar se bloquean los campos, se avisa por correo y todo queda en el historial.",
    ],
    links: [],
    note: "Capturas en entorno local con personas y objetivos inventados.",
    gallery: [
      { src: "capturas/evaluaciones/01-flujo-firmas.png", cap: "Flujo de firmas" },
      { pair: [["capturas/evaluaciones/02-tablero.png", "Tablero"], ["capturas/evaluaciones/03-evaluacion-revision.png", "Revisión"]] },
    ],
  },
  {
    id: "pdf", title: "PDF → Excel", tags: "Python · pdfplumber · openpyxl", status: "Código abierto", year: "2026",
    cover: "pdf-a-excel/capturas/01-antes-y-despues.png",
    meta: [["Tipo", "Automatización"], ["Rol", "Todo"], ["Stack", "Python, pdfplumber, openpyxl"], ["Estado", "Código abierto"]],
    desc: "Una carpeta de comprobantes de transferencia convertida en un Excel listo en segundos, en vez de copiar a mano.",
    points: [
      "Extrae folio, fecha, beneficiario, banco, concepto, rastreo e importe.",
      "Formato de moneda, filtros y total con fórmula.",
      "Los PDF que no puede leer van a una hoja «Revisar» con el motivo, sin detener el proceso.",
    ],
    links: [["Ver código ↗", "https://github.com/elyu14/portafolio/tree/main/pdf-a-excel"]],
    note: "Comprobantes ficticios, sin datos bancarios reales.",
    gallery: [
      { src: "pdf-a-excel/capturas/01-antes-y-despues.png", cap: "Antes y después" },
      { pair: [["pdf-a-excel/capturas/02-comprobante-ejemplo.png", "Comprobante de ejemplo"], ["pdf-a-excel/capturas/03-resultado-excel.png", "Resultado"]] },
    ],
  },
];

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const N = P.length, nn = (i) => String(i + 1).padStart(2, "0");
$("#work").innerHTML = `
  <section class="work snap" data-name="Trabajo" id="trabajo">
    <div class="work-head">
      <h2>Trabajo<sup class="mono">(${nn(N - 1)})</sup></h2>
      <p class="mono">PASA EL MOUSE PARA VER · CLIC PARA ABRIR<br>LOS SISTEMAS DE EMPRESA USAN DATOS DE PRUEBA</p>
    </div>
    <div class="work-grid">
      <ol class="wlist">${P.map((p, i) => `
        <li><button class="wrow" data-i="${i}" data-cursor="ABRIR">
          <span class="wnum mono">${nn(i)}</span>
          <span class="wname"><span class="wtitle">${esc(p.title)}</span><span class="wtags mono">${esc(p.tags)}</span></span>
          <span class="wyear mono">${p.year} ↗</span>
        </button></li>`).join("")}
      </ol>
      <article class="card wprev" tabindex="0" data-i="0" data-cursor="ROMPER">
        <div class="card-top mono"><span id="wFig">FIG. 01</span><span id="wStatus"></span></div>
        <div class="card-img">${P.map((p, i) => `<img src="${p.cover}" alt="${esc(p.title)}" decoding="async" class="${i ? "" : "on"}" style="object-position:${p.pos || "top center"}">`).join("")}</div>
        <div class="card-body"><span class="wdesc" id="wDesc"></span><span class="open mono">Abrir ↗</span></div>
      </article>
    </div>
  </section>`;

/* Índice: la vista previa sigue al mouse y rota sola cuando nadie la mueve */
const prev = $(".wprev"), rows = [...document.querySelectorAll(".wrow")], pimgs = [...prev.querySelectorAll(".card-img img")];
let act = -1, userHover = false;
function setActive(i) {
  if (i === act) return;
  act = i; prev.dataset.i = i;
  rows.forEach((r, k) => r.classList.toggle("on", k === i));
  pimgs.forEach((im, k) => im.classList.toggle("on", k === i));
  $("#wFig").textContent = `FIG. ${nn(i)} — ${P[i].title.toUpperCase()}`;
  $("#wStatus").textContent = P[i].status.toUpperCase();
  $("#wDesc").textContent = P[i].desc;
}
setActive(0);
rows.forEach((r) => {
  r.addEventListener("pointerenter", () => { userHover = true; setActive(+r.dataset.i); });
  r.addEventListener("focus", () => setActive(+r.dataset.i));
  r.addEventListener("click", (e) => { setActive(+r.dataset.i); openProject(+r.dataset.i); });
});
$(".wlist").addEventListener("pointerleave", () => (userHover = false));
prev.addEventListener("pointerenter", () => (userHover = true));
prev.addEventListener("pointerleave", () => (userHover = false));
setInterval(() => { if (!userHover && !document.body.classList.contains("locked") && document.visibilityState === "visible") setActive((act + 1) % N); }, 3600);

/* ───────────────────────── Captura de un elemento a un canvas ─────────────────────────
   Pinta fondos, bordes, imágenes y texto palabra por palabra, para que los pedazos
   de cristal lleven exactamente lo que había en pantalla. */
function snapshot(root) {
  const R0 = root.getBoundingClientRect();
  const sh = /(rgba?\([^)]*\))\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+0px/.exec(getComputedStyle(root).boxShadow);
  const sx = sh ? +sh[2] : 0, sy = sh ? +sh[3] : 0;
  const R = { left: Math.min(R0.left, R0.left + sx), top: Math.min(R0.top, R0.top + sy) };
  R.right = Math.max(R0.right, R0.right + sx); R.bottom = Math.max(R0.bottom, R0.bottom + sy);
  R.width = R.right - R.left; R.height = R.bottom - R.top;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(R.width * dpr)); c.height = Math.max(1, Math.round(R.height * dpr));
  const ctx = c.getContext("2d");
  ctx.scale(dpr, dpr);
  if (sh) { ctx.fillStyle = sh[1]; ctx.fillRect(R0.left - R.left + sx, R0.top - R.top + sy, R0.width, R0.height); }
  const inView = (r) => r.right > R.left && r.left < R.right && r.bottom > R.top && r.top < R.bottom && r.width > 0 && r.height > 0;
  const solid = (col) => col && col !== "transparent" && !/rgba\([^)]*,\s*0\)$/.test(col);

  function paint(el, alpha) {
    if (el.tagName === "IMG" && el.parentElement.classList.contains("card-img") && el.parentElement.children.length > 1 && !el.classList.contains("on")) return;
    const s = getComputedStyle(el);
    if (s.display === "none" || s.visibility === "hidden") return;
    const a = alpha * parseFloat(s.opacity);
    if (a < 0.03) return;
    const r = el.getBoundingClientRect();
    const x = r.left - R.left, y = r.top - R.top;
    ctx.globalAlpha = a;
    if (inView(r)) {
      if (solid(s.backgroundColor)) { ctx.fillStyle = s.backgroundColor; ctx.fillRect(x, y, r.width, r.height); }
      for (const [side, w, col, st] of [
        ["t", s.borderTopWidth, s.borderTopColor, s.borderTopStyle], ["b", s.borderBottomWidth, s.borderBottomColor, s.borderBottomStyle],
        ["l", s.borderLeftWidth, s.borderLeftColor, s.borderLeftStyle], ["r", s.borderRightWidth, s.borderRightColor, s.borderRightStyle]]) {
        const bw = parseFloat(w); if (!bw || st !== "solid") continue;
        ctx.fillStyle = col;
        if (side === "t") ctx.fillRect(x, y, r.width, bw);
        if (side === "b") ctx.fillRect(x, y + r.height - bw, r.width, bw);
        if (side === "l") ctx.fillRect(x, y, bw, r.height);
        if (side === "r") ctx.fillRect(x + r.width - bw, y, bw, r.height);
      }
      if (el.tagName === "IMG" && el.complete && el.naturalWidth) {
        ctx.save();
        ctx.beginPath(); ctx.rect(x, y, r.width, r.height); ctx.clip();
        ctx.filter = s.filter !== "none" ? s.filter : "none";
        const sc = s.objectFit === "cover" ? Math.max(r.width / el.naturalWidth, r.height / el.naturalHeight) : r.width / el.naturalWidth;
        ctx.drawImage(el, x, y, el.naturalWidth * sc, el.naturalHeight * sc);
        ctx.restore();
      }
    }
    const clip = s.overflow !== "visible";
    if (clip) { ctx.save(); ctx.beginPath(); ctx.rect(x, y, r.width, r.height); ctx.clip(); }
    for (const n of el.childNodes) {
      if (n.nodeType === 1) paint(n, a);
      else if (n.nodeType === 3 && n.nodeValue.trim()) paintText(n, s, a);
    }
    if (clip) ctx.restore();
  }
  function paintText(node, s, a) {
    ctx.globalAlpha = a;
    ctx.font = `${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
    ctx.fillStyle = s.color;
    ctx.textBaseline = "middle";
    try { ctx.letterSpacing = s.letterSpacing === "normal" ? "0px" : s.letterSpacing; } catch {}
    const txt = node.nodeValue, range = document.createRange();
    const re = /\S+/g; let m;
    while ((m = re.exec(txt))) {
      range.setStart(node, m.index); range.setEnd(node, m.index + m[0].length);
      const r = range.getBoundingClientRect();
      if (!inView(r)) continue;
      let w = m[0];
      if (s.textTransform === "uppercase") w = w.toUpperCase();
      ctx.fillText(w, r.left - R.left, r.top - R.top + r.height / 2);
    }
  }
  paint(root, 1);
  return { canvas: c, rect: R };
}

/* ───────────────────────── WebGL ───────────────────────── */
let gl = null;
try { gl = await initGL(); } catch (e) { console.warn("Sin 3D:", e); }

async function initGL() {
  const THREE = await import("three");
  const { RoomEnvironment } = await import("three/addons/environments/RoomEnvironment.js");
  const { Delaunay } = await import("d3-delaunay");

  const canvas = $("#gl");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
  scene.add(new THREE.AmbientLight(0xffffff, 0.6));
  const sun = new THREE.DirectionalLight(0xffffff, 2.2); sun.position.set(0.4, 1, 0.8); scene.add(sun);

  const FOV = 30;
  const camera = new THREE.PerspectiveCamera(FOV, 1, 5, 20000);
  let W = 1, H = 1;
  function resize() {
    W = canvas.clientWidth || innerWidth; H = canvas.clientHeight || innerHeight;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.position.set(0, 0, (H / 2) / Math.tan(THREE.MathUtils.degToRad(FOV / 2)));
    camera.updateProjectionMatrix();
  }
  resize(); addEventListener("resize", resize);
  const toWorld = (x, y) => [x - W / 2, H / 2 - y];

  /* ── Cristal del héroe: 80 caras que se separan ── */
  const slot = $("#crystalSlot");
  const crystal = new THREE.Group(); scene.add(crystal);
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0xffffff, roughness: 0.06, metalness: 0.05, transparent: true, opacity: 0.42, side: THREE.DoubleSide,
    clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 2.4, iridescence: 0.35, iridescenceIOR: 1.25, flatShading: true,
  });
  const edgeMat = new THREE.LineBasicMaterial({ color: 0x0a0a0a, transparent: true, opacity: 0.9 });
  const base = new THREE.IcosahedronGeometry(1, 1).toNonIndexed();
  const faces = [];
  const pos = base.attributes.position;
  for (let i = 0; i < pos.count; i += 3) {
    const a = new THREE.Vector3().fromBufferAttribute(pos, i), b = new THREE.Vector3().fromBufferAttribute(pos, i + 1), c = new THREE.Vector3().fromBufferAttribute(pos, i + 2);
    const ctr = a.clone().add(b).add(c).divideScalar(3);
    const g = new THREE.BufferGeometry().setFromPoints([a.sub(ctr), b.sub(ctr), c.sub(ctr)]);
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, glass);
    m.add(new THREE.LineSegments(new THREE.EdgesGeometry(g), edgeMat));
    m.position.copy(ctr);
    crystal.add(m);
    faces.push({ m, home: ctr.clone(), dir: ctr.clone().normalize(), k: 0.5 + Math.random() * 2.4,
      axis: new THREE.Vector3(Math.random() - .5, Math.random() - .5, Math.random() - .5).normalize(), spin: (Math.random() - .5) * 7 });
  }
  const core = new THREE.Mesh(new THREE.TorusKnotGeometry(0.34, 0.085, 160, 10, 2, 3), new THREE.MeshBasicMaterial({ color: 0x0a0a0a, wireframe: true, transparent: true, opacity: 0.85 }));
  crystal.add(core);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.004, 4, 160), new THREE.MeshBasicMaterial({ color: 0x0a0a0a, transparent: true, opacity: 0.5 }));
  ring.rotation.x = Math.PI / 2.3; crystal.add(ring);

  let e = 0, ev = 0, target = 0, hover = false, breaks = 0, explodeUntil = 0;
  const mouse = { x: 0, y: 0 };
  addEventListener("pointermove", (ev) => { mouse.x = ev.clientX / innerWidth - .5; mouse.y = ev.clientY / innerHeight - .5; });
  slot.addEventListener("pointerenter", () => (hover = true));
  slot.addEventListener("pointerleave", () => (hover = false));
  slot.addEventListener("click", () => {
    explodeUntil = performance.now() + 750; ev += 0.09;
    $("#breaks").textContent = "ROTURAS: " + pad3(++breaks);
  });

  /* ── Pedazos de cristal ── */
  const bursts = [];
  function shatter(rect, texCanvas, origin, opt = {}) {
    if (reduce) return;
    const { left: x, top: y, width: w, height: h } = rect;
    const tex = new THREE.CanvasTexture(texCanvas); tex.colorSpace = THREE.SRGBColorSpace;
    const ox = clamp(origin.x, x, x + w), oy = clamp(origin.y, y, y + h);
    const maxR = Math.hypot(Math.max(ox - x, x + w - ox), Math.max(oy - y, y + h - oy));
    const pts = [[x, y], [x + w, y], [x, y + h], [x + w, y + h], [ox, oy]];
    const rings = opt.rings ?? 7;
    for (let r = 1; r <= rings; r++) {
      const rad = maxR * Math.pow(r / rings, 1.5), n = 5 + r * 3, off = Math.random() * 6;
      for (let i = 0; i < n; i++) {
        const ang = ((i + off + Math.random() * 0.6) / n) * Math.PI * 2, rr = rad * (0.8 + Math.random() * 0.4);
        pts.push([clamp(ox + Math.cos(ang) * rr, x, x + w), clamp(oy + Math.sin(ang) * rr, y, y + h)]);
      }
    }
    for (let i = 1; i < 8; i++) { const f = i / 8; pts.push([x + w * f, y], [x + w * f, y + h], [x, y + h * f], [x + w, y + h * f]); }
    const tri = Delaunay.from(pts).triangles;
    const depth = opt.depth ?? 8;
    const faceMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true });
    const sideMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, metalness: 0.3, clearcoat: 1, transparent: true, envMapIntensity: 2 });
    const lineMat = new THREE.LineBasicMaterial({ color: 0x0a0a0a, transparent: true, opacity: 0.55 });
    const group = { shards: [], mats: [faceMat, sideMat, lineMat], tex, t: 0, life: opt.life ?? 1.7 };
    for (let i = 0; i < tri.length; i += 3) {
      const p = [pts[tri[i]], pts[tri[i + 1]], pts[tri[i + 2]]];
      const area = Math.abs((p[1][0] - p[0][0]) * (p[2][1] - p[0][1]) - (p[2][0] - p[0][0]) * (p[1][1] - p[0][1])) / 2;
      if (area < 6) continue;
      const cx = (p[0][0] + p[1][0] + p[2][0]) / 3, cy = (p[0][1] + p[1][1] + p[2][1]) / 3;
      const shape = new THREE.Shape();
      shape.moveTo(p[0][0] - cx, cy - p[0][1]); shape.lineTo(p[1][0] - cx, cy - p[1][1]); shape.lineTo(p[2][0] - cx, cy - p[2][1]); shape.closePath();
      const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
      g.translate(0, 0, -depth);
      const ps = g.attributes.position, uv = g.attributes.uv;
      for (let j = 0; j < ps.count; j++) uv.setXY(j, (ps.getX(j) + cx - x) / w, 1 - (cy - ps.getY(j) - y) / h);
      const mesh = new THREE.Mesh(g, [faceMat, sideMat]);
      mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(g), lineMat));
      const [wx, wy] = toWorld(cx, cy);
      mesh.position.set(wx, wy, 0);
      scene.add(mesh);
      const dx = cx - ox, dy = -(cy - oy), dist = Math.hypot(dx, dy) || 1;
      const falloff = 1 - 0.55 * (dist / (maxR || 1));
      const sp = (260 + Math.random() * 760) * falloff * (opt.power ?? 1);
      group.shards.push({
        mesh, delay: (dist / (maxR || 1)) * 0.22,
        v: new THREE.Vector3((dx / dist) * sp, (dy / dist) * sp + 180 + Math.random() * 260, 120 + Math.random() * 620),
        av: new THREE.Vector3((Math.random() - .5) * 9, (Math.random() - .5) * 9, (Math.random() - .5) * 6),
      });
    }
    let shown; group.shown = new Promise((r) => (shown = r)); group.ready = shown;
    bursts.push(group);
    return Promise.race([group.shown, wait(200)]);
  }

  const clock = new THREE.Clock();
  let crystalOn = false;
  function tick() {
    if (canvas.clientWidth !== W || canvas.clientHeight !== H) resize();
    const dt = Math.min(clock.getDelta(), 1 / 30);
    const now = performance.now();

    // Cristal
    const r = slot.getBoundingClientRect();
    const visible = crystalOn && r.bottom > 0 && r.top < H && r.width > 0;
    crystal.visible = visible;
    if (visible) {
      target = now < explodeUntil ? 1 : hover ? 0.07 : 0;
      ev += (target - e) * 0.16 * dt * 60; ev *= Math.pow(0.8, dt * 60); e += ev * dt * 60;
      const s = Math.min(r.width, r.height) * 0.3;
      const [wx, wy] = toWorld(r.left + r.width / 2, r.top + r.height / 2);
      crystal.position.set(wx, wy, 0); crystal.scale.setScalar(s);
      crystal.rotation.y += dt * (0.22 + mouse.x * 0.8);
      crystal.rotation.x += ((mouse.y * 0.8) - crystal.rotation.x) * 0.04;
      crystal.rotation.z += ((-mouse.x * 0.3) - crystal.rotation.z) * 0.04;
      for (const f of faces) {
        f.m.position.copy(f.home).addScaledVector(f.dir, e * f.k);
        f.m.quaternion.setFromAxisAngle(f.axis, e * f.spin);
      }
      core.rotation.x += dt * 0.6; core.rotation.y += dt * 0.9;
      core.scale.setScalar(1 + e * 0.5);
      ring.rotation.z += dt * 0.3;
    }

    // Pedazos
    for (let b = bursts.length - 1; b >= 0; b--) {
      const g = bursts[b]; g.t += dt;
      for (const s of g.shards) {
        if (g.t < s.delay) continue;
        s.v.y -= 2300 * dt;
        s.mesh.position.addScaledVector(s.v, dt);
        s.mesh.rotation.x += s.av.x * dt; s.mesh.rotation.y += s.av.y * dt; s.mesh.rotation.z += s.av.z * dt;
      }
      const fade = 1 - clamp((g.t - (g.life - 0.55)) / 0.55, 0, 1);
      g.mats[0].opacity = fade; g.mats[1].opacity = fade * 0.9; g.mats[2].opacity = fade * 0.55;
      if (g.t > g.life) {
        for (const s of g.shards) { scene.remove(s.mesh); s.mesh.geometry.dispose(); s.mesh.children[0].geometry.dispose(); }
        g.mats.forEach((m) => m.dispose()); g.tex.dispose();
        bursts.splice(b, 1);
      }
    }
    renderer.render(scene, camera);
    for (const g of bursts) if (g.ready) { g.ready(); g.ready = null; }
    requestAnimationFrame(tick);
  }
  tick();

  return { shatter, setCrystal: (v) => (crystalOn = v) };
}

/* Rompe un elemento en cristales (o sólo lo oculta si no hay 3D). */
async function breakEl(el, origin, opt) {
  if (!gl || reduce) return;
  const { canvas, rect } = snapshot(el);
  await gl.shatter(rect, canvas, origin || { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }, opt);
}

/* Ajusta un título de una línea al ancho disponible (y alto, si se indica). */
function fit(el) {
  const par = el.parentElement, ps = getComputedStyle(par);
  const avail = par.clientWidth - parseFloat(ps.paddingLeft) - parseFloat(ps.paddingRight);
  el.style.fontSize = "100px";
  let fs = (100 * avail) / el.offsetWidth;
  if (el.dataset.maxh) fs = Math.min(fs, par.clientHeight / +el.dataset.maxh);
  el.style.fontSize = Math.max(28, Math.min(fs, +(el.dataset.max || 220))) + "px";
}
const fitAll = () => document.querySelectorAll(".fit").forEach(fit);

/* ───────────────────────── Cursor, reloj, apariciones ───────────────────────── */
const cur = $("#cursor"), curLabel = $("#cursorLabel");
let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
addEventListener("pointermove", (e) => {
  tx = e.clientX; ty = e.clientY;
  const t = e.target.closest?.("[data-cursor]");
  cur.classList.toggle("big", !!t);
  curLabel.textContent = t ? t.dataset.cursor : `X ${String(Math.round(tx)).padStart(4, "0")} · Y ${String(Math.round(ty)).padStart(4, "0")}`;
});
(function loop() { cx += (tx - cx) * 0.22; cy += (ty - cy) * 0.22; cur.style.transform = `translate(${cx}px, ${cy}px)`; requestAnimationFrame(loop); })();

// Reloj: el de arriba es mi hora (CDMX); el de contacto, la hora de quien visita.
const hora = (tz) => new Intl.DateTimeFormat("es-MX", { hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23", ...(tz ? { timeZone: tz } : {}) }).format(new Date());
const tick2 = () => { $("#clock").textContent = "CDMX " + hora("America/Mexico_City"); $("#clock2").textContent = "TU HORA " + hora(); };
tick2(); setInterval(tick2, 1000);
$("#year").textContent = new Date().getFullYear();

const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: 0.15 });
document.querySelectorAll(".reveal, .contact-title").forEach((el) => io.observe(el));
new IntersectionObserver(([x]) => x.isIntersecting && document.querySelector(".contact").classList.add("ready"), { threshold: 0.3 }).observe($(".contact"));

/* ───────────────────────── Contadores de carga ───────────────────────── */
async function countTo(numEl, barEl, logEl, lines, ms) {
  const t0 = performance.now();
  logEl.innerHTML = "";
  let shown = 0;
  await new Promise((done) => {
    (function step() {
      const k = clamp((performance.now() - t0) / ms, 0, 1), v = easeOut(k) * 100;
      numEl.textContent = pad3(v); barEl.style.width = v + "%";
      while (shown < lines.length && k >= shown / lines.length) { logEl.innerHTML += `<div>&gt; ${lines[shown]} <b>ok</b></div>`; shown++; }
      k < 1 ? requestAnimationFrame(step) : done();
    })();
  });
}
const preload = (srcs) => Promise.all(srcs.map((s) => new Promise((r) => { const i = new Image(); i.onload = i.onerror = r; i.src = s; })));

/* ───────────────────────── Arranque ───────────────────────── */
const boot = $("#boot");
document.body.classList.add("locked");
await Promise.all([
  countTo($("#bootNum"), $("#bootBar"), $("#bootLog"), ["cargando tipografías", "compilando cristal 3D", `montando ${P.length} proyectos`, "verificando datos de prueba", "sistema listo"], reduce ? 300 : 1700),
  document.fonts.ready,
  preload(P.map((p) => p.cover)),
]);
fitAll(); addEventListener("resize", fitAll);
await wait(150);
await breakEl(boot, { x: innerWidth / 2, y: innerHeight * 0.62 }, { rings: 8, depth: 14, power: 1.2, life: 1.6 });
boot.remove();
document.body.classList.remove("locked");
document.body.classList.add("ready");
gl?.setCrystal(true);
setTimeout(() => document.querySelectorAll(".hero .reveal").forEach((el) => el.classList.add("in")), 350);

/* ───────────────────────── Abrir y cerrar proyectos ───────────────────────── */
const loader = $("#loader"), detail = $("#detail");
let busy = false, openIdx = -1;

function renderDetail(i) {
  const p = P[i];
  const img = (src, cap, cls = "") => `<figure class="${cls}"><img src="${src}" alt="${esc(cap)}"><figcaption class="mono"><span>${esc(cap)}</span><span>${esc(p.title)}</span></figcaption></figure>`;
  $("#dIdx").textContent = `${nn(i)} / ${nn(N - 1)} — ${p.title.toUpperCase()}`;
  $("#dInner").innerHTML = `
    <div class="d-kicker mono">${esc(p.tags)} · ${p.year}</div>
    <h2 class="d-title" id="dTitle" data-max="200">${esc(p.title)}</h2>
    <div class="d-meta mono">${p.meta.map(([k, v]) => `<div><span>${esc(k)}</span><span>${esc(v)}</span></div>`).join("")}</div>
    <div class="d-cols">
      <div>
        <p class="d-desc">${esc(p.desc)}</p>
        ${p.links.length ? `<div class="d-links mono">${p.links.map(([t, h]) => `<a href="${h}" target="_blank" rel="noopener" data-cursor="IR">${esc(t)}</a>`).join("")}</div>` : ""}
        ${p.note ? `<p class="d-note mono">${esc(p.note)}</p>` : ""}
      </div>
      <ul class="d-list">${p.points.map((t, k) => `<li><span>${pad3(k + 1).slice(1)}</span>${esc(t)}</li>`).join("")}</ul>
    </div>
    <div class="d-gallery">${p.gallery.map((g) => g.phones
      ? `<figure class="phones">${g.phones.map(([s, c]) => img(s, c)).join("")}</figure>`
      : g.pair
      ? `<figure class="half-wrap">${g.pair.map(([s, c]) => img(s, c)).join("")}</figure>`
      : img(g.src, g.cap, g.narrow ? "narrow" : "")).join("")}</div>`;
  detail.querySelectorAll("figure.narrow").forEach((f) => (f.style.maxWidth = "420px"));
}

async function openProject(i, origin) {
  if (busy) return; busy = true; openIdx = i;
  const card = prev, p = P[i];
  await breakEl(card, origin, { rings: 6, depth: 10, power: 1 });
  card.style.visibility = "hidden";
  gl?.setCrystal(false);
  document.body.classList.add("locked");
  await wait(reduce ? 0 : 380);

  $("#loaderIdx").textContent = nn(i) + " / " + nn(N - 1);
  $("#loaderName").textContent = p.title;
  loader.classList.add("on");
  if (!reduce) loader.animate([{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: 650, easing: "cubic-bezier(.16,1,.3,1)" });
  renderDetail(i);
  await Promise.all([
    countTo($("#loaderNum"), $("#loaderBar"), $("#loaderLog"), ["abriendo " + p.id, "cargando capturas", "armando vista"], reduce ? 200 : 1100),
    preload(p.gallery.flatMap((g) => (g.phones || g.pair ? (g.phones || g.pair).map((x) => x[0]) : [g.src]))),
  ]);
  detail.classList.add("on"); detail.scrollTop = 0; fit($("#dTitle"));
  await new Promise(requestAnimationFrame);
  await breakEl(loader, { x: innerWidth / 2, y: innerHeight / 2 }, { rings: 8, depth: 14, power: 1.15, life: 1.8 });
  loader.classList.remove("on");
  card.style.visibility = "";
  $("#dClose").focus({ preventScroll: true });
  busy = false;
}

async function closeProject(origin) {
  if (busy || openIdx < 0) return; busy = true;
  await breakEl(detail, origin, { rings: 8, depth: 14, power: 1.2, life: 1.8 });
  detail.classList.remove("on");
  document.body.classList.remove("locked");
  gl?.setCrystal(true);
  rows[openIdx]?.focus({ preventScroll: true });
  openIdx = -1;
  await wait(200);
  busy = false;
}

document.querySelectorAll(".card").forEach((c) => {
  c.addEventListener("click", (e) => openProject(+c.dataset.i, { x: e.clientX, y: e.clientY }));
  c.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openProject(+c.dataset.i); } });
});
$("#dClose").addEventListener("click", (e) => closeProject(e.clientX ? { x: e.clientX, y: e.clientY } : undefined));
addEventListener("keydown", (e) => { if (e.key === "Escape") closeProject(); });

/* ───────────────────────── Secciones y contacto ───────────────────────── */
const snaps = [...document.querySelectorAll(".snap")];
$("#pgTot").textContent = nn(snaps.length - 1);
const pager = new IntersectionObserver((es) => es.forEach((x) => {
  if (!x.isIntersecting) return;
  const k = snaps.indexOf(x.target);
  $("#pgNum").textContent = nn(k); $("#pgName").textContent = x.target.dataset.name;
  $("#pgBar").style.height = ((k + 1) / snaps.length) * 100 + "%";
  x.target.classList.add("in");
}), { threshold: 0.55 });
snaps.forEach((s) => pager.observe(s));

const u = ["04", "elyu1"].join(""), dom = ["gmail", "com"].join(".");
const correo = u + "@" + dom, mailBtn = $("#mailBtn"), mailTxt = $("#mailTxt");
mailBtn.href = "mailto:" + correo;
mailTxt.textContent = correo;
mailBtn.dataset.cursor = "COPIAR";
let copyT;
mailBtn.addEventListener("click", async (e) => {
  e.preventDefault();
  let ok = false;
  try { await navigator.clipboard.writeText(correo); ok = true; } catch {
    const ta = Object.assign(document.createElement("textarea"), { value: correo });
    ta.style.cssText = "position:fixed;opacity:0"; document.body.append(ta); ta.select();
    try { ok = document.execCommand("copy"); } catch {} ta.remove();
  }
  mailTxt.textContent = ok ? "¡Correo copiado! ✓" : correo;
  mailBtn.classList.toggle("copied", ok);
  clearTimeout(copyT);
  copyT = setTimeout(() => { mailTxt.textContent = correo; mailBtn.classList.remove("copied"); }, 2200);
});
