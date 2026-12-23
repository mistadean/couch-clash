/* ---------------- 🔢 RUMMY TILES ----------------
   Runs and sets with numbered tiles. Your rack is on your phone, the table is on the TV, and anything on the table can be pulled apart.
   A tile is one number: colour = (id % 52) / 13, value = id % 13 + 1, two copies of each. 104 and 105 are jokers. */
const rmC = id => Math.floor((id % 52) / 13), rmV = id => id % 13 + 1, rmJ = id => id >= 104;
// Is this group a legal run or set? Returns its proper order (jokers slotted in) and what it adds up to.
function rmArrange(ids) {
  const js = ids.filter(rmJ), ts = ids.filter(i => !rmJ(i)).sort((a, b) => rmV(a) - rmV(b) || rmC(a) - rmC(b)), n = ids.length;
  if (n < 3 || !ts.length) return { ok: false, order: ts.concat(js), sum: 0 };
  if (n <= 4 && ts.every(i => rmV(i) === rmV(ts[0])) && new Set(ts.map(rmC)).size === ts.length) return { ok: true, set: true, order: ts.concat(js), sum: rmV(ts[0]) * n };
  if (n <= 13 && ts.every(i => rmC(i) === rmC(ts[0])) && new Set(ts.map(rmV)).size === ts.length) {
    const lo = rmV(ts[0]), hi = rmV(ts[ts.length - 1]), left = js.slice(); if (hi - lo + 1 - ts.length > js.length) return { ok: false, order: ts.concat(js), sum: 0 };
    const o = []; let k = 0; for (let v = lo; v <= hi; v++) o.push(rmV(ts[k]) === v ? ts[k++] : left.pop());
    let a = lo, b = hi; while (left.length) { if (b < 13) { o.push(left.pop()); b++; } else { o.unshift(left.pop()); a--; } }
    return { ok: true, run: true, lo: a, order: o, sum: (a + b) * n / 2 };
  }
  return { ok: false, order: ts.concat(js), sum: 0 };
}
// Best possible move: every table tile must stay on the table, use as much of the rack as we can. Works number by number, 1 to 13,
// remembering how long up to two runs of each colour are so far. Self-contained so it can also run in a worker.
function rmSolve(tb, rk, first) {
  const J = i => i >= 104, C = i => Math.floor((i % 52) / 13), V = i => i % 13;
  const T = [0, 1, 2, 3].map(() => Array(13).fill(0)), R = [0, 1, 2, 3].map(() => Array(13).fill(0)); let Jt = 0, Jr = 0;
  for (const i of tb) if (J(i)) Jt++; else T[C(i)][V(i)]++;
  for (const i of rk) if (J(i)) Jr++; else R[C(i)][V(i)]++;
  const PA = [], PI = {}; for (let a = 0; a < 4; a++) for (let b = 0; b <= a; b++) { PI[a * 4 + b] = PA.length; PA.push([a, b]); }
  const JM = Jt + Jr, need = Jt;
  function go(jw) {
    let lay = new Map([[0, { s: 0, p: null, c: null }]]); const lays = [];
    for (let v = 0; v < 13; v++) {
      const O = [0, 1, 2, 3].map(c => PA.map(([a, b]) => { const out = new Map(), t = T[c][v], h = R[c][v];
        for (let x = 0; x < 4; x++) { const xa = x & 1, xb = x >> 1; if (!xa && (a === 1 || a === 2) || !xb && (b === 1 || b === 2)) continue; if (a === b && xb && !xa) continue;
          const na = xa ? Math.min(3, a + 1) : 0, nb = xb ? Math.min(3, b + 1) : 0, sw = na < nb, ns = PI[sw ? nb * 4 + na : na * 4 + nb], r = xa + xb;
          for (let u = t; u <= t + h; u++) for (let ra = Math.max(0, r - JM); ra <= Math.min(r, u); ra++) { const g = u - ra, jr = r - ra; if (g > 2) continue; const k = ns * 100 + g * 10 + jr, sc = (u - t) * (first ? v + 1 : 100 + v + 1) + (first ? jr * (v + 1) : 0), q = out.get(k); if (!q || q.sc < sc) out.set(k, { ns, g, jr, ra, xa, xb, sw, sc }); } }
        return [...out.values()]; }));
      const nx = new Map();
      for (const [key, st] of lay) { const ju = Math.floor(key / 1e4), k0 = key % 10, k1 = Math.floor(key / 10) % 10, k2 = Math.floor(key / 100) % 10, k3 = Math.floor(key / 1000) % 10;
        for (const a of O[0][k0]) { const j0 = ju + a.jr; if (j0 > JM) continue;
          for (const b of O[1][k1]) { const j1 = j0 + b.jr; if (j1 > JM) continue;
            for (const c of O[2][k2]) { const j2 = j1 + c.jr; if (j2 > JM) continue;
              for (const d of O[3][k3]) { const j3 = j2 + d.jr; if (j3 > JM) continue;
                const G = a.g + b.g + c.g + d.g, mx = Math.max(a.g, b.g, c.g, d.g);
                for (let jg = 0; jg <= (G ? JM - j3 : 0); jg++) { let kk = 0; if (G) { for (let q = Math.max(1, mx); q <= 3; q++) if (3 * q <= G + jg && G + jg <= 4 * q) { kk = q; break; } if (!kk) continue; }
                  const j = j3 + jg, nk = a.ns + b.ns * 10 + c.ns * 100 + d.ns * 1000 + j * 1e4, s = st.s + a.sc + b.sc + c.sc + d.sc + (first ? jg * (v + 1) : 0) + (Math.max(0, j - need) - Math.max(0, ju - need)) * jw, q = nx.get(nk);
                  if (!q || q.s < s) nx.set(nk, { s, p: key, c: [a, b, c, d], kk, jg }); } } } } } }
      lays.push(nx); lay = nx; if (!nx.size) return null;
    }
    let best = null, bk = 0; for (const [key, st] of lay) { const ju = Math.floor(key / 1e4); if (ju < Jt) continue; let k = key % 1e4, ok = true; for (let i = 0; i < 4; i++) { const [a, b] = PA[k % 10]; k = Math.floor(k / 10); if (a === 1 || a === 2 || b === 1 || b === 2) ok = false; } if (ok && (!best || st.s > best.s)) { best = st; bk = key; } }
    if (!best) return null;
    const ch = []; let key = bk; for (let v = 12; v >= 0; v--) { const st = lays[v].get(key); ch[v] = st; key = st.p; }
    const pool = {}, take = (c, v) => pool[c * 13 + v].shift(); for (let c = 0; c < 4; c++) for (let v = 0; v < 13; v++) pool[c * 13 + v] = [];
    const jk = []; for (const i of tb) J(i) ? jk.push(i) : pool[C(i) * 13 + V(i)].push(i); for (const i of rk) J(i) ? jk.push(i) : pool[C(i) * 13 + V(i)].push(i);
    const groups = [], runs = [0, 1, 2, 3].map(() => [[], []]);
    for (let v = 0; v < 13; v++) { const st = ch[v], setT = [];
      for (let c = 0; c < 4; c++) { const o = st.c[c], q = runs[c]; let real = o.ra; [o.xa, o.xb].forEach((x, i) => { if (x) { q[i].push(real > 0 ? take(c, v) : jk.shift()); real--; } else if (q[i].length) { groups.push(q[i]); q[i] = []; } }); if (o.sw) runs[c] = [q[1], q[0]]; for (let n = 0; n < o.g; n++) setT.push(take(c, v)); }
      if (st.kk) { for (let n = 0; n < st.jg; n++) setT.push(jk.shift()); const gs = Array.from({ length: st.kk }, () => []); setT.forEach((id, i) => gs[i % st.kk].push(id)); groups.push(...gs); } }
    runs.forEach(q => q.forEach(r => r.length && groups.push(r)));
    const tset = new Set(tb), used = [].concat(...groups).filter(i => !tset.has(i)); return { groups, used, score: best.s };
  }
  if (first) return go(0);
  if (!Jr) return go(0);
  const all = go(100); if (all && all.used.length === rk.length) return all; return go(-160);
}
// Keep the new table in the same order as the old one, so the TV only moves what changed.
function rmKeepOrder(old, now) { const left = now.slice(), out = []; for (const g of old) { let bi = -1, bs = 0; left.forEach((h, i) => { const s = h.filter(x => g.includes(x)).length; if (s > bs) { bs = s; bi = i; } }); if (bi >= 0) out.push(left.splice(bi, 1)[0]); } return out.concat(left); }
