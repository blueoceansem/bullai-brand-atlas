// Cáusticas em ladrilho: Voronoi periódico (os pontos se repetem em 3 × 3 e só as células do
// ladrilho central entram), relaxado por Lloyd e com cantos arredondados. O resultado repete
// sem emenda como background-image. Células grandes, nunca uniformes.
import { Delaunay } from 'd3-delaunay';

function rand(seed) {
  let s = seed >>> 0;
  return () => { s = (Math.imul(s ^ (s >>> 15), 0x2c1b3c6d) + 0x6d2b79f5) >>> 0; return s / 4294967296; };
}

function roundedPath(poly, cx, cy, recuo = 3, K = 0.36) {
  const P = poly.map(([x, y]) => {
    const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy) || 1;
    const k = Math.max(0, d - recuo) / d;
    return [cx + dx * k, cy + dy * k];
  });
  const n = P.length;
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = P[i], z = P[(i - 1 + n) % n], b = P[(i + 1) % n];
    const s0 = [a[0] + (z[0] - a[0]) * K, a[1] + (z[1] - a[1]) * K];
    const e0 = [a[0] + (b[0] - a[0]) * K, a[1] + (b[1] - a[1]) * K];
    d += `${i ? 'L' : 'M'}${s0[0].toFixed(1)} ${s0[1].toFixed(1)}Q${a[0].toFixed(1)} ${a[1].toFixed(1)} ${e0[0].toFixed(1)} ${e0[1].toFixed(1)}`;
  }
  return d + 'Z';
}

export function causticTile({ size = 560, cells = 22, seed = 7, stroke = '#76A7FE', width = 1.2, opacity = 1 } = {}) {
  const r = rand(seed);
  let base = Array.from({ length: cells }, () => [r() * size, r() * size]);
  const expand = (pts) => {
    const out = [];
    for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) for (const [x, y] of pts) out.push([x + ox * size, y + oy * size]);
    return out;
  };
  const center = 4 * cells; // índice do bloco (0,0) na expansão
  for (let it = 0; it < 5; it++) {
    const v = Delaunay.from(expand(base)).voronoi([-size, -size, 2 * size, 2 * size]);
    base = base.map((q, i) => {
      const pol = v.cellPolygon(center + i);
      if (!pol) return q;
      let sx = 0, sy = 0;
      for (let k = 0; k < pol.length - 1; k++) { sx += pol[k][0]; sy += pol[k][1]; }
      let x = sx / (pol.length - 1), y = sy / (pol.length - 1);
      x = ((x % size) + size) % size; y = ((y % size) + size) % size;
      return [x, y];
    });
  }
  const all = expand(base);
  const v = Delaunay.from(all).voronoi([-size, -size, 2 * size, 2 * size]);
  let d = '';
  // células cujo centro cai no ladrilho ou perto da borda (para cobrir o que atravessa)
  all.forEach(([x, y], i) => {
    if (x < -size * 0.35 || x > size * 1.35 || y < -size * 0.35 || y > size * 1.35) return;
    const pol = v.cellPolygon(i);
    if (pol) d += roundedPath(pol.slice(0, -1), x, y, 3.5);
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><path d="${d}" fill="none" stroke="${stroke}" stroke-opacity="${opacity}" stroke-width="${width}" stroke-linejoin="round"/></svg>`;
  return { image: `url("data:image/svg+xml,${encodeURIComponent(svg)}")`, size: `${size}px ${size}px` };
}
