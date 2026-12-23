// The odd rearrangement takes a while to work out, so it runs off to the side and the TV never stutters.
const rmBrain = { w: null, n: 0, cb: {}, ask(tb, rk, first, cb) {
  if (this.w === null) { try { this.w = new Worker(URL.createObjectURL(new Blob([rmSolve.toString() + ';onmessage=e=>{const[n,a,b,c]=e.data;let r=null;try{r=rmSolve(a,b,c)}catch(x){}postMessage([n,r])}'], { type: 'text/javascript' }))); this.w.onmessage = e => { const f = this.cb[e.data[0]]; delete this.cb[e.data[0]]; f && f(e.data[1]); }; this.w.onerror = () => { this.w = false; const all = this.cb; this.cb = {}; for (const k in all) all[k](null); }; } catch (e) { this.w = false; } }
  if (!this.w) { setTimeout(() => { let r = null; try { r = rmSolve(tb, rk, first); } catch (e) {} cb(r); }, 0); return; }
  this.cb[++this.n] = cb; this.w.postMessage([this.n, tb, rk, first]); } };
const RM_COL = ['#e8384f', '#1f7fe0', '#ee8500', '#23263a'], RM_MARK = ['●', '■', '▲', '◆'], RM_ART = {};
function rmTileArt(id) { // each tile is drawn once and stamped from then on
  const k = rmJ(id) ? 'j' : id % 52; if (RM_ART[k]) return RM_ART[k];
  const c = document.createElement('canvas'); c.width = 120; c.height = 156; const x = c.getContext('2d'), box = (a, b, w, h, r) => { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); };
  box(6, 10, 108, 142, 20); x.fillStyle = '#b8a27c'; x.fill(); box(6, 4, 108, 140, 20); const gr = x.createLinearGradient(0, 4, 0, 144); gr.addColorStop(0, '#fffdf6'); gr.addColorStop(1, '#f3e8d0'); x.fillStyle = gr; x.fill(); x.lineWidth = 5; x.strokeStyle = '#1b1f5e'; x.stroke();
  x.textAlign = 'center'; x.textBaseline = 'middle';
  if (k === 'j') { x.fillStyle = '#8a5cff'; x.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 19 : 43, a = -Math.PI / 2 + i * Math.PI / 5; x.lineTo(60 + Math.cos(a) * r, 62 + Math.sin(a) * r); } x.closePath(); x.fill(); x.lineWidth = 5; x.lineJoin = 'round'; x.stroke(); x.fillStyle = '#1b1f5e'; x.font = '26px "Lilita One",system-ui'; x.fillText('JOKER', 60, 122); }
  else { x.fillStyle = RM_COL[rmC(id)]; x.font = '78px "Lilita One",system-ui'; x.fillText(String(rmV(id)), 60, 60); x.font = '30px system-ui'; x.fillText(RM_MARK[rmC(id)], 60, 118); }
  if (document.fonts && document.fonts.check && !document.fonts.check('78px "Lilita One"')) return c; return RM_ART[k] = c;
}
const RummyTiles = {
  title: 'Rummy Tiles', accent: '#ff9a5a', phones: true, minPhones: 1, botsOk: true, panelGame: true, introT: 9, session: true,
  how: 'Get rid of all your tiles first. Lay runs (4-5-6 in one colour) or sets (the same number in different colours), three tiles or more. Your first lay has to add up to the target, using only your own tiles. After that you can pull the whole table apart to fit yours in, as long as everything left is a proper run or set. Can\'t go? Draw a tile. Jokers can be anything.',
  create(players) {
    const need = host.rmOpen == null ? 30 : host.rmOpen, pairs = players.length > 5, nT = pairs ? Math.ceil(players.length / 2) : players.length;
    const g = { t: 0, done: false, panelGame: true, ps: [], table: [], pool: [...Array(106).keys()], turn: 0, no: 1, wait: 0, draft: null, winner: null, stuck: false, endT: 0, msg: '', msgT: 0, passes: 0, fresh: {}, at: {}, flying: 0 };
    for (let i = 105; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [g.pool[i], g.pool[j]] = [g.pool[j], g.pool[i]]; }
    for (let i = 0; i < nT; i++) g.ps.push({ m: pairs ? [players[i], players[i + nT]].filter(Boolean) : [players[i]], k: 0, rack: g.pool.splice(0, 14), open: !need, got: null });
    g.turn = Math.floor(Math.random() * nT);
    const cur = () => g.ps[g.turn], mover = o => o.m[o.k % o.m.length], teamOf = p => g.ps.find(o => o.m.includes(p)), flat = a => [].concat(...a);
    const left = o => o.rack.reduce((s, i) => s + (rmJ(i) ? 30 : rmV(i)), 0), nm = o => o.m.map(p => p.name).join(' + '), say = m => { g.msg = m; g.msgT = 3.4; };
    const seat = o => { const n = g.ps.length, w = Math.min(236, (W - 60) / n); return [W / 2 + (g.ps.indexOf(o) - (n - 1) / 2) * w, H - 66]; };
    function next() { g.last = cur(); cur().k++; g.turn = (g.turn + 1) % g.ps.length; g.no++; g.wait = 0; g.nudged = false; g.draft = null; g.ask = 0; broadcastPhase(); }
    function finish(o) { g.winner = o; g.draft = null; SFX.win(); SFX.cheer(); broadcastPhase(); }
    // Returns what's wrong with a move, or null if it went down.
    function lay(o, groups) {
      const old = flat(g.table), all = flat(groups), set = new Set(all); if (set.size !== all.length || all.some(i => !(i >= 0 && i < 106))) return 'Something went wrong. Have another go';
      const mine = all.filter(i => !old.includes(i)); if (old.some(i => !set.has(i)) || mine.some(i => !o.rack.includes(i))) return 'The table changed. Have another go'; if (!mine.length) return 'Put down at least one of your own tiles';
      const A = groups.map(rmArrange); if (A.some(a => !a.ok)) return 'Something on the table isn\'t a run or a set';
      if (!o.open) { const fresh = A.filter(a => a.order.some(i => mine.includes(i))); if (fresh.some(a => a.order.some(i => old.includes(i)))) return 'Use only your own tiles for your first lay'; const sum = fresh.reduce((s, a) => s + a.sum, 0); if (sum < need) return 'Your first lay needs ' + need + '. That\'s ' + sum; }
      const first = !o.open; o.open = true; o.rack = o.rack.filter(i => !set.has(i)); o.got = null; g.table = A.map(a => a.order); g.fresh = {}; mine.forEach(i => g.fresh[i] = g.t); g.passes = 0;
      SFX.pop(); say(nm(o) + (first && need ? ' is in with ' : ' laid ') + mine.length + ' tile' + (mine.length > 1 ? 's' : '')); if (!o.rack.length) { finish(o); return null; }
      if (o.rack.length <= 2) say(nm(o) + ' has ' + o.rack.length + ' tile' + (o.rack.length > 1 ? 's' : '') + ' left!'); next(); return null; }
    function draw(o) { if (g.pool.length) { const i = g.pool.pop(); o.rack.push(i); o.got = i; g.passes = 0; g.drawFx = { o, t: 0 }; SFX.click(); say(nm(o) + ' draws a tile'); }
      else { g.passes++; say(nm(o) + ' passes'); if (g.passes >= g.ps.length) { g.stuck = true; finish(g.ps.slice().sort((a, b) => left(a) - left(b))[0]); return; } } next(); }
    // Bots: easy ones only see what's in front of them, the others rearrange the table.
    function botGo(o) { const no = g.no, table = g.table, lv = host.botLevel || 'easy', smart = lv === 'hard' || Math.random() < (lv === 'normal' ? 0.85 : 0.35);
      const go = groups => { if (g.no !== no || g.winner) return; if (!groups || lay(o, groups)) draw(o); };
      const simple = r => { const out = table.concat(r ? r.groups : []), rest = o.rack.filter(i => !(r && r.used.includes(i))); let n = r ? r.used.length : 0; if (o.open) for (const i of rest) { if (rmJ(i) && rest.length > 1) continue; const k = out.findIndex(q => rmArrange(q.concat(i)).ok); if (k >= 0) { out[k] = out[k].concat(i); n++; } } go(n ? out : null); };
      if (!o.open) rmBrain.ask([], o.rack, true, r => go(r && r.groups.length && r.groups.reduce((s, q) => s + rmArrange(q).sum, 0) >= need ? table.concat(r.groups) : null));
      else if (smart) rmBrain.ask(flat(table), o.rack, false, r => go(r && r.used.length ? rmKeepOrder(table, r.groups) : null)); else rmBrain.ask([], o.rack, false, simple); }
    g.update = dt => { g.t += dt; if (g.msgT > 0) g.msgT -= dt; if (g.drawFx && (g.drawFx.t += dt * 2.4) > 1) g.drawFx = null; if (g.winner) { g.endT += dt; if (g.endT > 7) g.done = true; return; }
      if (g.t < 1.6) return; g.wait += dt; const o = cur(), p = mover(o), gone = p.kind === 'bot' || p.kind === 'phone' && (!p.connected || p.heardT && performance.now() - p.heardT > 40000) || p.away;
      if (gone && !g.ask && g.wait > (p.kind === 'bot' ? 1.7 : 5)) { g.ask = 1; botGo(o); }
      if (!gone && g.wait > 75 && !g.nudged) { g.nudged = true; broadcastPhase(); } }; // no clock, but the leader can move things along
    g.onPick = (p, v) => { const o = teamOf(p); if (!o || g.winner || typeof v !== 'string' || v.length > 1500) return; if (v === 'skip') { if (g.nudged && leader() === p && cur() !== o && !g.ask) { g.ask = 1; g.draft = null; say('Playing on for ' + mover(cur()).name); botGo(cur()); } return; }
      if (cur() !== o || mover(o) !== p || g.ask) return; const no = +v.slice(1).split('|')[0]; if (no !== g.no) return;
      if (v[0] === 'x') { draw(o); return; }
      let q; try { q = JSON.parse(v.slice(v.indexOf('|') + 1)); } catch (e) { return; } if (!Array.isArray(q) || q.length > 60 || q.some(a => !Array.isArray(a) || a.some(i => typeof i !== 'number'))) return;
      if (v[0] === 'd') { g.wait = Math.min(g.wait, 30); const all = flat(q), old = flat(g.table); if (new Set(all).size === all.length && old.every(i => all.includes(i)) && all.every(i => old.includes(i) || o.rack.includes(i))) g.draft = q.map(a => rmArrange(a).order); }
      else if (v[0] === 'p') { const e = lay(o, q); if (e) { o.err = e; o.errN = (o.errN || 0) + 1; buzz(p, 80); sendPhase(p); } } };
    g.panel = p => { const o = teamOf(p); if (!o) return '<b>👀 Watching</b>'; const c = cur(), mv = mover(c);
      const D = { n: g.no, me: !g.winner && c === o && mv === p, r: o.rack, t: g.table, op: o.open, need, got: o.got, pool: g.pool.length, hint: host.rmHint !== false, err: o.err && mover(o) === p ? [o.errN, o.err] : null, who: mv.name, mate: c === o && mv !== p, skip: g.nudged && leader() === p && c !== o, ps: g.ps.map(q => [nm(q), q.rack.length, q === c ? 1 : 0]), id: g.id };
      if (g.winner) return `<b>${g.winner === o ? 'You win!' : esc(nm(g.winner)) + ' wins!'}</b>${g.winner === o ? (g.stuck ? 'Nobody could go, and you had the least left.' : 'Every tile gone.') : 'You were left with ' + left(o) + ' points of tiles.'}`;
      return `<div data-rm="${esc(JSON.stringify(D))}"></div>`; };
    g.id = Math.floor(Math.random() * 1e9);
    g.order = () => g.ps.slice().sort((a, b) => (b === g.winner) - (a === g.winner) || left(a) - left(b));
    g.ranking = () => flat(g.order().map(o => o.m)).map(p => p.slot);
    Object.defineProperty(g, 'pointTable', { get: () => flat(g.order().map((o, i) => o.m.map(() => [3, 2, 1, 0][i] || 0))) });
    g.resultLine = () => g.winner ? nm(g.winner) + (g.stuck ? ' had the least left' : ' got rid of the lot') : '';
    g.bot = () => {};
    // Fit every group on the table, as big as we can get away with.
    function layout(groups) { const x0 = 36, x1 = W - 36, y0 = 74, y1 = H - 152; let s = 1.5;
      for (; s > 0.36; s -= 0.04) { const tw = 50 * s, th = 66 * s, gx = 20 * s, gy = 18 * s, rows = [[]]; let x = 0; groups.forEach((q, i) => { const w = q.length * tw + gx; if (x + w > x1 - x0 && rows[rows.length - 1].length) { rows.push([]); x = 0; } rows[rows.length - 1].push(i); x += w; });
        const h = rows.length * (th + gy); if (h > y1 - y0) continue; const at = {}, box = []; let y = y0 + (y1 - y0 - h) / 2 + th / 2 + gy / 2;
        for (const row of rows) { const wid = row.reduce((a, i) => a + groups[i].length * tw + gx, 0) - gx; let cx = W / 2 - wid / 2; for (const i of row) { box[i] = [cx, y - th / 2, groups[i].length * tw, th]; groups[i].forEach((id, k) => { at[id] = [cx + tw * (k + 0.5), y, s]; }); cx += groups[i].length * tw + gx; } y += th + gy; }
        return { at, box, s }; } return { at: {}, box: [], s: 0.4 }; }
    g.draw = () => {
      const gr = ctx.createRadialGradient(W / 2, H * 0.45, 60, W / 2, H * 0.45, Math.max(720, W * 0.55)); gr.addColorStop(0, '#3fbf74'); gr.addColorStop(1, '#145c36'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
      headline('RUMMY TILES', 172, 36, 30, '#fff', '#ff9a5a');
      const drafting = g.draft && !g.winner, G = drafting ? g.draft : g.table, key = JSON.stringify(G); if (g.key !== key) { g.key = key; g.L = layout(G); } const L = g.L, o = cur(), old = new Set(flat(g.table));
      if (!G.length) toyText(need ? 'First lay needs to add up to ' + need : 'Lay a run or a set to start', W / 2, H / 2 - 50, 30, '#fff', 'center', TOY.navy);
      G.forEach((q, i) => { const b = L.box[i]; if (!b) return; const ok = rmArrange(q).ok; rr(b[0] - 7, b[1] - 6, b[2] + 14, b[3] + 13, 13); ctx.fillStyle = ok ? 'rgba(255,255,255,.17)' : 'rgba(255,80,90,.42)'; ctx.fill(); if (!ok) { ctx.lineWidth = 4; ctx.strokeStyle = '#ff8b97'; ctx.stroke(); } });
      const live = {}; const k = 1 - Math.pow(0.0006, Math.min(0.05, g.lt == null ? 0.016 : Math.max(0.001, host.t - g.lt))); g.lt = host.t;
      G.forEach(q => q.forEach(id => { const to = L.at[id]; if (!to) return; let a = g.at[id]; if (!a) { const from = seat(o.rack.includes(id) || !g.last ? o : g.last); a = g.at[id] = [from[0], from[1] - 30, 0.5]; } a[0] += (to[0] - a[0]) * k; a[1] += (to[1] - a[1]) * k; a[2] += (to[2] - a[2]) * k; live[id] = 1;
        const mv = Math.min(1, Math.hypot(to[0] - a[0], to[1] - a[1]) / 60), sc = a[2] * (1 + mv * 0.18), w = 47 * sc, h = 61 * sc; const neu = drafting ? !old.has(id) : g.fresh[id] != null && g.t - g.fresh[id] < 3;
        if (neu) { rr(a[0] - w / 2 - 4, a[1] - h / 2 - 4 - mv * 8, w + 8, h + 8, 11 * sc); ctx.fillStyle = TOY.sun; ctx.fill(); } ctx.drawImage(rmTileArt(id), a[0] - w / 2, a[1] - h / 2 - mv * 8, w, h); }));
      for (const id in g.at) if (!live[id]) delete g.at[id];
      // the draw pile
      const px = W - 74, py = 40; for (let i = 0; i < Math.min(3, Math.ceil(g.pool.length / 20)); i++) { rr(px - 60 + i * 5, py - 24 - i * 3, 36, 47, 7); ctx.fillStyle = '#f3e8d0'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = TOY.navy; ctx.stroke(); } toyText(g.pool.length ? String(g.pool.length) : 'Empty', px + 26, py, 26, '#fff', 'center', TOY.navy);
      if (g.drawFx) { const e = 1 - Math.pow(1 - g.drawFx.t, 3), s = seat(g.drawFx.o); rr(px - 50 + (s[0] - px) * e, py - 24 + (s[1] - py) * e, 36, 47, 7); ctx.fillStyle = '#f3e8d0'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = TOY.navy; ctx.stroke(); }
      g.ps.forEach(q => { const [x, y] = seat(q), act = q === o && !g.winner, m = mover(q), n = q.rack.length; const who = q.m.length > 1 ? 'with ' + q.m.find(z => z !== m).name : n + ' tile' + (n === 1 ? '' : 's');
        seatCard(x, y, m, act, who, q.m.length > 1 || n <= 3 ? [n + ' left', n <= 3 ? TOY.coral : '#6a76b8'] : !q.open ? ['NOT IN', '#8a93b8'] : null); });
      if (g.msgT > 0 && !g.winner) { ctx.globalAlpha = Math.min(1, g.msgT * 2); toyText(g.msg, W / 2, 38, 26, '#fff', 'center', TOY.navy); ctx.globalAlpha = 1; } else if (!g.winner) toyText(mover(o).name + (g.draft ? ' is moving things around' : '\'s turn'), W / 2, 38, 24, '#fff', 'center', TOY.navy);
      if (g.winner) { const a = Math.min(1, g.endT * 2); ctx.fillStyle = `rgba(20,40,60,${0.82 * a})`; ctx.fillRect(0, 0, W, H - 130); headline(nm(g.winner).toUpperCase() + ' WINS!', W / 2, H / 2 - 110, 62, TOY.sun, TOY.orange); g.order().forEach((q, i) => toyText(nm(q) + ': ' + (q.rack.length ? left(q) + ' left' : 'all gone'), W / 2, H / 2 - 30 + i * 38, 26, '#fff', 'center', TOY.navy)); confetti(50, 1); }
    };
    return g;
  },
};
/* The phone side. Tap or drag tiles, on your rack or on the table. Everything is a rough copy until you press Play. */
const rummyPad = (() => {
  let S = null, D = null, el = null, note = '', drag = null, busy = false; const flat = a => [].concat(...a);
  const send = (k, body) => ctlSend({ t: 'cmd', c: 'pp', v: k + D.n + '|' + (body || '') }), base = () => new Set(flat(D.t)), mine = () => { const b = base(); return flat(S.g).filter(i => !b.has(i)); };
  const tile = (i, cls) => `<button class="rt${rmJ(i) ? ' j' : ' c' + rmC(i)}${S.sel.includes(i) ? ' sel' : ''}${cls || ''}" data-i="${i}">${rmJ(i) ? '<b>★</b><i>Joker</i>' : `<b>${rmV(i)}</b><i>${RM_MARK[rmC(i)]}</i>`}</button>`;
  const sortRack = r => r.slice().sort(S.by === 'num' ? (a, b) => rmJ(a) - rmJ(b) || rmV(a) - rmV(b) || rmC(a) - rmC(b) : (a, b) => rmJ(a) - rmJ(b) || rmC(a) - rmC(b) || rmV(a) - rmV(b));
  function status() { const m = mine(), bad = S.g.filter(q => !rmArrange(q).ok).length; if (!m.length) return bad ? [false, 'Put the table back together, or tap Undo'] : [false, '']; if (bad) return [false, bad === 1 ? 'One group isn\'t a run or a set yet' : bad + ' groups aren\'t runs or sets yet'];
    if (!D.op) { const b = base(), sum = S.g.filter(q => !b.has(q[0])).reduce((s, q) => s + rmArrange(q).sum, 0); if (sum < D.need) return [false, 'Your first lay needs ' + D.need + '. You\'ve got ' + sum]; } return [true, '']; }
  function render() { if (!el) return; const old = el.querySelector('.rtable'), top = old ? old.scrollTop : S.top || 0, inPlay = new Set(flat(S.g)), rack = sortRack(D.r.filter(i => !inPlay.has(i))), b = base(), [ok, why] = status(), m = mine();
    const head = D.me ? (D.op ? 'Your turn' : 'Your turn · first lay needs ' + D.need) : D.mate ? D.who + ' is playing for your pair' : D.who + '\'s turn';
    const msg = note || (D.me ? why || (ok ? 'Looks good. Press Play' : S.sel.length ? 'Now tap where ' + (S.sel.length > 1 ? 'they go' : 'it goes') : D.op ? 'Tap or drag tiles. Anything on the table can move' : 'Tap your tiles, then tap New group') : m.length ? 'Your plan is ready for your turn' : 'You can plan while you wait');
    el.innerHTML = `<div class="rhead${D.me ? ' go' : ''}">${esc(head)}</div><div class="rmsg">${esc(msg)}</div><div class="rtable">${S.g.map((q, i) => { const a = rmArrange(q); return `<div class="rg${a.ok ? '' : ' bad'}" data-g="${i}">${q.map(id => tile(id, b.has(id) ? '' : ' mine')).join('')}</div>`; }).join('')}<div class="rg new" data-g="new">New group</div></div>` +
      `<div class="rbar"><button class="pbtn" data-rb="sort">${S.by === 'num' ? 'Sort by colour' : 'Sort by number'}</button>${D.hint ? `<button class="pbtn" data-rb="hint">${busy ? 'Thinking' : 'Hint'}</button>` : ''}${m.length || JSON.stringify(S.g) !== JSON.stringify(D.t) ? '<button class="pbtn" data-rb="undo">Undo all</button>' : ''}</div>` +
      `<div class="rrack${rack.length > 24 ? ' many' : ''}" data-g="rack">${rack.map(i => tile(i, i === D.got ? ' got' : '')).join('') || '<span>All out. Press Play!</span>'}</div>` +
      (D.me ? (m.length ? `<button class="pbtn big go" data-rb="play"${ok ? '' : ' disabled'}>Play ${m.length} tile${m.length > 1 ? 's' : ''}</button>` : `<button class="pbtn big" data-rb="draw">${D.pool ? 'Draw and end turn' : 'Pass'}</button>`) : `<div class="rwho">${D.ps.map(([n, k, on]) => `<span class="${on ? 'on' : ''}">${esc(n)} <b>${k}</b></span>`).join('')}</div>`) + (D.skip ? `<button class="pbtn" data-rb="skip">${esc(D.who)} is taking ages. Play their turn</button>` : '');
    const t = el.querySelector('.rtable'); t.scrollTop = top; }
  const tell = m => { note = m; render(); clearTimeout(tell.t); tell.t = setTimeout(() => { note = ''; render(); }, 3200); };
  // Drop a finished shape in tidy: put it in order, or split it if it has become two groups.
  const tidy = (q, wasOk) => { const a = rmArrange(q); if (a.ok) return [a.order]; if (q.length >= 6) { const s = rmSolve(q, [], false); if (s) return s.groups.map(x => rmArrange(x).order); }
    if (wasOk && q.length > 1 && !q.some(rmJ) && q.every(i => rmC(i) === rmC(q[0]))) { const out = [[]]; a.order.forEach((i, n) => { if (n && rmV(i) - rmV(a.order[n - 1]) > 1) out.push([]); out[out.length - 1].push(i); }); return out; } return [a.order]; };
  function move(ids, to) { const b = base(); if (!ids.length) return; if (!D.op && (ids.some(i => b.has(i)) || (S.g[to] && S.g[to].some(i => b.has(i))))) { S.sel = []; tell('First lay ' + D.need + ' using only your own tiles'); return; }
    if (to === 'rack') { if (ids.some(i => b.has(i))) { S.sel = []; tell('Table tiles have to stay on the table'); return; } }
    const g = S.g.map(q => ({ q: q.slice(), ok: rmArrange(q).ok })), dest = to === 'new' || to === 'rack' ? null : g[to]; if (dest && ids.every(i => dest.q.includes(i))) { S.sel = []; render(); return; }
    let out = []; for (const x of g) { const rest = x.q.filter(i => !ids.includes(i)); if (x === dest) out.push(...tidy(rest.concat(ids), false)); else if (rest.length === x.q.length) out.push(x.q); else if (rest.length) out.push(...tidy(rest, x.ok)); }
    if (to === 'new') out.push(...tidy(ids, false)); S.g = out; S.sel = []; note = ''; push(); render(); }
  const push = () => { if (D.me) send('d', JSON.stringify(S.g)); };
  function press(k) { if (k === 'sort') { S.by = S.by === 'num' ? 'col' : 'num'; try { localStorage.setItem('cc_rmsort', S.by); } catch (e) {} render(); }
    else if (k === 'undo') { S.g = D.t.map(q => q.slice()); S.sel = []; note = ''; push(); render(); } else if (k === 'play') { if (status()[0]) send('p', JSON.stringify(S.g)); } else if (k === 'draw') { if (!mine().length) send('x'); } else if (k === 'skip') ctlSend({ t: 'cmd', c: 'pp', v: 'skip' });
    else if (k === 'hint') { if (busy) return; busy = true; render(); const n = D.n, id = D.id; rmBrain.ask(D.op ? flat(D.t) : [], D.r, !D.op, r => { busy = false; if (!D || D.n !== n || D.id !== id) { render(); return; }
      const sum = r && !D.op ? r.groups.reduce((s, q) => s + rmArrange(q).sum, 0) : 0; if (!r || !r.used.length || !D.op && sum < D.need) { tell(D.op ? 'Nothing fits. You\'ll have to draw' : 'You can\'t make ' + D.need + ' yet. Draw a tile'); return; }
      S.g = (D.op ? rmKeepOrder(D.t, r.groups) : D.t.concat(r.groups)).map(q => rmArrange(q).order); S.sel = []; push(); tell('Here\'s the best I can see'); }); } }
  const spot = (x, y) => { const e = document.elementFromPoint(x, y); const z = e && e.closest && e.closest('[data-g]'); return z && el.contains(z) ? z : null; };
  const down = (t, x, y, mouse) => { const i = +t.dataset.i, onTable = !t.closest('.rrack'); drag = { i, x, y, x0: x, y0: y, on: false, onTable, t0: Date.now(), mouse }; if (onTable && !mouse) drag.tm = setTimeout(() => { if (drag && !drag.on) lift(); }, 170); };
  function lift() { drag.on = true; if (!S.sel.includes(drag.i)) { S.sel = [drag.i]; render(); } const gh = document.createElement('div'); gh.className = 'rghost'; gh.innerHTML = S.sel.slice(0, 6).map(i => tile(i)).join(''); document.body.append(gh); drag.gh = gh; el.classList.add('dragging'); carry(drag.x, drag.y); try { navigator.vibrate && navigator.vibrate(10); } catch (e) {} }
  function carry(x, y) { drag.x = x; drag.y = y; if (!drag.on) { const d = Math.hypot(x - drag.x0, y - drag.y0); if (d < 8) return true; if (drag.onTable && !drag.mouse && Math.abs(y - drag.y0) > Math.abs(x - drag.x0)) { clearTimeout(drag.tm); drag = null; return false; } clearTimeout(drag.tm); lift(); }
    drag.gh.style.transform = `translate(${x}px,${y}px) translate(-50%,-90%)`; const z = spot(x, y); el.querySelectorAll('.over').forEach(e => e !== z && e.classList.remove('over')); z && z.classList.add('over'); const t = el.querySelector('.rtable'), r = t.getBoundingClientRect(); if (y < r.top + 26) t.scrollTop -= 7; else if (y > r.bottom - 26 && y < r.bottom + 4) t.scrollTop += 7; return true; }
  function drop(x, y, cancel) { const d = drag; drag = null; clearTimeout(d.tm); if (d.on) { d.gh.remove(); el.classList.remove('dragging'); const z = cancel ? null : spot(x, y); if (z) { const to = z.dataset.g, ids = S.sel.slice(); if (to === 'rack' && !d.onTable) { S.sel = []; render(); } else move(ids, to === 'new' || to === 'rack' ? to : +to); } else { S.sel = []; render(); } return; }
    if (cancel) return; const i = d.i, gi = S.g.findIndex(q => q.includes(i)); if (S.sel.includes(i)) { S.sel = S.sel.filter(k => k !== i); render(); return; }
    if (gi >= 0 && S.sel.length && !S.sel.some(k => S.g[gi].includes(k))) { move(S.sel.slice(), gi); return; } S.sel.push(i); note = ''; render(); }
  function wire(c) { const at = e => { const t = e.changedTouches[0]; return [t.clientX, t.clientY]; }; let tid = null, zone = null; const tapZone = z => { if (!S.sel.length) return; const to = z.dataset.g; if (to === 'rack' && !S.sel.some(i => flat(S.g).includes(i))) return; move(S.sel.slice(), to === 'new' || to === 'rack' ? to : +to); };
    c.addEventListener('touchstart', e => { if (tid !== null) return; const t = e.target.closest('.rt'), z = !t && e.target.closest('[data-g]'); if (!t && !z) return; tid = e.changedTouches[0].identifier; if (t) down(t, ...at(e), false); else zone = [z, ...at(e)]; const tg = e.target, off = () => { tg.removeEventListener('touchmove', mv); tg.removeEventListener('touchend', e1); tg.removeEventListener('touchcancel', e2); }, e1 = q => { if (own(q)) off(); end(false)(q); }, e2 = q => { if (own(q)) off(); end(true)(q); }; tg.addEventListener('touchmove', mv, { passive: false }); tg.addEventListener('touchend', e1, { passive: false }); tg.addEventListener('touchcancel', e2, { passive: false }); }, { passive: true });
    const own = e => tid !== null && [...e.changedTouches].some(t => t.identifier === tid);
    const mv = e => { if (!drag || !own(e)) return; const t = [...e.changedTouches].find(q => q.identifier === tid); if (carry(t.clientX, t.clientY) && drag && drag.on && e.cancelable) e.preventDefault(); if (!drag) { tid = null; } };
    const end = cancel => e => { if (!own(e)) return; const t = [...e.changedTouches].find(q => q.identifier === tid); tid = null; if (zone) { const [z, x, y] = zone; zone = null; if (!cancel && Math.hypot(t.clientX - x, t.clientY - y) < 12) { if (S.sel.length && e.cancelable) e.preventDefault(); tapZone(z); } return; } if (drag) { if (e.cancelable) e.preventDefault(); drop(t.clientX, t.clientY, cancel); } };
    c.addEventListener('mousedown', e => { const t = e.target.closest('.rt'); if (t && !drag) { e.preventDefault(); down(t, e.clientX, e.clientY, true); } });
    if (!wire.once) { wire.once = 1; addEventListener('mousemove', e => { if (drag && drag.mouse) carry(e.clientX, e.clientY); }); addEventListener('mouseup', e => { if (drag && drag.mouse) drop(e.clientX, e.clientY, false); }); }
    c.addEventListener('click', e => { const b = e.target.closest('[data-rb]'); if (b) { e.stopPropagation(); press(b.dataset.rb); return; } if (e.target.closest('.rt')) return; const z = e.target.closest('[data-g]'); if (z) tapZone(z); }); }
  return { state: () => ({ S, D }), move: (a, b) => move(a, b), mount(node) { const P = JSON.parse(node.dataset.rm), was = D; if (drag && drag.gh) drag.gh.remove(); drag = null; if (el && S) { const t = el.querySelector('.rtable'); if (t) S.top = t.scrollTop; } D = P; let by = 'col'; try { by = localStorage.getItem('cc_rmsort') || 'col'; } catch (e) {}
      if (!S || !was || was.id !== P.id) S = { g: P.t.map(q => q.slice()), sel: [], by, top: 0 };
      else if (was.n !== P.n) { const b = new Set(flat(P.t)), wb = new Set(flat(was.t)); const plan = S.g.filter(q => q.every(i => !wb.has(i) && !b.has(i) && P.r.includes(i))); S.g = P.t.map(q => q.slice()).concat(plan); S.sel = S.sel.filter(i => P.r.includes(i)); note = ''; }
      else if (P.err && (!was.err || was.err[0] !== P.err[0])) note = P.err[1];
      el = node; el.className = 'rum'; wire(el); render(); if (P.me && (!was || was.n !== P.n)) { if (mine().length) push(); try { navigator.vibrate && navigator.vibrate(60); } catch (e) {} } } };
})();
