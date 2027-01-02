# Couch Clash

Free arcade party games for up to 10 players (co-op modes take everyone; most other modes take 4 and the rest watch). The TV is the console, phones are the controllers.

**Play:** https://is.gd/couchclash (short link to https://mistadean.github.io/couch-clash/)

1. Open the link on the TV or laptop. It opens the host screen automatically (add `?menu` to see the menu).
2. Everyone scans the QR code and enters a name. The first phone becomes the 👑 leader. The crown stays put until that phone leaves, the leader passes it on, or someone taps their own name five times quickly to take it (also in The Backyard and Crossfire).
3. The leader's phone controls everything: game choice, bots, sound, music, TV screen size, start, restart, quit.
4. Anyone can pause from their phone (⏸). Press P on a keyboard to pause too.

**Crossfire** (test page, not in the lobby yet): `/crossfire/`. Turn-based artillery for 1 to 6. Everyone aims in secret on their own phone, then every gun fires at once on the TV. Two kinds of battle: Classic (one tank each) and Squads (two or three tanks each on a wider map; all can roll, one fires). Parts are in `crossfire/src`, joined by `build.sh`.

**Spit It Out** (test page, not in the lobby yet): `/spititout/` (short link https://is.gd/spititout). Trivia you answer out loud, for 1 to 8. Two ways to answer, picked in the lobby: a buzzer that unlocks for everyone (3 seconds to start, 5 to answer), or straight to the mic. The AI hears it and decides, others can steal, and wrong answers lose points.
  - Everyone votes for Single (one round) or Double (two rounds, the second harder and worth double), then there is a final bet. Hidden Loudmouth squares (one in round one, two in round two) let the finder bet and answer alone. Anyone can contest a ruling once; the others vote, and a tie means the ruling stands.
  - Parts are in `spititout/src`, joined by `build.sh`. Clues are in `bank.js`: `BOARDS` and `MORE1` (round one), `HARD` and `MORE2` (round two), `PICS` (picture categories: shapes and flags drawn by `pics.mjs`, and `p_*.jpg` photos and paintings that are all public domain or CC0, from Wikimedia Commons, listed in `pics/CREDITS.md`) and `ENDS` (finals).
  - **Narrators**: one per game, picked by the leader in the lobby, each with a Bad (18+) version. They are drawn in `cast.js`, their lines are in `narrators.js`, and `voice.py` records their clips (free and offline). After adding questions, run `voice.py` and then `build.sh`. It records only what is new. `missing.js` lists what each one has not recorded yet, and those questions are dealt last.
  - Dazza's voice is speaker p374 of the CSTR VCTK Corpus (CC BY 4.0, University of Edinburgh).
  - **Characters**: `looks.js` holds the choices for the players' characters on the podiums. Photos are cropped on the phone and go straight to the TV, never to a server. Clips are named after their words, and pages check `version.txt` and reload themselves, so mixed versions cannot happen.
  - **No repeats**: every clue shown goes into a used pile. Each phone keeps its player's pile, the TV keeps one, and the worker keeps a copy (`PILES`, a Durable Object) for when a browser forgets. The TV deals categories nobody in the room has seen, and only goes back to the oldest ones when nothing new is left. To add questions, add categories to the end of `MORE1` (round one), `MORE2` (round two) or `ENDS` (finals). Never reword an old clue, because its words are its id.
  - The AI part is `worker.js`, a Cloudflare Worker called `spit-it-out` with an AI binding `AI` and a rate limit binding `LIMIT`. Number answers are checked by maths, not AI. Without it, a player is asked to judge instead.

Modes:
- **Party Cup**: Goal Guard, Ice Sumo and Tile Takeover back to back (or play any one on its own).
- **Battle Arena**: floating-platform brawl. A = punch, B = character ability. Stats matter: speed, power, weight.
  Rumble: Horn Charge · Nova: Warp Step · Zip: Jet Burst · Glorp: Goo Trap. 3 lives, last one standing.
  Controls (switch in the lobby): **Gestures** (default): the right half of the phone is one gesture pad, no need to look:
  tap = jab · hold + release = heavy · swipe ↑ = jump · swipe ↓ + hold = block · swipe ← → = dash attack · double-tap = special ·
  jab, jab, heavy = combo. Or **Buttons**: A = punch, B = special.

Every player has a seat colour (P1 red, P2 blue, P3 yellow, P4 green) shown as a ring under their character, on name tags and in gameplay (goals, tiles, HUD).

- **Fighters** (side-view, one engine, three rule sets):
  - **Sky Brawl** (2–4): damage % builds up, launch rivals off the screen, 3 stocks.
  - **Duel** (Tekken-style, 1v1): health bars, best of 3 rounds. Hold back to block, crouch to duck highs, crouch-block lows.
  - **Tag Team** (Marvel-style, 2v2): one fighter per team on screen; the benched partner taps TAG IN on their phone.
  Joystick moves and aims (↑ = up attacks, ↓ = low attacks). Tap = light, hold + release = heavy, swipe ↑ = jump (double jump),
  swipe ↓ + hold = crouch, swipe toward = dash, swipe away + hold = block, double-tap = special.

- **Racing** (3D kart racing, Sunshine Circuit, 3 laps): split-screen for every player on the couch (2 = top/bottom, 3 = quarters with a live track map, 4 = quarters).
- **⚔ Strategy** (for a group of mates): **Robo Rumble** (secretly program 5 moves, then they all play out at once), **Arms Race** (secret shop between rounds, then a shrinking-zone shootout), **Liar's Dice** (hidden dice, bluffing), **Turf Wars** (real-time territory with alliances and secret objectives).
- **🎉 Party** (games that need the screens): **Bomb Squad** (one defuser, everyone else has secret manual pages: talk!), **Draw & Pass** (draw, describe, repeat, then watch it go wrong), **The Heist** (share or steal, secretly), **Odd One Out**, plus optional **Secret Missions** that run in the lobby all night.
- **🤸 Active** (get off the couch): **Quick Draw** (reaction duel), **Shake Race** (shake your phone to run), **Forehead** (guess the word on your own forehead), **Phone Says** (Simon Says that your phone can check).
- **💬 Talk** (18+, not crude): **Who Said That?**, **Most Likely To**, **Hot Takes**, **Mind Meld**, **Two Truths & a Lie**. Answer privately on your phone, the TV reveals it.
- **📱 Phone games** (secret screens): **Odd One Out**, everyone gets a secret word but one player's is different (3+ phones), and card games with your hand on your phone: **Shithead** (2 resets, 7 mirror, 10 and four of a kind bomb), **Big 2** and **Colour Clash** (bots can join).
- **Co-op** (up to 10): **Gloom Raid**, an endless side-on brawler, and **Fort Frenzy**, defend the toy fort (8 waves or endless).
- **5v5 Team** (up to 10, bots fill the rest): every character has a role (Tank, Bruiser, Assassin, Scout, Marksman, Mage, Support). Four games: **Gem Grab** (capture the flag), **Zone Control** (hold zones for points), **Toy Ball** (team ball game), **Push the Train** (push the train into the other base).
  Turn the phone sideways and tilt it like a steering wheel. Right thumb = gas, left thumb = brake / reverse, hold both = use your item.
  Items from ? boxes: Turbo, Homing Missile, Goo Slick, Shield, Thunder. Arrow pads boost you; off-road slows you down.
  Re-centre and Invert buttons on the phone; iPhones need one tap on "Enable tilt steering". No tilt sensor? Drag left/right on GAS.
  Needs a browser with WebGL (most laptops and recent smart TVs).

3D characters (pilot: Zip): made with free tools only. Reference art from ChatGPT (T-pose), 3D model from Tencent Hunyuan 3D (free daily generations, GLB download), rigged in Blender with Mixamo-named bones, animated with Mixamo motion capture retargeted in Blender. Rigged models live in `models/` (`models/src/` keeps the raw Hunyuan output). Zip is 3D everywhere: lobby, all party games, Battle Arena, Fighters (run, punch, jump, hit, knockdown), Racing (drive, hit, victory) and the podium (dance). Characters without a model yet keep their 2D art.

Look: "Toybox Blockbuster" style (sunny skies, glossy candy plastic, chunky navy outlines, Lilita One + Fredoka type). Worlds: Beach Stadium (Goal Guard), Polar Splash (Ice Sumo), Candy Board (Tile Takeover), Sky Island (Battle Arena), sky island + cloud platforms (Sky Brawl), Toy Town Stadium (Duel, Tag Team), Sunshine Circuit (Racing).

Roster (8): Rumble, Nova, Zip, Glorp, Shell (Plasma Shot), Vex (Vanish), Moxie (Pogo Stomp), Frost (Ice Wall).

Keyboard players: WASD + Space (A) + E (B), Arrows + Right Shift (A) + / (B).

Characters: pick yours on your phone in the lobby (keyboard players: ◀ ▶). The roster lives in `ROSTER` in index.html; art in `assets/`.

Connections use PeerJS (WebRTC); game data goes straight between devices.

## The Backyard (test page)

`yard/` is a separate test page: https://mistadean.github.io/couch-clash/yard/ . Eight Aussie chibi characters, thumbstick plus three buttons, a free-play backyard and 16 real-time games for 2 to 8 players (bots off / even / fill). Teams: Sausage Sizzle, Capture the Flag, Sheep Heist, Bin Night, Cabana Wars, Hard Rubbish, Mow Wars, Swooping Season, Trolley Derby, Stuck in the Mud. Solo: Bull Rush, Thong Tilt, Speccies, Brandings, Beach Flags, Pool Bombs. It does not touch the main game. Source is in `yard/src`, built into `yard/yard.js` with `yard/src/build.sh`. The TV lowers its own picture quality when it runs slowly; `?q=0` to `?q=4` fixes a level.

New look: https://mistadean.github.io/couch-clash/yard/new/ (opens `yard/?look=1`). The yard is a picture rendered in Blender (`yard/look`), and the TV only draws the characters and loose items over it.
