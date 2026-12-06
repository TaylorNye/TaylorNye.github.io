import { test } from "node:test";
import assert from "node:assert/strict";
import {
  mulberry32,
  createCell,
  step,
  cellSize,
  flagellumPoints,
  piliSegments,
  wrapAngle,
  angleDiff,
  chooseTumbleHeading,
  isOutOfBounds,
  expSample,
  DEFAULTS,
} from "../assets/js/ecoli.js";

const bounds = { w: 1440, h: 900 };
const make = (seed = 1, over = {}) => {
  const rng = mulberry32(seed);
  const cell = createCell({ x: 700, y: 450, heading: 0, length: 200, radius: 40, rng, ...over });
  return { rng, cell };
};

test("rng is deterministic and in [0,1)", () => {
  const a = mulberry32(42), b = mulberry32(42);
  for (let i = 0; i < 1000; i++) {
    const v = a();
    assert.equal(v, b());
    assert.ok(v >= 0 && v < 1);
  }
});

test("expSample has roughly the requested mean", () => {
  const rng = mulberry32(7);
  let sum = 0;
  for (let i = 0; i < 20000; i++) sum += expSample(3, rng);
  assert.ok(Math.abs(sum / 20000 - 3) < 0.15);
});

test("angle helpers wrap to (-PI, PI]", () => {
  assert.ok(Math.abs(wrapAngle(3 * Math.PI) - Math.PI) < 1e-9 || Math.abs(wrapAngle(3 * Math.PI) + Math.PI) < 1e-9);
  assert.ok(Math.abs(angleDiff(Math.PI - 0.1, -Math.PI + 0.1) - 0.2) < 1e-9);
});

test("cellSize scales with viewport and clamps", () => {
  assert.equal(cellSize(320, 600).length, 110);
  assert.equal(cellSize(3000, 2000).length, 230);
  const s = cellSize(1440, 900);
  assert.ok(Math.abs(s.radius - s.length * 0.2) < 1e-9);
});

test("createCell builds peritrichous flagella and pili", () => {
  const { cell } = make();
  assert.equal(cell.flagella.length, DEFAULTS.flagellaCount);
  assert.equal(cell.pili.length, DEFAULTS.piliCount);
  assert.ok(cell.flagella.some((f) => f.side === 1) && cell.flagella.some((f) => f.side === -1));
  assert.equal(cell.mode, "run");
});

test("a run moves the cell forward along its heading", () => {
  const { cell, rng } = make(3);
  for (let i = 0; i < 30; i++) step(cell, 1 / 60, bounds, rng);
  assert.ok(cell.x > 700, "moved in +x");
  assert.ok(Math.abs(cell.y - 450) < 10);
});

test("runs alternate with tumbles, which splay the flagella", () => {
  const { cell, rng } = make(5);
  let sawTumble = false, minBundle = 1, sawRunAgain = false;
  for (let i = 0; i < 60 * 60; i++) {
    step(cell, 1 / 60, bounds, rng);
    if (cell.mode === "tumble") { sawTumble = true; minBundle = Math.min(minBundle, cell.bundle); }
    if (sawTumble && cell.mode === "run") sawRunAgain = true;
  }
  assert.ok(sawTumble && sawRunAgain);
  assert.ok(minBundle < 0.2, "flagella splay apart during a tumble");
});

test("the cell stays near the viewport over a long swim", () => {
  const { cell, rng } = make(11);
  const small = { w: 400, h: 700 };
  for (let i = 0; i < 60 * 600; i++) {
    step(cell, 1 / 60, small, rng);
    assert.ok(cell.x > -cell.length * 2 && cell.x < small.w + cell.length * 2);
    assert.ok(cell.y > -cell.length * 2 && cell.y < small.h + cell.length * 2);
  }
});

test("tumble from outside the comfortable region heads back toward centre", () => {
  const { cell, rng } = make(9);
  cell.x = 10; cell.y = 450; cell.heading = Math.PI;
  for (let i = 0; i < 50; i++) {
    const h = chooseTumbleHeading(cell, bounds, rng);
    assert.ok(Math.cos(h) > 0, "points rightwards, toward the centre");
  }
});

test("isOutOfBounds flags a cell well past the edge", () => {
  const { cell } = make();
  assert.equal(isOutOfBounds(cell, bounds), false);
  cell.x = -500;
  assert.equal(isOutOfBounds(cell, bounds), true);
});

test("large dt is clamped so a backgrounded tab does not teleport the cell", () => {
  const { cell, rng } = make(2);
  step(cell, 30, bounds, rng);
  assert.ok(Math.hypot(cell.x - 700, cell.y - 450) < 10);
});

test("flagella start at the body, wiggle over time, and trail behind when bundled", () => {
  const { cell } = make(4);
  cell.bundle = 1;
  const f = cell.flagella[0];
  const a = flagellumPoints(cell, f);
  assert.equal(a.length, 33);
  assert.ok(Math.abs(a[0].y - 450) <= cell.radius + 1e-6, "rooted on the body surface");
  assert.ok(a[a.length - 1].x < 700 - cell.length / 2, "tip trails behind the rear pole");
  cell.wavePhase += 2;
  const b = flagellumPoints(cell, f);
  const moved = a.some((p, i) => Math.hypot(p.x - b[i].x, p.y - b[i].y) > 1);
  assert.ok(moved, "the waveform travels");
  assert.ok(Math.hypot(a[0].x - b[0].x, a[0].y - b[0].y) < 1e-9, "the hook stays put");
});

test("splayed flagella point outward from their flank", () => {
  const { cell } = make(4);
  cell.bundle = 0;
  for (const f of cell.flagella) {
    const pts = flagellumPoints(cell, f);
    const tip = pts[pts.length - 1];
    assert.ok(Math.sign(tip.y - 450) === f.side);
  }
});

test("pili sit on the capsule surface and point outward", () => {
  const { cell } = make(6);
  const half = cell.length / 2 - cell.radius;
  const dist = (p) => {
    const lx = Math.max(Math.abs(p.x - 700) - half, 0);
    return Math.hypot(lx, p.y - 450);
  };
  for (const [base, tip] of piliSegments(cell)) {
    assert.ok(Math.abs(dist(base) - cell.radius) < 1e-6);
    assert.ok(dist(tip) > cell.radius);
  }
});

test("motion is continuous frame to frame: no heading, speed or wave jumps", () => {
  const { cell, rng } = make(21);
  const dt = 1 / 60;
  let prev = { ...cell, x: cell.x, y: cell.y };
  let switches = 0;
  let lastMode = cell.mode;
  let maxDHeading = 0, maxDSpeed = 0, maxDPhase = 0;
  for (let i = 0; i < 60 * 120; i++) {
    step(cell, dt, bounds, rng);
    if (cell.mode !== lastMode) { switches++; lastMode = cell.mode; }
    const dh = Math.abs(wrapAngle(cell.heading - prev.heading));
    maxDHeading = Math.max(maxDHeading, dh);
    maxDSpeed = Math.max(maxDSpeed, Math.abs(cell.speed - prev.speed));
    maxDPhase = Math.max(maxDPhase, Math.abs(cell.wavePhase - prev.wavePhase) % (Math.PI * 2000));
    prev = { heading: cell.heading, speed: cell.speed, wavePhase: cell.wavePhase };
  }
  assert.ok(switches >= 4, "exercised several run/tumble switches");
  // A 68 degree tumble over >= 0.9s with smootherstep peaks under 0.04 rad/frame.
  assert.ok(maxDHeading < 0.06, `heading step ${maxDHeading}`);
  // Speed eases: never more than a few px per frame change.
  assert.ok(maxDSpeed < cell.length * 0.16 * (1 / 60) / 0.45 + 1e-9, `speed step ${maxDSpeed}`);
  // Wave phase advances by at most omega*dt each frame.
  assert.ok(maxDPhase <= 9 * dt + 1e-9, `phase step ${maxDPhase}`);
});

test("heading wander has no frame-to-frame tremble during a run", () => {
  const { cell, rng } = make(8, { opts: { meanRun: 1000 } });
  const dt = 1 / 60;
  const headings = [];
  for (let i = 0; i < 600; i++) { step(cell, dt, { w: 1e6, h: 1e6 }, rng); headings.push(cell.heading); }
  // Second difference (angular acceleration per frame) stays tiny.
  let maxJerk = 0;
  for (let i = 2; i < headings.length; i++) {
    const d1 = wrapAngle(headings[i] - headings[i - 1]);
    const d0 = wrapAngle(headings[i - 1] - headings[i - 2]);
    maxJerk = Math.max(maxJerk, Math.abs(d1 - d0));
  }
  assert.ok(maxJerk < 0.002, `heading second difference ${maxJerk}`);
});
