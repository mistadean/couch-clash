// TV view only. The host owns game selection, players, controls and networking.
window.tvLobby = (() => {
  'use strict';
  const escapeText = (t) =>
    String(t).replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  const icons = {
    pad: '<path d="M3 11h7V4H3zm11 0h7V4h-7zM3 21h7v-7H3zm11-7h3v3h4v4m-7 0v-1m7-6v1"/>',
    sound: '<path d="M3 9h4l5-5v16l-5-5H3zM16 9q3 3 0 6m3-9q6 6 0 12"/>',
    mute: '<path d="M3 9h4l5-5v16l-5-5H3zm13 0 6 6m0-6-6 6"/>',
    full: '<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
    players:
      '<g fill="currentColor" stroke="none"><circle cx="7.5" cy="7" r="3.7"/><circle cx="17.6" cy="7.6" r="3.3"/><path d="M.4 20v-2q0-5.6 7.1-5.6t7.2 5.6v2zM16.5 20v-2.5q0-3-2.2-4.5Q24 11.7 23.7 18v2z"/></g>',
    time: '<path d="M9 2h6m-3 4V2m7 6 2-2m-9 4v4l2 1"/><circle cx="12" cy="14" r="8"/>',
    play: '<path stroke="none" fill="currentColor" d="M5 3Q5 1 7.3 2L21 10.6q2 1.4 0 2.9L7.3 22Q5 23 5 21z"/>',
    pause: '<path stroke-width="6" d="M7 5v14m10-14v14"/>',
    close: '<path d="m5 5 14 14M5 19 19 5"/>',
    cup: '<path d="M6 3h12v5q0 7-6 7T6 8zM6 5H2q0 7 5 7M18 5h4q0 7-5 7M12 15v5m-5 1h10"/>',
    back: '<path d="m15 5-7 7 7 7"/>',
    forward: '<path d="m9 5 7 7-7 7"/>',
    tick: '<path d="m3 12 6 6L21 5"/>',
  };
  const icon = (id) =>
    '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linejoin="round" stroke-linecap="round">' +
    icons[id] +
    '</svg>';
  function logo(key) {
    const g = titleArt(key),
      [hi, accent] = g.colours;
    const word = (text, y, w, ink, edge) =>
      '<text text-anchor="middle" x="226" y="' +
      y +
      '" textLength="' +
      w +
      '" lengthAdjust="spacingAndGlyphs" fill="' +
      ink +
      '" stroke="' +
      edge +
      '" stroke-linejoin="round" stroke-width="5">' +
      escapeText(text) +
      '</text>';
    const pair = (ink, d = ink) =>
      g.art[1]
        ? word(g.art[0], 93, 344, ink, ink) + word(g.art[1], 180, key === 'big2' ? 104 : 310, d, d)
        : word(g.art[0], 132, 345, d, d);
    return (
      '<svg viewBox="0 0 454 210" class="logo" aria-label="' +
      escapeText(g.name) +
      '" role="img"><g transform="translate(15 0) scale(1 .90) rotate(-7 200 100) skewX(-10)" font-family="ClashDisplay,sans-serif" font-weight="700" font-style="italic" font-size="103" letter-spacing="-4"><g fill="#030e2e" stroke="#030e2e" stroke-width="20" stroke-linejoin="round"><path d="M22 17H408L363 97H407L363 190 53 193 90 107H36L109 54Z"/><path d="M22 42 96 58 35 38M28 172Q4 116 100 101M333 111Q453 74 422 139"/></g><g transform="translate(-4 7)">' +
      pair('#051230') +
      '</g><g fill="' +
      accent +
      '"><path d="M0 158Q25 99 105 113 24 118 0 158m13 3q23-33 56-31-27 3-56 31M330 116Q455 45 425 137 411 92 330 116M372 81l24-27-13 24M113 200Q217 176 369 197 245 187 113 200"/></g>' +
      pair('#fff', hi) +
      '</g></svg>'
    );
  }
  const colours = {
    yard: '#ffc81f',
    cup: '#ffd229',
    goal: '#ff6153',
    sumo: '#52eaff',
    tile: '#afff43',
    cards: '#6fffe5',
    big2: '#ffce37',
    shit: '#ff6451',
    rummy: '#ff9a5a',
    draw: '#ff75bf',
    odd: '#c485ff',
    troll: '#b8fc44',
  };
  const descriptions = {
    yard: '23 Aussie games in 3D. Everyone’s phone comes along.',
    cup: 'Three arcade games. One trophy. Take the crown.',
    goal: 'Protect your goal and smash the balls back.',
    sumo: 'Charge, slam and stay on the shrinking ice.',
    tile: 'Paint the most tiles before time runs out.',
    cards: 'Match a colour or symbol to empty your hand.',
    big2: 'Beat the last hand or pass. Twos rule the table.',
    rummy: 'Lay runs and sets, then pull the table apart.',
    shit: 'Lose your cards before you’re stuck with the pile.',
    draw: 'Draw it, pass it and see how wrong it gets.',
    odd: 'Trade clues and find the player with a different word.',
    troll: 'Follow the winding road through the kingdom.',
  };
  function titleArt(k) {
    const name =
        { smash: 'Sky Brawl', duel: 'Duel', tag: 'Tag Team', fortE: 'Endless Fort' }[k] || lobbyTitle(k),
      words = name
        .toUpperCase()
        .replace(/\s*\([^)]*\)/g, '')
        .split(' ');
    let split = Math.ceil(words.length / 2);
    const art =
      k === 'shit'
        ? ['SHIT', 'HEAD']
        : words.length === 1
          ? [words[0], '']
          : [words.slice(0, split).join(' '), words.slice(split).join(' ')];
    return { name, art, colours: [colours[k] || '#ffda4a', k === 'sumo' ? '#b67aff' : '#03edff'] };
  }
  const current = () => (host.mode === 'fort' && host.fortEndless ? 'fortE' : host.mode);
  const category = (k) => LOBBY_CATS.find((c) => c[4].includes(k)) || LOBBY_CATS[0];
  const byId = (id) => root.getElementById(id);
  let nextRead = 0,
    shell,
    root,
    ready = false,
    lastGame,
    lastStatus,
    lastPanel,
    panel = '',
    oldFocus;
  function mount() {
    if (!document.body.attachShadow || !window.FontFace) return;
    shell = document.createElement('div');
    shell.hidden = true;
    root = shell.attachShadow({ mode: 'open' });
    document.body.append(shell);
    for (const [name, file, style] of [
      ['ClashDM', 'DMSans_700Bold', 'normal'],
      ['ClashDisplay', 'Display', 'italic'],
    ]) {
      const font = new FontFace(name, 'url(tv/' + file + '.ttf)', { weight: '700', style });
      document.fonts.add(font);
      font.load().catch(() => {});
    }
    root.innerHTML = `
<main id="screen">
<div id="covers"></div>
<header><div class="brand"><img src="tv/mark.svg" alt="">Couch Clash</div>
<nav>${LOBBY_CATS.map((c) => `<button data-tab="${c[0]}">${c[1]}</button>`).join('')}</nav>
<aside>
<button class="icon" data-action="sound" id="sound" aria-label="Toggle sound"></button>
<button class="icon fullbtn" data-action="full">${icon('full')}<span>Full screen</span></button></aside></header>
<button id="quickJoin" data-action="join" hidden>
  <img alt=""><span></span><strong></strong>
</button>
<section id="feature" aria-live="polite"></section>
<section id="library"><div class="bar"><h2>Game library</h2><div class="hints"><kbd>←</kbd><kbd>→</kbd> Browse <kbd>Enter</kbd> Play <kbd>J</kbd> Join</div></div>
<div id="shelf"></div>
<div id="players" role="group" aria-label="Player seats"></div></section>
<div id="veil" hidden><section role="dialog" aria-modal="true" aria-labelledby="heading">
<button data-action="close" class="icon" id="close" aria-label="Close">${icon('close')}</button>
<div id="contents"></div></section></div>
<div id="notice" role="status"></div></main>`;
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'tv/lobby.css?v=full1';
    css.onload = () => {
      ready = true;
    };
    root.append(css);
    root.addEventListener('click', click);
    window.addEventListener('keydown', key, true);
    // Start on the illustrated arcade collection, before any controllers join.
    if (host.mode === 'robo') host.mode = 'cup';
  }
  function toggleFull() {
    const el = document.documentElement;
    const no = () => toast('This TV blocked full screen. Try the browser menu');
    try {
      const p = document.fullscreenElement || document.webkitFullscreenElement
        ? (document.exitFullscreen || document.webkitExitFullscreen).call(document)
        : (el.requestFullscreen || el.webkitRequestFullscreen).call(el);
      p?.catch?.(no);
    } catch (e) {
      no();
    }
  }
  function art(k) {
    if (COVER_MODES.includes(k)) return '<img src="assets/covers/thumb/' + k + '.webp" alt="">';
    const i = LOBBY_CATS.flatMap((c) => c[4]).indexOf(k) % ROSTER.length;
    return `<div class="portrait" style="--accent:${GAMES[lobbyBase(k)]?.accent || '#6175ec'}"><img src="${ART_URL(Math.max(0, i))}" alt=""></div>`;
  }
  function updateGame(k) {
    const c = category(k),
      list = c[4],
      g = GAMES[lobbyBase(k)] || {};
    root.querySelectorAll('nav button').forEach((b) => {
      b.classList.toggle('on', b.dataset.tab === c[0]);
      b.setAttribute('aria-pressed', String(b.dataset.tab === c[0]));
    });
    const layer = document.createElement('div');
    layer.className = 'art active';
    layer.innerHTML = art(k);
    const covers = byId('covers');
    covers.replaceChildren(...Array.from(covers.children).slice(-1), layer);
    if (COVER_MODES.includes(k)) {
      const big = new Image();
      big.onload = () => {
        if (layer.isConnected) layer.replaceChildren(big);
      };
      big.alt = '';
      big.src = 'assets/covers/' + k + '.webp';
    }
    const description = descriptions[k] || lobbyHow(k).split(/(?<=[.!?])\s/)[0] || lobbyTitle(k);
    byId('feature').innerHTML = `<div>${logo(k)}
<div class="info"><span>${icon('players')}${g.minPhones || 1}–${MODE_MAX[lobbyBase(k)] || 4} players</span><span>${icon(k === 'cup' ? 'cup' : 'pad')}${k === 'yard' ? '23 games' : k === 'cup' ? '3 games' : g.phones ? 'Phones required' : 'Phone or keyboard'}</span></div>
<p>${escapeText(description)}</p>${k === 'f400' && typeof f4SaveInfo === 'function' && f4SaveInfo() ? `<p style="color:#ffd23f;font-weight:700">💾 Saved game from ${escapeText(f4SaveInfo().when)} · hand ${f4SaveInfo().hand} · ${escapeText(f4SaveInfo().names)}</p>` : ''}<div class="actions">${k === 'f400' && typeof f4SaveInfo === 'function' && f4SaveInfo() ? `<button class="go" data-action="f4resume">${icon('play')}Resume saved game</button><button class="secondary" data-action="play">New game</button>` : `<button class="go" data-action="play">${icon('play')}Play now</button>`}
<button class="secondary" data-action="how">How to play</button><button class="secondary" data-action="options" id="options" aria-label="Game options"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 7h5m5 0h8M3 17h9m5 0h4"/><circle cx="10" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/></svg></button></div></div>`;
    const start = Math.min(Math.max(0, list.indexOf(k) - 1), Math.max(0, list.length - 4));
    byId('shelf').innerHTML =
      list
        .slice(start, start + 4)
        .map(
          (m) =>
            `<button class="card" data-game="${m}" aria-label="${escapeText(lobbyTitle(m))}" aria-pressed="${m === k}">${art(m)}${logo(m)}</button>`,
        )
        .join('') +
      (start
        ? '<button class="prev" data-game="' +
          list[start - 1] +
          '" aria-label="Previous">' +
          icon('back') +
          '</button>'
        : '') +
      (start + 4 < list.length
        ? '<button class="next" data-game="' +
          list[start + 4] +
          '" aria-label="Next">' +
          icon('forward') +
          '</button>'
        : '');
    byId('shelf').style.setProperty('--count', Math.min(list.length, 4));
  }
  function show(next) {
    if (!panel) oldFocus = root.activeElement;
    panel = next;
    lastPanel = null;
    byId('veil').hidden = !panel;
    if (panel) {
      byId('close').focus();
      updatePanel(current());
    } else oldFocus?.focus();
  }
  let lastSeats;
  function roster(bar = false) {
    const free = freeChars(),
      people = humans(),
      needed = host.botsFill ? Math.max(0, botTarget(host.mode) - active().length) : 0;
    let bots = 0;
    return (
      (bar ? '' : '<div class="roster">') +
      host.players
        .map((p, i) => {
          const bot = !p && bots < needed,
            ci = p ? p.char : bot ? free[bots++] : null;
          const name = p ? p.name : bot ? (charsOn() && ROSTER[ci] ? ROSTER[ci].name : 'Bot') : 'Open seat';
          let status = bot
            ? 'Bot'
            : p?.kind === 'phone'
              ? p.connected
                ? 'Phone'
                : 'Disconnected'
              : p?.kind === 'key'
                ? 'Keyboard'
                : p
                  ? 'Bot'
                  : '';
          if (p && people.indexOf(p) >= (MODE_MAX[host.mode] || 4)) status = 'Watching';
          if (p && leader() === p) status += ' · Leader';
          if (p && host.missionsOn && p.missionPts) status += ' · ' + p.missionPts + ' pts';
          if (bar) {
            const label = 'P' + (i + 1);
            const isLeader = p && leader() === p;
            const detail = !p ? (bot ? 'Bot' : 'Joinable') : isLeader ? 'Leader' :
              p.kind === 'phone' && !p.connected ? 'Offline' : status.split(' · ')[0];
            const face = detail !== 'Watching' && (p || bot) && charsOn() && ROSTER[ci]
              ? '<img alt="" src="' + ART_URL(ci) + '">' : '';
            const state = p ? 'taken' : bot ? 'bot' : 'empty';
            const info = [label, p || bot ? name : '', status || detail, !p ? 'Open seat' : ''].filter(Boolean).join(', ');
            return `<button class="seat ${state}" style="--player:${PLAYER_COLORS[i][0]}" data-action="join"
              aria-label="${escapeText(info)}" title="${escapeText(info)}">
              ${face}<span><b>${p ? escapeText(name) : label}</b>
              <small>${p ? label + ' · ' : ''}${detail}</small></span></button>`;
          }
          return `<div>${charsOn() && ci != null ? '<img alt="" src="' + ART_URL(ci) + '">' : '<b>P' + (i + 1) + '</b>'}<span>${escapeText(name)}</span><small>${status}</small></div>`;
        })
        .join('') +
      (bar ? '' : '</div>')
    );
  }
  function updatePanel(k) {
    const n = host.net,
      c = category(k),
      mc = MODE_CAT[host.mode];
    let title, body;
    if (panel === 'join') {
      title = 'Join on your phone';
      body =
        n.status === 'ready'
          ? `<div class="pair">${n.qr ? '<img alt="Scan to join" src="' + n.qr.src + '">' : ''}<div>Room code<strong>${escapeText(n.code)}</strong>${n.local ? 'Phones need a web address.' : 'is.gd/couchclash'}</div></div>`
          : n.status === 'connecting'
            ? 'Opening a room…'
            : `<p>${escapeText(n.err || 'Phones unavailable')}</p><button class="go" data-action="retry">Retry</button>`;
      body += roster() + '<p>First phone leads · Space or right Shift to join by keyboard</p>';
    } else if (panel === 'how') {
      title = lobbyTitle(k);
      body =
        '<p>' +
        escapeText(lobbyHow(k)) +
        '</p><button class="go" data-action="play">' +
        icon('play') +
        'Play now</button>';
    } else {
      title = 'Game options';
      body =
        '<div class="settings"><button class="secondary" data-action="bots">Bots · ' +
        (host.botsFill ? host.botLevel : 'Off') +
        '</button><button class="secondary" data-action="music">Music · ' +
        (audioState.music ? 'On' : 'Off') +
        '</button>';
      if (c[0] === 'social')
        body +=
          '<button class="secondary" data-action="missions">Missions · ' +
          (host.missionsOn ? 'On' : 'Off') +
          '</button>';
      if (mc === 'arena' || mc === 'fight')
        body +=
          '<button class="secondary" data-action="controls">Controls · ' + host.controls + '</button>';
      body += '</div>';
      if (k === 'shit')
        body +=
          '<p>' +
          host.shTimer +
          's · ' +
          (host.fourColour ? '4 colours' : '2 colours') +
          ' · ' +
          escapeText(host.seatMode) +
          ' seating</p>';
      body += roster();
    }
    const focus = root.activeElement?.dataset.action;
    byId('contents').innerHTML = '<h2 id="heading">' + escapeText(title) + '</h2>' + body;
    if (focus) root.querySelector('#veil [data-action="' + focus + '"]')?.focus();
  }
  function step(dir) {
    const k = current(),
      c = category(k),
      list = c[4];
    lobbyPick(c, list[(list.indexOf(k) + dir + list.length) % list.length]);
  }
  function key(e) {
    if (!shell || shell.hidden || host.phase !== 'lobby') return;
    if (panel) {
      if (e.key === 'Escape') {
        show('');
        e.stopPropagation();
      }
      if (e.code === 'Space' || e.code === 'ShiftRight') e.stopPropagation();
      if (e.key === 'Tab') {
        const buttons = Array.from(root.querySelectorAll('#veil button'));
        buttons[
          (buttons.indexOf(root.activeElement) + (e.shiftKey ? -1 : 1) + buttons.length) % buttons.length
        ].focus();
        e.preventDefault();
      }
      return;
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      if (humans().some((p) => p.keyset === KEYSETS[1])) return;
      step(e.key === 'ArrowLeft' ? -1 : 1);
      root.activeElement?.blur();
    } else if (e.code === 'KeyJ') show('join');
    else if (e.key === 'Enter' && !root.activeElement && !e.repeat) startMatch();
  }
  function click(e) {
    if (e.target === byId('veil')) return show('');
    const b = e.target.closest('button');
    if (!b) return;
    const { tab, game, action } = b.dataset;
    if (e.detail > 0 && !panel) b.blur();
    if (tab) {
      const c = LOBBY_CATS.find((t) => t[0] === tab);
      lobbyPick(c, c[4].includes(host[c[3]]) ? host[c[3]] : c[4][0]);
      return;
    }
    if (game) return lobbyPick(category(game), game);
    switch (action) {
      case 'join':
      case 'how':
      case 'options':
        show(action);
        break;
      case 'close':
        show('');
        break;
      case 'play':
        show('');
        startMatch();
        break;
      case 'f4resume':
        show('');
        resume400();
        break;
      case 'retry':
        startHostNet();
        break;
      case 'full':
        toggleFull();
        break;
      case 'sound':
      case 'controls':
      case 'music':
        hostCmd(leader(), action);
        break;
      case 'missions':
        host.missionsOn = !host.missionsOn;
        ensureMissions();
        SFX.pop();
        broadcastPhase();
        break;
      case 'bots':
        if (!host.botsFill) {
          host.botsFill = true;
          host.botLevel = 'easy';
        } else if (host.botLevel === 'hard') host.botsFill = false;
        else host.botLevel = host.botLevel === 'easy' ? 'normal' : 'hard';
        lsSet('cc_bot_level', host.botLevel);
        SFX.pop();
        broadcastPhase();
        break;
    }
  }
  function frame() {
    if (!ready) return false;
    if (host.phase !== 'lobby') {
      if (!shell.hidden) {
        shell.hidden = true;
        panel = '';
        byId('veil').hidden = true;
        lastGame = null;
      }
      return false;
    }
    if (shell.hidden) shell.hidden = false;
    if (R3 && R3.c.style.display !== 'none') R3.c.style.display = 'none';
    host.buttons.length = 0;
    ensureMissions();
    const k = current(),
      n = host.net;
    if (lastGame !== k) {
      updateGame(k);
      lastGame = k;
      lastStatus = null;
    }
    const notice = host.toastT > 0 ? host.toast : '';
    if (byId('notice').textContent !== notice) byId('notice').textContent = notice;
    // The host calls this every animation frame. Sample the room state at 10 Hz.
    const now = performance.now();
    if (lastStatus && (!panel || lastPanel) && now < nextRead) return true;
    nextRead = now + 100;
    const people = humans();
    const status = JSON.stringify([
      k,
      host.fit,
      n.status,
      n.code,
      n.err,
      !!n.qr,
      host.botsFill,
      host.botLevel,
      host.missionsOn,
      host.controls,
      host.shTimer,
      host.fourColour,
      host.seatMode,
      audioState.music,
      audioState.sound,
      audioOn(),
      people.map((p) => [p.slot, p.name, p.char, p.connected, p.missionPts]),
    ]);
    if (lastStatus !== status) {
      lastStatus = status;
      byId('screen').style.transform = 'scale(' + host.fit + ')';
      // Use the same room-specific QR as the expanded panel, including custom peer settings.
      const quickJoin = byId('quickJoin');
      const qr = quickJoin.querySelector('img');
      const ready = n.status === 'ready';
      quickJoin.hidden = false;
      qr.hidden = !ready || !n.qr?.src || n.local;
      if (!qr.hidden && qr.src !== n.qr.src) qr.src = n.qr.src;
      quickJoin.querySelector('span').textContent = ready
        ? (qr.hidden ? 'Room code' : 'Scan to join')
        : n.status === 'connecting' ? 'Connecting…' : 'Retry room';
      const number = quickJoin.querySelector('strong');
      number.hidden = !ready;
      number.textContent = ready ? n.code : '';
      byId('sound').innerHTML = icon(audioState.sound && audioOn() ? 'sound' : 'mute');
      const seats = byId('players');
      const markup = roster(true);
      if (lastSeats !== markup) {
        const focused = Array.from(seats.children).indexOf(root.activeElement);
        seats.innerHTML = markup;
        lastSeats = markup;
        if (focused >= 0) seats.children[focused]?.focus();
      }
    }
    if (panel && lastPanel !== status) {
      updatePanel(k);
      lastPanel = status;
    }
    return true;
  }
  return { mount, frame };
})();
