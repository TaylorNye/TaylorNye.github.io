// Pure model of a swimming E. coli cell: run-and-tumble motility, a capsule
// body, peritrichous flagella that bundle behind the cell during runs and
// splay apart during tumbles, and a fringe of short type 1 pili.
// No DOM access here, so it can be unit-tested in Node.

export const TAU = Math.PI * 2;

// Mean E. coli tumble reorientation is ~68 degrees.
export const MEAN_TUMBLE_ANGLE = (68 * Math.PI) / 180;

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function rng() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function expSample(mean, rng) {
  return -mean * Math.log(1 - rng());
}

export function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

export function wrapAngle(a) {
  a = (a + Math.PI) % TAU;
  if (a < 0) a += TAU;
  return a - Math.PI;
}

// Signed smallest difference b - a.
export function angleDiff(a, b) {
  return wrapAngle(b - a);
}

export function smoothstep(t) {
  t = clamp(t, 0, 1);
  return t * t * (3 - 2 * t);
}

// C2-continuous ease: zero velocity and acceleration at both ends.
export function smootherstep(t) {
  t = clamp(t, 0, 1);
  return t * t * t * (t * (t * 6 - 15) + 10);
}

// Frame-rate-independent exponential approach of `current` toward `target`.
export function approach(current, target, dt, tau) {
  return target + (current - target) * Math.exp(-dt / tau);
}

export function cellSize(viewportW, viewportH) {
  const len = clamp(Math.min(viewportW, viewportH) * 0.26, 110, 230);
  return { length: len, radius: len * 0.2 };
}

export const DEFAULTS = {
  speed: 0.16, // body lengths per second during a run
  meanRun: 7, // seconds
  meanTumble: 1.1, // seconds
  // Heading wander during runs. Noise drives the turn *rate* (an
  // Ornstein-Uhlenbeck process), never the heading directly, so the path
  // curves smoothly instead of trembling frame to frame.
  turnTau: 1.6, // s, how long a turn-rate persists
  turnSigma: 0.09, // rad/s, typical turn rate
  speedTau: 0.45, // s, ease between run and tumble speeds
  bundleTau: { run: 0.45, tumble: 0.2 }, // s
  omega: { run: 9, tumble: 6.5 }, // rad/s, flagellar wave speed
  omegaTau: 0.5, // s
  flagellaCount: 7,
  piliCount: 46,
};

export function createCell({ x, y, heading, length, radius, rng, opts = {} }) {
  const o = { ...DEFAULTS, ...opts };
  const flagella = [];
  for (let i = 0; i < o.flagellaCount; i++) {
    // Anchors spread along both flanks of the body, biased toward the rear
    // half so the bundle forms behind the trailing pole.
    const side = i % 2 === 0 ? 1 : -1;
    const along = -0.45 + (0.8 * (i + rng() * 0.6)) / o.flagellaCount; // -0.45..~0.45 of half-length
    flagella.push({
      side,
      along,
      phase: rng() * TAU,
      lengthScale: 1.05 + rng() * 0.45,
      ampScale: 0.85 + rng() * 0.3,
    });
  }
  const pili = [];
  for (let i = 0; i < o.piliCount; i++) {
    pili.push({ u: rng(), len: 0.05 + rng() * 0.05, tilt: (rng() - 0.5) * 0.5 });
  }
  return {
    x,
    y,
    heading,
    length,
    radius,
    mode: "run",
    modeTime: 0,
    modeDuration: expSample(o.meanRun, rng) + 2,
    tumbleFrom: heading,
    tumbleTo: heading,
    bundle: 1, // 1 = flagella bundled behind the cell, 0 = splayed
    time: 0,
    speed: o.speed * length, // px/s, eased
    turnRate: 0, // rad/s, eased by OU noise during runs
    omega: o.omega.run, // rad/s, eased
    wavePhase: 0, // integrated, so changing omega never jumps the wave
    flagella,
    pili,
    opts: o,
  };
}

// Choose the heading after a tumble. Mostly a random ~68 degree turn, but
// steered back toward the viewport centre when the cell has drifted out of
// the comfortable region, so it never leaves the page for long.
export function chooseTumbleHeading(cell, bounds, rng) {
  const turn = MEAN_TUMBLE_ANGLE * (0.5 + rng()) * (rng() < 0.5 ? -1 : 1);
  let next = wrapAngle(cell.heading + turn);
  const cx = bounds.w / 2;
  const cy = bounds.h / 2;
  const marginX = bounds.w * 0.18;
  const marginY = bounds.h * 0.18;
  const outside =
    cell.x < marginX ||
    cell.x > bounds.w - marginX ||
    cell.y < marginY ||
    cell.y > bounds.h - marginY;
  if (outside) {
    const toCentre = Math.atan2(cy - cell.y, cx - cell.x);
    next = wrapAngle(toCentre + (rng() - 0.5) * 0.9);
  }
  return next;
}

export function isOutOfBounds(cell, bounds) {
  const m = cell.length * 0.6;
  return cell.x < -m || cell.y < -m || cell.x > bounds.w + m || cell.y > bounds.h + m;
}

export function step(cell, dt, bounds, rng) {
  const o = cell.opts;
  dt = clamp(dt, 0, 0.1);
  cell.time += dt;
  cell.modeTime += dt;

  const running = cell.mode === "run";

  // Ease the continuous quantities toward the current mode's targets.
  const targetSpeed = o.speed * cell.length * (running ? 1 : 0.08);
  cell.speed = approach(cell.speed, targetSpeed, dt, o.speedTau);
  cell.bundle = approach(cell.bundle, running ? 1 : 0, dt, running ? o.bundleTau.run : o.bundleTau.tumble);
  cell.omega = approach(cell.omega, running ? o.omega.run : o.omega.tumble, dt, o.omegaTau);
  cell.wavePhase = (cell.wavePhase + cell.omega * dt) % (TAU * 1000);

  if (running) {
    // OU process on the turn rate: mean-reverting, smooth, no per-frame kicks.
    const theta = 1 / o.turnTau;
    cell.turnRate +=
      -theta * cell.turnRate * dt + o.turnSigma * Math.sqrt(2 * theta * dt) * gaussian(rng);
    cell.heading = wrapAngle(cell.heading + cell.turnRate * dt);

    if (cell.modeTime >= cell.modeDuration || isOutOfBounds(cell, bounds)) {
      cell.mode = "tumble";
      cell.modeTime = 0;
      cell.tumbleFrom = cell.heading;
      cell.tumbleTo = chooseTumbleHeading(cell, bounds, rng);
      // Bigger reorientations take longer, so the peak spin rate stays gentle.
      const turn = Math.abs(angleDiff(cell.tumbleFrom, cell.tumbleTo));
      cell.modeDuration = clamp(Math.max(expSample(o.meanTumble, rng), turn * 0.9), 0.9, 3.2);
      cell.turnRate = 0;
    }
  } else {
    const p = smootherstep(cell.modeTime / cell.modeDuration);
    cell.heading = wrapAngle(cell.tumbleFrom + angleDiff(cell.tumbleFrom, cell.tumbleTo) * p);

    if (cell.modeTime >= cell.modeDuration) {
      cell.heading = cell.tumbleTo;
      cell.mode = "run";
      cell.modeTime = 0;
      cell.modeDuration = expSample(o.meanRun, rng) + 1.5;
    }
  }

  cell.x += Math.cos(cell.heading) * cell.speed * dt;
  cell.y += Math.sin(cell.heading) * cell.speed * dt;
  return cell;
}

function gaussian(rng) {
  const u = Math.max(rng(), 1e-9);
  const v = rng();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v);
}

// Local (body-frame) point on the capsule outline. x runs along the body
// axis (+x is the leading pole), y across it.
export function anchorLocal(cell, along, side) {
  const half = cell.length / 2 - cell.radius;
  return { x: along * half * 2, y: side * cell.radius };
}

export function toWorld(cell, lx, ly) {
  const c = Math.cos(cell.heading);
  const s = Math.sin(cell.heading);
  return { x: cell.x + lx * c - ly * s, y: cell.y + lx * s + ly * c };
}

// Points of one flagellum in world space. The filament leaves the body at its
// anchor; its axis blends from the outward normal (splayed, tumbling) to a
// line converging on a point behind the trailing pole (bundled, running).
// A travelling sine wave runs along it, faster while the motors spin CCW.
export function flagellumPoints(cell, f, segments = 32) {
  const a = anchorLocal(cell, f.along, f.side);
  const flen = cell.length * 1.25 * f.lengthScale;

  const splay = { x: 0.25, y: f.side };
  const tail = { x: -cell.length / 2 - flen * 0.55, y: f.side * cell.radius * 0.15 };
  const bundled = { x: tail.x - a.x, y: tail.y - a.y };
  const b = smoothstep(cell.bundle);
  let dx = splay.x * (1 - b) + normX(bundled) * b;
  let dy = splay.y * (1 - b) + normY(bundled) * b;
  const n = Math.hypot(dx, dy) || 1;
  dx /= n;
  dy /= n;
  const px = -dy;
  const py = dx;

  const waves = 2.4;
  const amp = cell.radius * 0.42 * f.ampScale;
  const pts = [];
  for (let i = 0; i <= segments; i++) {
    const s = i / segments;
    const env = smoothstep(s / 0.18);
    const w = Math.sin(TAU * waves * s - cell.wavePhase + f.phase) * amp * env;
    const lx = a.x + dx * flen * s + px * w;
    const ly = a.y + dy * flen * s + py * w;
    pts.push(toWorld(cell, lx, ly));
  }
  return pts;
}

function normX(v) {
  return v.x / (Math.hypot(v.x, v.y) || 1);
}
function normY(v) {
  return v.y / (Math.hypot(v.x, v.y) || 1);
}

// Short straight pili around the capsule perimeter, in world space.
export function piliSegments(cell) {
  const r = cell.radius;
  const straight = cell.length - 2 * r;
  const perimeter = 2 * straight + TAU * r;
  return cell.pili.map((p) => {
    const d = p.u * perimeter;
    let x, y, nx, ny;
    if (d < straight) {
      x = -straight / 2 + d;
      y = r;
      nx = 0;
      ny = 1;
    } else if (d < straight + Math.PI * r) {
      const t = (d - straight) / r; // 0..PI around leading pole
      nx = Math.cos(Math.PI / 2 - t);
      ny = Math.sin(Math.PI / 2 - t);
      x = straight / 2 + nx * r;
      y = ny * r;
    } else if (d < 2 * straight + Math.PI * r) {
      x = straight / 2 - (d - straight - Math.PI * r);
      y = -r;
      nx = 0;
      ny = -1;
    } else {
      const t = (d - 2 * straight - Math.PI * r) / r;
      nx = Math.cos(-Math.PI / 2 - t);
      ny = Math.sin(-Math.PI / 2 - t);
      x = -straight / 2 + nx * r;
      y = ny * r;
    }
    const c = Math.cos(p.tilt);
    const s = Math.sin(p.tilt);
    const tx = nx * c - ny * s;
    const ty = nx * s + ny * c;
    const L = cell.length * p.len;
    return [toWorld(cell, x, y), toWorld(cell, x + tx * L, y + ty * L)];
  });
}
