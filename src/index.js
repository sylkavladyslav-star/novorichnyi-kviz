// Новорічний квіз — сервер кімнат (Cloudflare Worker + Durable Object)
import { TIME, STAGES, STAGE1, STAGE1_SPARE, STAGE2, STAGE4, STAGE5, STAGE6, ACTORS, RANK_ROUNDS, RANK_SPARE, POTIONS, INGREDIENTS, POTION_TIME } from './questions.js';
import { MEDIA } from './media.js';

const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const AVATARS = 30;
const GRACE = 1500;            // запас на затримку мережі після кінця таймера
const AUTO_MS = 5000;          // через скільки відлік стартує сам, якщо ведучий не натиснув ▶
const FLUSH_MS = 120;          // як часто максимум розсилати оновлення
const UA = 'novorichnyi-kviz/1.1 (private team quiz on Cloudflare Workers)';

const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// Перемішує картки так, щоб на своєму місці стояла щонайбільше одна (і ніколи не весь правильний порядок)
const mixRank = (items, correct) => {
  for (let t = 0; t < 80; t++) {
    const m = shuffle(items); const same = m.filter((x, i) => x.id === correct[i]).length;
    if (same <= 1) return m;
  }
  return items.slice(1).concat(items[0]);
};
const newCode = () => { const b = new Uint8Array(6); crypto.getRandomValues(b); return [...b].map(x => ALPHA[x % ALPHA.length]).join(''); };
const ACTIVE = ['stage', 'read', 'question', 'reveal', 'sorting'];

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === '/api/rooms' && req.method === 'POST') {
      for (let i = 0; i < 6; i++) {
        const code = newCode(), ownerKey = crypto.randomUUID();
        const stub = env.ROOMS.get(env.ROOMS.idFromName(code));
        const r = await stub.fetch('https://room/init', { method: 'POST', body: JSON.stringify({ code, ownerKey }) });
        if (r.ok) return json({ code, ownerKey });
      }
      return json({ error: 'busy' }, 503);
    }
    const m = url.pathname.match(/^\/api\/rooms\/([A-Z0-9]{6})(\/ws)?$/);
    if (m) {
      const stub = env.ROOMS.get(env.ROOMS.idFromName(m[1]));
      return m[2] ? stub.fetch(req) : stub.fetch('https://room/info');
    }
    if (url.pathname.startsWith('/api/')) return json({ error: 'not found' }, 404);
    return env.ASSETS.fetch(req);
  },
};

export class Room {
  constructor(ctx, env) {
    this.ctx = ctx; this.env = env;
    this.room = null; this.socks = new Map(); this.timer = null; this.dataP = null; this.data = null;
    this.flushT = null; this.dirty = false;
  }

  async load() {
    if (this.room === null) {
      this.room = (await this.ctx.storage.get('room')) || false;
      if (this.room && !this.room.paused && ['question', 'read'].includes(this.room.phase) && this.room.deadline) this.schedule();
    }
    return this.room;
  }

  async fetch(req) {
    const url = new URL(req.url);
    if (url.pathname === '/init') {
      if (await this.load()) return json({ error: 'exists' }, 409);
      const { code, ownerKey } = await req.json();
      this.room = { code, ownerKey, ownerPid: null, hostPid: null, phase: 'lobby', players: [], seq: [], si: -1, answers: {}, deadline: 0, dur: 0, reveal: null, sortOrder: [], dataStatus: 'loading' };
      await this.ctx.storage.put('room', this.room);
      await this.ctx.storage.setAlarm(Date.now() + 24 * 3600e3);
      this.loadData();
      return json({ ok: true });
    }
    const room = await this.load();
    if (!room) return json({ error: 'notfound' }, 404);
    if (url.pathname === '/info') return json({ phase: room.phase, players: room.players.length });
    if (req.headers.get('Upgrade') !== 'websocket') return json({ error: 'expected websocket' }, 426);

    const [client, server] = Object.values(new WebSocketPair());
    server.accept();
    this.socks.set(server, { pid: null });
    server.addEventListener('message', ev => { let m; try { m = JSON.parse(ev.data); } catch { return; } this.onMsg(server, m); });
    const drop = () => {
      const s = this.socks.get(server); this.socks.delete(server);
      if (s && s.pid && ![...this.socks.values()].some(x => x.pid === s.pid)) {
        const p = this.player(s.pid); if (p) { p.online = false; this.changed(); }
      }
    };
    server.addEventListener('close', drop); server.addEventListener('error', drop);
    return new Response(null, { status: 101, webSocket: client });
  }

  async alarm() {
    if (this.socks.size === 0) { await this.ctx.storage.deleteAll(); this.room = false; }
    else await this.ctx.storage.setAlarm(Date.now() + 6 * 3600e3);
  }

  /* ---------- дані з Wikidata / Вікіпедії ---------- */
  loadData() {
    if (!this.dataP) {
      this.dataP = fetchData().then(d => {
        this.data = d;
        if (this.room) { this.room.dataStatus = d.actors.length >= 8 ? 'ready' : (d.actors.length ? 'partial' : 'failed'); this.changed(); }
        return d;
      }).catch(() => { const d = { actors: [], wiki: {} }; this.data = d; if (this.room) { this.room.dataStatus = 'failed'; this.changed(); } return d; });
    }
    return this.dataP;
  }

  /* ---------- допоміжне ---------- */
  player(pid) { return this.room && this.room.players.find(p => p.pid === pid); }
  send(ws, m) { try { ws.send(JSON.stringify(m)); } catch {} }
  err(ws, code) { this.send(ws, { t: 'error', code }); }
  gamers() { return this.room.players.filter(p => p.pid !== this.room.hostPid); }
  canControl(pid) {
    const r = this.room; if (!pid) return false;
    if (pid === r.hostPid) return true;
    const h = this.player(r.hostPid);
    return pid === r.ownerPid && (!h || !h.online);
  }
  smallestTeam() {
    const used = [...new Set(this.gamers().map(p => p.team).filter(t => t >= 0))];
    const pool = used.length ? used : [0, 1, 2, 3];
    const cnt = t => this.gamers().filter(p => p.team === t).length;
    const min = Math.min(...pool.map(cnt));
    const c = pool.filter(t => cnt(t) === min);
    return c[Math.floor(Math.random() * c.length)];
  }

  /* ---------- повідомлення ---------- */
  onMsg(ws, m) {
    const s = this.socks.get(ws); const r = this.room; if (!s || !r) return;
    switch (m.t) {
      case 'hello': {
        let p = m.pid && this.player(m.pid);
        // м’яке повернення (повторно відкрите посилання): лише якщо цей гравець зараз не підключений з іншої вкладки
        if (p && m.soft && [...this.socks.values()].some(x => x.pid === p.pid)) p = null;
        if (p) { s.pid = p.pid; p.online = true; this.send(ws, { t: 'joined', pid: p.pid }); this.changed(true); }
        else this.send(ws, { t: 'state', s: this.publicState() });
        break;
      }
      case 'join': {
        if (s.pid) return;
        if (r.phase === 'final') return this.err(ws, 'started');
        const name = String(m.name || '').trim().slice(0, 20);
        if (!name) return this.err(ws, 'name');
        if (r.players.some(p => p.name.toLowerCase() === name.toLowerCase())) return this.err(ws, 'nameTaken');
        const av = Number(m.avatar);
        if (!Number.isInteger(av) || av < 0 || av >= AVATARS) return this.err(ws, 'avatar');
        if (r.players.some(p => p.avatar === av)) { this.err(ws, 'taken'); return this.send(ws, { t: 'state', s: this.publicState() }); }
        if (r.players.length >= AVATARS) return this.err(ws, 'full');
        const pid = crypto.randomUUID().slice(0, 12);
        const owner = !!m.ownerKey && m.ownerKey === r.ownerKey && !r.ownerPid;
        const p = { pid, name, avatar: av, team: -1, score: 0, online: true };
        if (owner) { r.ownerPid = pid; r.hostPid = pid; }
        if (r.phase !== 'lobby' && !owner) p.team = this.smallestTeam();
        r.players.push(p);
        s.pid = pid; this.send(ws, { t: 'joined', pid }); this.changed(true);
        break;
      }
      case 'leave': {
        if (!s.pid) return;
        const pid = s.pid; s.pid = null;
        if (r.phase === 'lobby') {
          r.players = r.players.filter(x => x.pid !== pid);
          if (r.ownerPid === pid) r.ownerPid = r.players[0] ? r.players[0].pid : null;
          if (r.hostPid === pid) r.hostPid = r.ownerPid;
        } else { const p = this.player(pid); if (p) p.online = false; }
        this.changed(true);
        break;
      }
      case 'setHost': {
        if (s.pid !== r.ownerPid || r.phase !== 'lobby' || !this.player(m.pid)) return;
        r.hostPid = m.pid; this.changed(true);
        break;
      }
      case 'start': {
        if (!this.canControl(s.pid) || r.phase !== 'lobby') return; // старт за будь-якої кількості гравців (зручно для перевірки)
        this.startSorting();
        break;
      }
      case 'next': {
        if (!this.canControl(s.pid) || r.paused) return;
        if (m.si !== undefined && m.si !== r.si) return; // захист від подвійного натискання
        this.next();
        break;
      }
      case 'reveal': {
        if (this.canControl(s.pid) && !r.paused && r.phase === 'question' && m.si === r.si) this.doReveal();
        break;
      }
      case 'pause': {
        if (!this.canControl(s.pid) || r.paused || r.phase === 'lobby' || r.phase === 'final') return;
        r.paused = true;
        if (r.deadline) { r.pauseLeft = Math.max(0, r.deadline - Date.now()); r.deadline = 0; clearTimeout(this.timer); }
        else r.pauseLeft = null;
        this.changed(true);
        break;
      }
      case 'resume': {
        if (!this.canControl(s.pid) || !r.paused) return;
        r.paused = false;
        if (r.pauseLeft != null) { r.deadline = Date.now() + r.pauseLeft; r.pauseLeft = null; this.schedule(); }
        this.changed(true);
        break;
      }
      case 'disband': {
        if (!this.canControl(s.pid) && s.pid !== r.ownerPid) return;
        this.disband();
        break;
      }
      case 'kick': {
        if ((!this.canControl(s.pid) && s.pid !== r.ownerPid) || !m.pid || m.pid === s.pid || m.pid === r.hostPid) return;
        if (!this.player(m.pid)) return;
        r.players = r.players.filter(p => p.pid !== m.pid); delete r.answers[m.pid];
        if (r.ownerPid === m.pid) r.ownerPid = s.pid;
        for (const [w, st] of this.socks) if (st.pid === m.pid) { st.pid = null; this.send(w, { t: 'kicked' }); try { w.close(1000, 'kicked'); } catch {} }
        this.changed(true);
        break;
      }
      case 'draft': {
        if (r.phase !== 'question' || m.si !== r.si || !s.pid) break;
        const q = r.seq[r.si]; if (q.type !== 'rank') break;
        const ids = q.items.map(x => x.id); const ord = Array.isArray(m.order) ? m.order.map(String) : [];
        if (ord.length === ids.length && ids.every(id => ord.includes(id))) (r.drafts ||= {})[s.pid] = ord;
        break;
      }
      case 'scenePlaying': {
        if (!this.canControl(s.pid) || r.phase !== 'read' || m.si !== r.si || !r.waitVideo || r.paused) break;
        const mm = /^yt:[\w-]+@(\d+)-(\d+)$/.exec(r.seq[r.si].img || '');
        r.waitVideo = false; r.dur = mm ? (Number(mm[2]) - Number(mm[1])) * 1000 : 15000; r.deadline = Date.now() + r.dur; this.schedule(); this.changed(true);
        break;
      }
      case 'brew': {
        const pot = r.potion; const pl = this.player(s.pid);
        if (r.phase !== 'potion' || !pot || !pot.started || pot.ended || !pl || s.pid === r.hostPid) break;
        const ings = Array.isArray(m.ings) ? [...new Set(m.ings.map(String))].filter(id => INGREDIENTS.some(x => x.id === id)).slice(0, 5) : [];
        if (ings.length < 3) break;
        pot.brews[s.pid] = brewPotion(ings, +m.heat || 0, +m.stirs || 0);
        pot.brews[s.pid].at = Date.now();
        if (m.lang === 'en' || m.lang === 'uk') pl.lang = m.lang;
        this.changed(true);
        break;
      }
      case 'answer': this.answer(s.pid, m); break;
      case 'again': {
        if (this.canControl(s.pid) && r.phase === 'final') this.toLobby();
        break;
      }
    }
  }

  /* ---------- хід гри ---------- */
  startSorting() {
    const r = this.room; const ps = shuffle(this.gamers()); const n = ps.length;
    const teams = shuffle([0, 1, 2, 3]).slice(0, Math.min(4, n));
    r.players.forEach(p => { p.team = -1; p.score = 0; p.st = null; }); r.awards = null; r.potion = null;
    ps.forEach((p, i) => { p.team = teams[i % teams.length]; });
    r.sortOrder = ps.map(p => p.pid);
    r.seq = []; r.si = -1; r.answers = {}; r.reveal = null;
    r.phase = 'sorting';
    r.dur = Math.min(16000, Math.max(5000, 2500 + 900 * n)); r.sortAt = Date.now(); r.deadline = 0;
    r.stageGain = {};
    this.loadData();
    this.changed(true); // далі — коли ведучий натисне «Далі»
  }

  schedule() {
    clearTimeout(this.timer);
    const r = this.room; const extra = r.phase === 'question' ? GRACE : 0;
    this.timer = setTimeout(() => this.onTimer(), Math.max(0, r.deadline - Date.now()) + extra);
  }

  async onTimer() {
    const r = this.room; if (!r) return;
    if (r.phase === 'sorting') {
      if (!r.seq.length) {
        const d = await Promise.race([this.loadData(), new Promise(res => setTimeout(() => res(this.data || { actors: [], wiki: {} }), 9000))]);
        if (this.room.phase !== 'sorting') return;
        r.seq = buildSequence(d);
      }
      this.goTo(0);
    } else if (r.phase === 'question') this.doReveal();
    else if (r.phase === 'potion') { this.endPotion(); this.changed(true); }
    else if (r.phase === 'read' && !r.paused) {
      if (r.scenePhase === 'video') { r.scenePhase = 'ended'; r.deadline = 0; r.dur = 0; this.changed(true); }
      else this.startQuestion();
    }
  }

  goTo(i) {
    const r = this.room; clearTimeout(this.timer);
    if (i >= r.seq.length && !r.potion) { r.potion = { started: false, ended: false, brews: {} }; r.phase = 'potion'; r.si = r.seq.length; r.deadline = 0; r.dur = 0; r.reveal = null; return this.changed(true); }
    if (i >= r.seq.length) { r.awards = computeAwards(this.gamers()); r.phase = 'final'; r.si = r.seq.length; r.deadline = 0; r.dur = 0; r.reveal = null; return this.changed(true); }
    r.si = i; r.answers = {}; r.atimes = {}; r.reveal = null; r.deadline = 0; r.dur = 0;
    r.phase = r.seq[i].kind === 'stage' ? 'stage' : r.seq[i].kind === 'result' ? 'result' : 'read';
    r.waitVideo = false;
    if (r.phase === 'read') {
      r.dur = this.autoDelay(r.seq[i]);
      // сцена етапу 2: відлік починається лише тоді, коли відео справді заграло на екрані ведучого
      if (r.seq[i].scene && /^yt:/.test(r.seq[i].img || '')) { r.waitVideo = true; r.scenePhase = 'video'; r.deadline = 0; }
      else { r.scenePhase = null; r.deadline = Date.now() + r.dur; }
    }
    this.changed(true);
    if (r.phase === 'read' && r.deadline) this.schedule();
  }

  async next() {
    const r = this.room;
    if (r.phase === 'sorting') {
      if (this.building) return; this.building = true;
      try {
        if (!r.seq.length) {
          const d = await Promise.race([this.loadData(), new Promise(res => setTimeout(() => res(this.data || { actors: [], wiki: {} }), 8000))]);
          if (this.room.phase !== 'sorting') return;
          r.seq = buildSequence(d);
        }
        this.goTo(0);
      } finally { this.building = false; }
      return;
    }
    if (r.phase === 'potion') {
      if (!r.potion.started) { r.potion.started = true; r.dur = POTION_TIME; r.deadline = Date.now() + POTION_TIME; this.schedule(); return this.changed(true); }
      if (!r.potion.ended) { clearTimeout(this.timer); this.endPotion(); return this.changed(true); }
      return this.goTo(r.seq.length);
    }
    if (r.phase === 'stage' || r.phase === 'reveal' || r.phase === 'result') this.goTo(r.si + 1);
    else if (r.phase === 'read') {
      // сцена: після відео ведучий сам показує питання, а таймер на відповідь іде тільки після читання
      if (r.scenePhase === 'video' || r.scenePhase === 'ended') {
        r.scenePhase = 'read'; r.waitVideo = false; r.dur = AUTO_MS; r.deadline = Date.now() + AUTO_MS; this.schedule(); this.changed(true);
      } else this.startQuestion();
    }
  }

  startQuestion() {
    const r = this.room; const q = r.seq[r.si]; r.waitVideo = false; r.scenePhase = null;
    r.phase = 'question'; r.answers = {}; r.drafts = {}; r.dur = q.time; r.deadline = Date.now() + q.time;
    this.changed(true); this.schedule();
  }

  // Скільки чекати, перш ніж відлік запуститься сам: відео етапу 2 — поки триває сцена, бліц — 2 с, решта — 7 с
  autoDelay(q) {
    const m = /^yt:[\w-]+@(\d+)-(\d+)$/.exec(q.img || '');
    if (q.scene && m) return (Number(m[2]) - Number(m[1])) * 1000 + 5000; // уся сцена + 5 с, щоб ведучий встиг натиснути «Далі»
    if (q.blitz) return 2000;
    return 5000;
  }

  answer(pid, m) {
    const r = this.room; if (r.phase !== 'question' || r.paused || !pid || pid === r.hostPid || m.si !== r.si) return;
    if (!this.player(pid) || r.answers[pid] !== undefined || Date.now() > r.deadline + GRACE) return;
    const q = r.seq[r.si];
    if (q.type === 'choice') {
      const c = Number(m.choice); if (!(Number.isInteger(c) && c >= 0 && c < q.options.length)) return;
      r.answers[pid] = c;
    } else {
      const ids = q.items.map(x => x.id); const ord = Array.isArray(m.order) ? m.order.map(String) : [];
      if (ord.length !== ids.length || !ids.every(id => ord.includes(id))) return;
      r.answers[pid] = ord;
    }
    (r.atimes ||= {})[pid] = Math.max(0, Date.now() - (r.deadline - r.dur));
    this.changed();
    const all = this.gamers();
    if (all.length && all.every(p => r.answers[p.pid] !== undefined)) {
      clearTimeout(this.timer); this.timer = setTimeout(() => { if (this.room && this.room.phase === 'question' && !this.room.paused) this.doReveal(); }, 1200);
    }
  }

  doReveal() {
    const r = this.room; clearTimeout(this.timer);
    const q = r.seq[r.si]; const gained = {}; const teamGained = [0, 0, 0, 0];
    if (q.type === 'rank') for (const p of this.gamers()) if (r.answers[p.pid] === undefined && r.drafts && r.drafts[p.pid]) r.answers[p.pid] = r.drafts[p.pid];
    for (const p of this.gamers()) {
      const a = r.answers[p.pid]; let pts = 0;
      if (q.type === 'choice') { if (a === q.correct) pts = 1; }
      else if (Array.isArray(a)) a.forEach((id, i) => { if (id === q.correct[i]) pts += 0.5; });
      p.score += pts; gained[p.pid] = pts; if (p.team >= 0) teamGained[p.team] += pts;
      // статистика для номінацій
      const st = (p.st ||= { c: 0, ft: 0, fn: 0, run: 0, best: 0, late: 0, first: 0, s: {} });
      const t = (r.atimes || {})[p.pid]; const ok = q.type === 'choice' ? pts === 1 : pts >= 2;
      st.s[q.stage] = (st.s[q.stage] || 0) + pts;
      if (a !== undefined && t !== undefined && r.dur - t < 5000) st.late++;
      if (ok) { st.c++; if (t !== undefined && q.type === 'choice') { st.ft += t; st.fn++; } st.run++; st.best = Math.max(st.best, st.run); }
      else st.run = 0;
    }
    { // хто першим відповів правильно
      let fp = null, ft = Infinity;
      for (const p of this.gamers()) { const t = (r.atimes || {})[p.pid]; if (gained[p.pid] > 0 && t !== undefined && t < ft) { ft = t; fp = p; } }
      if (fp) fp.st.first++;
    }
    r.stageGain = r.stageGain || {}; const sg = (r.stageGain[q.stage] ||= [0, 0, 0, 0]); teamGained.forEach((v, i) => { sg[i] += v; });
    r.reveal = { correct: q.correct, values: q.values || null, fact: q.fact || null, answer: q.answer || null, gained, teamGained, answers: r.answers };
    r.phase = 'reveal'; r.deadline = 0; r.dur = 0;
    this.changed(true);
  }

  async disband() {
    clearTimeout(this.timer); clearTimeout(this.flushT);
    const msg = JSON.stringify({ t: 'closed' });
    for (const ws of this.socks.keys()) { try { ws.send(msg); ws.close(1000, 'closed'); } catch {} }
    this.socks.clear(); this.room = false;
    await this.ctx.storage.deleteAll();
  }

  // кінець варіння: хто не встиг — отримує випадкове зілля («інші учні допомогли»)
  endPotion() {
    const r = this.room; const pot = r.potion; pot.ended = true; r.deadline = 0; r.dur = 0;
    for (const p of this.gamers()) {
      if (pot.brews[p.pid]) continue;
      const ids = [...INGREDIENTS].sort(() => Math.random() - .5).slice(0, 3).map(x => x.id);
      pot.brews[p.pid] = Object.assign(brewPotion(ids, 70, 3), { at: Date.now(), helped: true });
    }
  }

  toLobby() {
    const r = this.room; clearTimeout(this.timer);
    Object.assign(r, { phase: 'lobby', seq: [], si: -1, answers: {}, reveal: null, deadline: 0, dur: 0, sortOrder: [], paused: false, pauseLeft: null });
    r.players.forEach(p => { p.team = -1; p.score = 0; p.st = null; }); r.awards = null; r.potion = null;
    this.changed(true);
  }

  /* ---------- стан для клієнтів ---------- */
  publicState() {
    const r = this.room; if (!r) return null;
    const teamScores = [0, 0, 0, 0];
    this.gamers().forEach(p => { if (p.team >= 0) teamScores[p.team] += p.score; });
    const item = r.si >= 0 && r.si < r.seq.length ? r.seq[r.si] : null;
    let card = null;
    if (item && item.kind === 'stage') card = { kind: 'stage', stage: item.stage, title: item.title, rules: item.rules };
    else if (item && item.kind === 'result') card = { kind: 'result', stage: item.stage, title: item.title, gains: (r.stageGain && r.stageGain[item.stage]) || [0, 0, 0, 0], last: r.si >= r.seq.length - 1 };
    else if (item) card = { kind: 'q', type: item.type, stage: item.stage, num: item.num, of: item.of, title: item.title, img: item.img || null, credit: item.credit || null, items: item.items || null, options: item.options || null, top: item.top || null, bottom: item.bottom || null, time: item.time, scene: !!item.scene, qk: item.qk || null };
    const assets = r.phase === 'lobby' ? [] : r.seq.flatMap(x => [x.img, ...(x.items || []).map(i => i.img)]).filter(u => u && !u.startsWith('yt:') && !/\.(mp4|webm|mov|m4v)(\?|$)/i.test(u));
    return {
      code: r.code, phase: r.phase, ownerPid: r.ownerPid, hostPid: r.hostPid, dataStatus: r.dataStatus,
      players: r.players.map(({ pid, name, avatar, team, score, online, st, lang }) => ({ pid, name, avatar, team, score, online, lang: lang || null, ss: (st && st.s) || {} })),
      potion: r.potion ? { started: r.potion.started, ended: r.potion.ended, brews: r.potion.brews } : null,
      teamScores, si: r.si, seqLen: r.seq.length, card,
      remaining: r.paused ? (r.pauseLeft || 0) : (r.deadline ? Math.max(0, r.deadline - Date.now()) : 0), duration: r.dur || 0, paused: !!r.paused, waitVideo: !!(r.phase === 'read' && r.waitVideo), scenePhase: r.phase === 'read' ? (r.scenePhase || null) : null,
      answered: r.phase === 'question' ? Object.keys(r.answers) : [],
      reveal: r.phase === 'reveal' ? r.reveal : null,
      sortOrder: r.sortOrder || [], assets, stageGain: r.stageGain || {}, stageCount: STAGES.length, awards: r.phase === 'final' ? (r.awards || {}) : null, sortElapsed: r.phase === 'sorting' && r.sortAt ? Date.now() - r.sortAt : 0,
    };
  }

  // Зміни збираються в один пакет (не частіше ніж раз на FLUSH_MS), щоб 30 відповідей не давали 900 повідомлень.
  changed(urgent) {
    this.dirty = true;
    if (urgent) return this.flush();
    if (!this.flushT) this.flushT = setTimeout(() => this.flush(), FLUSH_MS);
  }
  flush() {
    clearTimeout(this.flushT); this.flushT = null;
    if (!this.dirty || !this.room) return; this.dirty = false;
    this.ctx.storage.put('room', this.room);
    const msg = JSON.stringify({ t: 'state', s: this.publicState() });
    for (const ws of this.socks.keys()) { try { ws.send(msg); } catch {} }
  }
}

/* ---------- збирання питань ---------- */
function choiceQ(src, extra) {
  if (src.correct) // фіксований порядок варіантів із questions.js
    return { type: 'choice', title: src.q, options: src.o, correct: src.correct - 1, fact: src.fact || null, img: src.media || null, answer: src.answer || null, ...extra };
  const opts = shuffle(src.o.map((x, i) => ({ x, ok: i === 0 })));
  return { type: 'choice', title: src.q, options: opts.map(o => o.x), correct: opts.findIndex(o => o.ok), fact: src.fact || null, img: src.media || null, answer: src.answer || null, ...extra };
}
function pick4(pool, key) {
  for (let t = 0; t < 80; t++) {
    const s = shuffle(pool).slice(0, 4); if (s.length < 4) return null;
    const vals = s.map(x => x[key]); if (new Set(vals).size < 4) continue;
    if (key === 'h') { const v = [...vals].sort((a, b) => a - b); if (v.some((x, i) => i && x - v[i - 1] < 2)) continue; }
    return s;
  }
  return null;
}
function rankQ(def, d, used) {
  const credit = { uk: 'Фото: Wikimedia Commons', en: 'Photos: Wikimedia Commons' };
  if (def.type === 'static') {
    const ids = def.items.map((_, i) => 'r' + i);
    const values = {}; def.items.forEach((it, i) => { values[ids[i]] = it.value; });
    const items = mixRank(def.items.map((it, i) => ({ id: ids[i], name: it.name })), ids);
    return { type: 'rank', title: def.title, top: def.top, bottom: def.bottom, items, correct: ids, values, img: def.media || null, answer: def.answer || null };
  }
  const H = def.metric === 'height'; const key = H ? 'h' : 'birth';
  const byEn = n => d.actors.find(a => ACTORS[+a.id.slice(1)] && ACTORS[+a.id.slice(1)].en === n);
  let pool = d.actors.filter(a => a[key] && !(def.exclude || []).some(n => byEn(n) === a));
  let s = null;
  if (def.fixed) { const f = def.fixed.map(byEn); if (f.every(a => a && a[key]) && new Set(f.map(a => a[key])).size === 4) s = f; }
  if (!s && def.include) {
    const must = def.include.map(byEn).filter(a => a && a[key]);
    for (let t = 0; t < 80 && !s; t++) {
      const rest = shuffle(pool.filter(a => !must.includes(a) && !used.has(a.id))).slice(0, 4 - must.length);
      const c = [...must, ...rest]; if (c.length < 4) break;
      const v = c.map(a => a[key]).sort(); if (new Set(v).size < 4) continue;
      if (H) { const n = [...v].sort((a, b) => a - b); if (n.some((x, i) => i && x - n[i - 1] < 2)) continue; }
      s = c;
    }
  }
  if (!s) s = pick4(pool.filter(a => !used.has(a.id)), key) || pick4(pool, key);
  if (!s) return null;
  s.forEach(a => used.add(a.id));
  const asc = def.order === 'shortFirst' || def.order === 'youngFirst';
  // зріст: за замовчуванням найвищий згори; вік: за замовчуванням найстарший згори
  const correct = [...s].sort((a, b) => H ? (asc ? a.h - b.h : b.h - a.h) : (asc ? (a.birth < b.birth ? 1 : -1) : (a.birth < b.birth ? -1 : 1))).map(a => a.id);
  const values = {}; s.forEach(a => { values[a.id] = H ? { uk: a.h + ' см', en: a.h + ' cm' } : { uk: a.birth.slice(0, 4) + ' р. н.', en: 'born ' + a.birth.slice(0, 4) }; });
  let items = shuffle(s); if (items.map(a => a.id).join() === correct.join()) items = items.reverse();
  return {
    type: 'rank', credit, correct, values, img: def.media || null, answer: def.answer || null,
    title: H ? { uk: 'Розстав акторів за зростом', en: 'Rank the actors by height' } : { uk: 'Розстав акторів за віком', en: 'Rank the actors by age' },
    top: H ? (asc ? { uk: 'Найнижчий', en: 'Shortest' } : { uk: 'Найвищий', en: 'Tallest' }) : (asc ? { uk: 'Наймолодший', en: 'Youngest' } : { uk: 'Найстарший', en: 'Oldest' }),
    bottom: H ? (asc ? { uk: 'Найвищий', en: 'Tallest' } : { uk: 'Найнижчий', en: 'Shortest' }) : (asc ? { uk: 'Найстарший', en: 'Oldest' } : { uk: 'Наймолодший', en: 'Youngest' }),
    items: mixRank(s, correct).map(a => ({ id: a.id, name: a.name, actor: a.actor, img: a.img })),
  };
}
// Номінації: кожен гравець отримує одну — ту, де він найсильніший серед усіх.
const AWARDS = ['eye', 'snitch', 'spells', 'seer', 'timeturner', 'truth', 'felix', 'first', 'last', 'captain'];
// Зілля: сума рис інгредієнтів; однаковий рецепт завжди дає однаковий результат
function hashStr(str) { let h = 2166136261; for (const ch of str) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function brewPotion(ings, heat, stirs) {
  const sum = {}; let total = 0;
  for (const id of ings) { const it = INGREDIENTS.find(x => x.id === id); for (const [k, v] of Object.entries(it.t)) { sum[k] = (sum[k] || 0) + v; total += v; } }
  const key = [...ings].sort().join('+'); const h = hashStr(key);
  const traits = Object.keys(sum).sort((a, b) => sum[b] - sum[a] || (hashStr(key + a) - hashStr(key + b)));
  const main = traits[0], second = traits[1] || null;
  const pot = POTIONS.find(p => p.trait === main) || POTIONS[h % POTIONS.length];
  const purity = Math.round(sum[main] / total * 100);
  // сила: від рецепта + як добре нагріли й помішали
  const heatOk = heat >= 55 && heat <= 85 ? 8 : 0; const stirOk = Math.min(6, stirs * 2);
  const power = Math.min(99, 60 + (h % 26) + heatOk + stirOk);
  const sec = second && POTIONS.find(p => p.trait === second);
  return { p: pot.id, pu: purity, pw: power, s2: sec ? sec.id : null, ings };
}

function computeAwards(players) {
  const S = p => p.st || { c: 0, ft: 0, fn: 0, best: 0, late: 0, first: 0, s: {} };
  const teamMax = {}; players.forEach(p => { teamMax[p.team] = Math.max(teamMax[p.team] || 0, p.score); });
  const metric = {
    eye: p => S(p).s[6] || 0,
    snitch: p => S(p).fn >= 3 ? 1e6 - S(p).ft / S(p).fn : 0,
    spells: p => S(p).s[1] || 0,
    seer: p => S(p).s[2] || 0,
    timeturner: p => S(p).s[3] || 0,
    truth: p => (S(p).s[4] || 0) + (S(p).s[5] || 0),
    felix: p => S(p).best,
    first: p => S(p).first,
    last: p => S(p).late,
    captain: p => teamMax[p.team] ? p.score / teamMax[p.team] + p.score / 1000 : 0,
  };
  // нагороди рахуємо окремо в кожному факультеті, щоб усередині факультету значки не повторювались
  const out = {};
  const teams = [...new Set(players.map(p => p.team))];
  for (const tm of teams) Object.assign(out, awardsFor(players.filter(p => p.team === tm), metric));
  return out;
}
function awardsFor(players, metric) {
  const ranked = {}; AWARDS.forEach(id => { ranked[id] = [...players].sort((a, b) => metric[id](b) - metric[id](a)); });
  const out = {}; const count = {};
  // 1) у кожній номінації — найкращий гравець, якщо в нього є хоч якийсь результат
  for (const id of AWARDS) {
    const p = ranked[id].find(x => !out[x.pid] && metric[id](x) > 0);
    if (p) { out[p.pid] = { id, rank: 1 }; count[id] = 1; }
  }
  // 2) решті — номінація, де вони стоять найвище
  for (const p of players) {
    if (out[p.pid]) continue;
    let best = null, bestPos = Infinity;
    const free = AWARDS.filter(id => !count[id]);
    for (const id of (free.length ? free : AWARDS)) {
      const pos = ranked[id].indexOf(p) - (metric[id](p) > 0 ? 0 : players.length) * -1;
      const score = pos + (count[id] || 0) * 0.01;
      if (score < bestPos) { bestPos = score; best = id; }
    }
    out[p.pid] = { id: best, rank: ranked[best].indexOf(p) + 1 }; count[best] = (count[best] || 0) + 1;
  }
  return out;
}

function buildSequence(d) {
  const stage = n => ({ kind: 'stage', stage: n, title: STAGES[n - 1].title, rules: STAGES[n - 1].rules });
  const seq = [];
  const s1 = STAGE1.map(src => {
    if (!src.wiki || src.media) return choiceQ(src, {}); // фото до питань — свої, з public/media
    const img = d.wiki && d.wiki[src.wiki];
    return img ? choiceQ(src, { img, credit: { uk: 'Фото: Вікіпедія', en: 'Photo: Wikipedia' } }) : choiceQ(STAGE1_SPARE, {});
  });
  // етап 2: «що далі?» і питання на уважність, перемішані; питання на уважність без відео пропускаємо
  // етап 2 — «що далі?»; питання на уважність — окремим етапом після «Правда чи міф?» (без відео пропускаються)
  const all2 = STAGE2.map((src, i) => ({ src, mk: '2-' + (i + 1) }));
  const s2 = all2.filter(x => !x.src.detail).map(x => choiceQ(x.src, { mk: x.mk, qk: 'next', scene: true }));
  let att = all2.filter(x => x.src.detail && MEDIA && MEDIA[x.mk] && MEDIA[x.mk].q);
  const firstA = att.filter(x => x.src.first); att = [...firstA, ...shuffle(att.filter(x => !x.src.first))];
  const sAtt = att.map(x => choiceQ(x.src, { mk: x.mk, qk: 'detail', scene: true }));
  const used = new Set();
  let spare = 0;
  const s3 = RANK_ROUNDS.map(def => rankQ(def, d, used) || rankQ(RANK_SPARE[spare++ % RANK_SPARE.length], d, used));
  const s4 = STAGE4.map(src => choiceQ(src, {}));
  const s5 = STAGE5.map(src => choiceQ(src, {}));
  const s6 = STAGE6.map(src => choiceQ(src, { blitz: true }));
  [[1, s1, TIME.quiz], [2, s2, TIME.next], [3, s3, TIME.rank], [4, s4, TIME.quiz], [5, s5, TIME.tf], [6, sAtt, TIME.next], [7, s6, TIME.blitz]].forEach(([n, qs, time]) => {
    seq.push(stage(n));
    qs.forEach((q, i) => {
      const key = q.mk || (n + '-' + (n === 1 ? String(i + 1).padStart(2, '0') : String(i + 1)));
      const m = (MEDIA && MEDIA[key]) || {};
      const item = { kind: 'q', stage: n, num: i + 1, of: qs.length, time, ...q, key };
      if (m.q) { item.img = m.q; item.credit = null; }
      if (m.a) item.answer = m.a;
      seq.push(item);
    });
    seq.push({ kind: 'result', stage: n, title: STAGES[n - 1].title });
  });
  return seq;
}

/* ---------- завантаження фото й даних ---------- */
async function fetchData() {
  const wikiTitles = STAGE1.filter(q => q.wiki && !q.media).map(q => q.wiki);
  const [actors, wiki] = await Promise.all([fetchActors().catch(() => []), wikiTitles.length ? fetchWiki(wikiTitles).catch(() => ({})) : {}]);
  return { actors, wiki };
}

async function fetchActors() {
  let by = null;
  try { by = await actorsSparql(); } catch {}
  if (!by || Object.keys(by).length < 4) { try { by = await actorsApi(); } catch {} }
  if (!by) return [];
  return ACTORS.map((a, i) => {
    const e = by[a.en]; if (!e || !e.img) return null;
    const h = e.h && e.h > 120 && e.h < 230 ? e.h : null;
    return { id: 'a' + i, name: a.name, actor: a.actor, h, birth: e.birth || null, img: e.img };
  }).filter(Boolean);
}

async function actorsSparql() {
  const values = ACTORS.map(a => `"${a.en}"@en`).join(' ');
  const q = `SELECT ?item ?name ?h ?birth ?img WHERE {
    VALUES ?name { ${values} }
    ?item rdfs:label ?name ; wdt:P31 wd:Q5 .
    FILTER EXISTS { ?item wdt:P106 ?o . VALUES ?o { wd:Q33999 wd:Q10800557 wd:Q10798782 wd:Q2259451 } }
    OPTIONAL { ?item p:P2048/psn:P2048/wikibase:quantityAmount ?h }
    OPTIONAL { ?item wdt:P569 ?birth }
    OPTIONAL { ?item wdt:P18 ?img }
  }`;
  const res = await fetch('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(q), {
    headers: { Accept: 'application/sparql-results+json', 'User-Agent': UA }, signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error('sparql ' + res.status);
  const j = await res.json(); const tmp = {};
  for (const b of j.results.bindings) {
    const e = (tmp[b.name.value] ||= { items: new Set(), h: null, birth: null, img: null });
    e.items.add(b.item.value);
    if (b.h && e.h == null) e.h = Math.round(parseFloat(b.h.value) * 100);
    if (b.birth && !e.birth) e.birth = b.birth.value.slice(0, 10);
    if (b.img && !e.img) e.img = b.img.value.replace(/^http:/, 'https:') + '?width=360';
  }
  const by = {}; for (const [n, e] of Object.entries(tmp)) if (e.items.size === 1) by[n] = e;
  return by;
}

// Запасний шлях через звичайний API Wikidata, якщо SPARQL недоступний.
async function actorsApi() {
  const W = 'https://www.wikidata.org/w/api.php?format=json&origin=*&';
  const ids = {};
  await Promise.all(ACTORS.map(async a => {
    try {
      const r = await fetch(W + 'action=wbsearchentities&type=item&language=en&limit=1&search=' + encodeURIComponent(a.en), { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(6000) });
      const j = await r.json(); if (j.search && j.search[0]) ids[a.en] = j.search[0].id;
    } catch {}
  }));
  const list = Object.values(ids); if (!list.length) return null;
  const r = await fetch(W + 'action=wbgetentities&props=claims&ids=' + list.join('|'), { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(8000) });
  const j = await r.json(); const by = {};
  for (const [name, id] of Object.entries(ids)) {
    const c = j.entities && j.entities[id] && j.entities[id].claims; if (!c) continue;
    const v = p => c[p] && c[p][0] && c[p][0].mainsnak && c[p][0].mainsnak.datavalue && c[p][0].mainsnak.datavalue.value;
    const hv = v('P2048'); let h = null;
    if (hv && hv.amount) { const amt = parseFloat(hv.amount); h = /Q11573$/.test(hv.unit) ? Math.round(amt * 100) : /Q174728$/.test(hv.unit) ? Math.round(amt) : null; }
    const bv = v('P569'); const iv = v('P18');
    by[name] = { h, birth: bv && bv.time ? bv.time.slice(1, 11) : null, img: iv ? 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(iv) + '?width=360' : null };
  }
  return by;
}

async function fetchWiki(titles) {
  const out = {};
  await Promise.all(titles.map(async t => {
    try {
      const r = await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(t), { headers: { Accept: 'application/json', 'User-Agent': UA }, signal: AbortSignal.timeout(6000) });
      if (!r.ok) return;
      const j = await r.json(); const src = j.thumbnail && j.thumbnail.source;
      if (src) out[t] = src.replace(/\/\d+px-/, '/640px-');
    } catch {}
  }));
  return out;
}
