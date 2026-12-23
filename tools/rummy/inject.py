import re
P='/home/claude/cc/index.html';s=open(P).read()
A='/* RUMMY:START */\n';B='/* RUMMY:END */\n'
code=A+open('core.js').read()+open('game.js').read()+B
if A in s:s=s[:s.index(A)]+code+s[s.index(B)+len(B):]
else:
    def r(a,b):
        global s
        assert s.count(a)==1,(a[:80],s.count(a));s=s.replace(a,b)
    r("const GAMES = { yard:",code+"const GAMES = { yard:");r("shit: Shithead, big2: BigTwo,","shit: Shithead, big2: BigTwo, rummy: RummyTiles,")
    r("shit: 10, big2: 4,","shit: 10, big2: 4, rummy: 8,");r("'shit', 'big2', 'f400', 'bomb'","'shit', 'big2', 'rummy', 'f400', 'bomb'");r("big2: 'cards', f400: 'cards'","big2: 'cards', rummy: 'cards', f400: 'cards'")
    r("['shit', 'big2', 'f400', 'cards']]","['shit', 'rummy', 'big2', 'f400', 'cards']]");r("big2: '🂡 Big 2', f400","big2: '🂡 Big 2', rummy: '🔢 Rummy Tiles', f400")
    r("['shit', '💩 Shithead'], ['big2'","['shit', '💩 Shithead'], ['rummy', '🔢 Rummy Tiles'], ['big2'")
    r("(d.mode === 'shit' ? `<div class=\"row\">${B('cardopt', '⏱ '","(d.mode === 'rummy' ? `<div class=\"row\">${B('cardopt', d.rmOpen ? 'First lay: ' + d.rmOpen : 'First lay: anything', 'rmopen', true)}${B('cardopt', d.rmHint === false ? 'Hints: off' : 'Hints: on', 'rmhint', d.rmHint !== false)}</div>` : '') + (d.mode === 'shit' ? `<div class=\"row\">${B('cardopt', '⏱ '")
    r("function cardOpt(k) {","function cardOpt(k) { if (k === 'rmopen') { host.rmOpen = host.rmOpen === 0 ? 30 : 0; toast(host.rmOpen ? 'Rummy: your first lay needs 30' : 'Rummy: start with any run or set'); } if (k === 'rmhint') { host.rmHint = host.rmHint === false; toast('Rummy hints: ' + (host.rmHint ? 'on' : 'off')); }")
    r("(v === 'timer' || v === 'four'","(v === 'rmopen' || v === 'rmhint' || v === 'timer' || v === 'four'")
    r("Object.assign(msg, { paused: host.paused,","Object.assign(msg, { rmOpen: host.rmOpen == null ? 30 : host.rmOpen, rmHint: host.rmHint !== false, paused: host.paused,")
    r("if (APP) appStrip(m); if (m.querySelector('[data-react]'))","if (APP) appStrip(m); const rm = m.querySelector('[data-rm]'); m.classList.toggle('rmy', !!rm); if (rm) rummyPad.mount(rm); if (m.querySelector('[data-react]'))")
C='/* RUMMYCSS */';css=C+open('style.css').read()+C+'\n'
if C in s:s=re.sub(re.escape(C)+r'.*?'+re.escape(C)+r'\n',lambda m:css,s,flags=re.S)
else:
    i=s.index('#padMsg [data-sort] .pcard{touch-action:none');s=s[:i]+css+s[i:]
open(P,'w').write(s)
L='/home/claude/cc/tv/lobby.js';t=open(L).read()
if 'rummy:' not in t:
    t=t.replace("    shit: '#ff6451',","    shit: '#ff6451',\n    rummy: '#ff9a5a',").replace("    shit: 'Lose your cards","    rummy: 'Lay runs and sets, then pull the table apart.',\n    shit: 'Lose your cards")
    open(L,'w').write(t);s=open(P).read();s=s.replace('lobby.js?v=18','lobby.js?v=19');open(P,'w').write(s)
