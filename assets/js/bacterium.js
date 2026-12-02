import {
  createCell,
  step,
  cellSize,
  flagellumPoints,
  piliSegments,
  mulberry32,
} from "./ecoli.js";

const canvas = document.getElementById("bacterium");
const toggle = document.getElementById("motion-toggle");
const note = document.getElementById("motion-note");

if (canvas && canvas.getContext) {
  const ctx = canvas.getContext("2d");
  const rng = mulberry32((Date.now() ^ 0x5eed) >>> 0);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  let w = 0;
  let h = 0;
  let cell = null;
  let raf = 0;
  let last = 0;
  let paused = reduce.matches;
  let colors = readColors();

  function readColors() {
    const cs = getComputedStyle(document.documentElement);
    return {
      fill: cs.getPropertyValue("--cell-fill").trim() || "rgba(246, 230, 233, 0.72)",
      line: cs.getPropertyValue("--cell-line").trim() || "#e6cfd4",
      flag: cs.getPropertyValue("--cell-flagellum").trim() || "#dfc4ca",
      core: cs.getPropertyValue("--cell-core").trim() || "#eed9de",
    };
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const size = cellSize(w, h);
    if (!cell) {
      // Start on the right, away from the text column, heading leftwards.
      cell = createCell({
        x: w * (w > 760 ? 0.74 : 0.62),
        y: h * (w > 760 ? 0.34 : 0.78),
        heading: Math.PI * (0.9 + rng() * 0.2),
        length: size.length,
        radius: size.radius,
        rng,
      });
    } else {
      cell.length = size.length;
      cell.radius = size.radius;
      cell.x = Math.min(cell.x, w);
      cell.y = Math.min(cell.y, h);
    }
    draw();
  }

  function strokePath(pts) {
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i].x + pts[i + 1].x) / 2;
      const my = (pts[i].y + pts[i + 1].y) / 2;
      ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
    }
    const end = pts[pts.length - 1];
    ctx.lineTo(end.x, end.y);
    ctx.stroke();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    if (!cell) return;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Flagella first, so the body sits over their hooks.
    ctx.strokeStyle = colors.flag;
    ctx.lineWidth = Math.max(1.4, cell.length / 120);
    for (const f of cell.flagella) strokePath(flagellumPoints(cell, f));

    // Type 1 pili.
    ctx.strokeStyle = colors.line;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const [a, b] of piliSegments(cell)) {
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
    }
    ctx.stroke();

    // Capsule body.
    ctx.save();
    ctx.translate(cell.x, cell.y);
    ctx.rotate(cell.heading);
    const r = cell.radius;
    const half = cell.length / 2 - r;
    ctx.beginPath();
    ctx.moveTo(-half, -r);
    ctx.lineTo(half, -r);
    ctx.arc(half, 0, r, -Math.PI / 2, Math.PI / 2);
    ctx.lineTo(-half, r);
    ctx.arc(-half, 0, r, Math.PI / 2, (3 * Math.PI) / 2);
    ctx.closePath();
    ctx.fillStyle = colors.fill;
    ctx.fill();
    ctx.lineWidth = Math.max(1.5, cell.length / 90);
    ctx.strokeStyle = colors.line;
    ctx.stroke();

    // Nucleoid: a soft loop of DNA in the cytoplasm.
    ctx.beginPath();
    const n = 40;
    for (let i = 0; i <= n; i++) {
      const t = (i / n) * Math.PI * 2;
      const wob = 1 + 0.18 * Math.sin(5 * t + 1.3) + 0.08 * Math.sin(11 * t);
      const x = Math.cos(t) * half * 0.85 * wob;
      const y = Math.sin(t) * r * 0.42 * wob;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = colors.core;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();
  }

  function frame(now) {
    const dt = last ? (now - last) / 1000 : 0;
    last = now;
    step(cell, dt, { w, h }, rng);
    draw();
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (raf || paused || document.hidden) return;
    last = 0;
    raf = requestAnimationFrame(frame);
  }

  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  function syncToggle() {
    if (note) note.hidden = false;
    if (!toggle) return;
    toggle.textContent = paused ? "Let it swim" : "Pause the bacterium";
  }

  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  reduce.addEventListener?.("change", (e) => {
    paused = e.matches;
    syncToggle();
    paused ? stop() : start();
  });
  toggle?.addEventListener("click", () => {
    paused = !paused;
    syncToggle();
    paused ? stop() : start();
  });

  resize();
  syncToggle();
  // A few seconds of simulated swimming so a reduced-motion still frame shows
  // the flagella in a natural, bundled pose rather than the initial one.
  for (let i = 0; i < 30; i++) step(cell, 1 / 30, { w, h }, rng);
  draw();
  canvas.classList.add("is-ready");
  start();
}
