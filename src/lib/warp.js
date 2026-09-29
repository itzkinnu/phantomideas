/*
 * Cursor-proximity edge warp, ported from the ambercomm.ae works grid
 * (paper.js canvas mask) to a plain clip-path.
 *
 * Each card outline is a closed path of segment points: 4 segments across the
 * top and bottom, and 5 down each side for portrait cards (2 for landscape).
 * Points within `boundary` px of the cursor are pulled toward the card centre
 * and given smooth bezier handles; corners pull harder with softer smoothing.
 * Points outside the boundary snap back with their handles cleared.
 */

const CORNER_PULL = 0.45;
const EDGE_PULL = 0.2;
const CORNER_SMOOTH = 0.0035;
const EDGE_SMOOTH = 0.4; // paper.js geometric smoothing default

export function createWarp(w, h) {
  const hx = w / 4;
  const rows = h > w ? 5 : 2;
  const vy = h / rows;
  const statics = [];

  // Corners are written as exact w/h so the corner test below is reliable
  for (let i = 0; i < 4; i++) statics.push([hx * i, 0]);
  for (let i = 0; i < rows; i++) statics.push([w, vy * i]);
  for (let i = 4; i > 0; i--) statics.push([i === 4 ? w : hx * i, h]);
  for (let i = rows; i > 0; i--) statics.push([0, i === rows ? h : vy * i]);

  const n = statics.length;
  return {
    w,
    h,
    statics,
    points: statics.map((p) => [...p]),
    handleIn: new Array(n).fill(null),
    handleOut: new Array(n).fill(null),
  };
}

export function resetWarp(warp) {
  warp.points = warp.statics.map((p) => [...p]);
  warp.handleIn.fill(null);
  warp.handleOut.fill(null);
}

// paper.js Segment#smooth({ type: "geometric" }) against the current neighbours
function smooth(warp, s, t) {
  const { points, handleIn, handleOut } = warp;
  const n = points.length;
  const p0 = points[(s - 1 + n) % n];
  const p1 = points[s];
  const p2 = points[(s + 1) % n];
  const d1 = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
  const d2 = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
  const d = d1 + d2;
  if (!d) return;

  const vx = p0[0] - p2[0];
  const vy = p0[1] - p2[1];
  const k = (t * d1) / d;
  handleIn[s] = [vx * k, vy * k];
  handleOut[s] = [vx * (k - t), vy * (k - t)];
}

// Moves the outline for a cursor at (mx, my) in card-local px. Returns true if any point is displaced.
export function updateWarp(warp, mx, my, boundary) {
  const { statics, points, handleIn, handleOut, w, h } = warp;
  const cx = w / 2;
  const cy = h / 2;
  let active = false;

  for (let s = 0; s < statics.length; s++) {
    const [sx, sy] = statics[s];
    const dp = Math.hypot(sx - mx, sy - my);

    if (dp < boundary) {
      active = true;
      const corner = (sx === 0 || sx === w) && (sy === 0 || sy === h);
      smooth(warp, s, corner ? (boundary - dp) * CORNER_SMOOTH : EDGE_SMOOTH);

      const pull = (boundary - dp) * (corner ? CORNER_PULL : EDGE_PULL);
      const dc = Math.hypot(cx - sx, cy - sy);
      points[s] = [sx + ((cx - sx) / dc) * pull, sy + ((cy - sy) / dc) * pull];
    } else {
      points[s] = [sx, sy];
      handleIn[s] = handleOut[s] = null;
    }
  }

  return active;
}

const r = (v) => Math.round(v * 100) / 100;

export function warpPath({ points, handleIn, handleOut }) {
  const n = points.length;
  let d = `M${r(points[0][0])} ${r(points[0][1])}`;

  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    const a = points[i];
    const b = points[j];
    const out = handleOut[i];
    const inn = handleIn[j];

    if (!out && !inn) {
      d += `L${r(b[0])} ${r(b[1])}`;
    } else {
      const c1 = out ? [a[0] + out[0], a[1] + out[1]] : a;
      const c2 = inn ? [b[0] + inn[0], b[1] + inn[1]] : b;
      d += `C${r(c1[0])} ${r(c1[1])} ${r(c2[0])} ${r(c2[1])} ${r(b[0])} ${r(b[1])}`;
    }
  }

  return `${d}Z`;
}
