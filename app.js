/* Mathe-App – app.js (Grundgerüst: Quiz-Motor, Fehlerliste, Fortschritt, Lernzeit, Themes, Sicherung). Texte: content.js */
const C = window.CONTENT, A = C.app, K = "lernapp-" + A.storageKey;
const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const sh = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
const rnd = a => a[Math.floor(Math.random() * a.length)], pad = x => String(x).padStart(2, "0");
document.title = A.title;
const COL = { blau: ["#2f6fed", "#6b9bff", "Blau"], gruen: ["#1f9d55", "#43c47c", "Grün"], lila: ["#7c4dff", "#a98bff", "Lila"], pink: ["#e0409a", "#ff7cc4", "Pink"], orange: ["#e8720c", "#ffa14d", "Orange"] };
const LOGO = `<svg width="60" height="60" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><rect width="512" height="512" rx="96" fill="#8fd0ff"/><circle cx="256" cy="256" r="170" fill="#fff" stroke="#1b1b1b" stroke-width="14"/><path d="M256 256V86A170 170 0 0 1 426 256Z" fill="#2f6fed"/><path d="M256 256H426A170 170 0 0 1 256 426Z" fill="#2f6fed"/><path d="M256 86V426M86 256H426" stroke="#1b1b1b" stroke-width="10"/></svg>`;

/* ---------- Zustand ---------- */
function defS() {
  return { pts: 0, st: {}, t: {}, hard: {}, err: [],
    cfg: { gr: ["klein"], kind: ["mal", "geteilt", "luecke", "zehner", "rest"], fr: ["1/2", "1/4", "3/4", "4/4", "z10"], bk: ["lesen", "faerben", "teil", "rechnen"], lu: ["km", "m", "cm", "mm"], lk: ["umr", "gem", "ver", "rech", "sch"] },
    set: { mode: "auto", color: "blau" } };
}
let S = null; try { S = JSON.parse(localStorage.getItem(K)); } catch (e) {}
S = Object.assign(defS(), S || {}); S.cfg = Object.assign(defS().cfg, S.cfg || {}); S.set = Object.assign(defS().set, S.set || {});
S.cfg.gr = (S.cfg.gr || []).filter(x => x == "klein" || x == "gross"); if (!S.cfg.gr.length) S.cfg.gr = ["klein"];
S.cfg.fr = (S.cfg.fr || []).filter(x => ["1/2", "1/4", "3/4", "4/4", "z10"].includes(x)); if (!S.cfg.fr.length) S.cfg.fr = defS().cfg.fr;
function save() { try { localStorage.setItem(K, JSON.stringify(S)); } catch (e) {} }
const norm = t => String(t).toLowerCase().replace(/[\s.,!?;:"„“()]/g, "");
const accepts = (list, v) => list.map(norm).includes(norm(v));

/* ---------- Aufgaben erzeugen (alles im Kopf lösbar) ---------- */
const GL = { "1/2": "½", "1/4": "¼", "3/4": "¾" }, FR = { "1/2": { s: "½", n: 1, d: 2 }, "1/4": { s: "¼", n: 1, d: 4 }, "3/4": { s: "¾", n: 3, d: 4 }, "4/4": { s: "4/4", n: 4, d: 4 } };
const fmt = (n, d) => n == d ? "1 Ganzes" : GL[n + "/" + d] || n + "/" + d;
const RW = { klein: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], gross: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20] };
const pickF = () => { const k = rnd(S.cfg.fr); if (k == "z10") { const x = 1 + Math.floor(Math.random() * 9); return { key: k, F: { s: x + "/10", n: x, d: 10 } }; } return { key: k, F: FR[k] }; };
function pie(n, on, tap) {                                  // Kuchendiagramm: n Stücke, on = gefärbte Stücke
  const R = 90, c = 100, p = a => (c + R * Math.cos(a)).toFixed(1) + " " + (c + R * Math.sin(a)).toFixed(1);
  let h = `<svg class="pie" viewBox="0 0 200 200" role="img" aria-label="Kuchen mit ${n} Stücken">`;
  for (let i = 0; i < n; i++) {
    const a0 = -Math.PI / 2 + i * 2 * Math.PI / n, a1 = -Math.PI / 2 + (i + 1) * 2 * Math.PI / n;
    h += `<path d="M${c} ${c}L${p(a0)}A${R} ${R} 0 0 1 ${p(a1)}Z" fill="${on.includes(i) ? "var(--pr)" : "var(--card)"}" stroke="var(--tx)" stroke-width="2.5" stroke-linejoin="round"${tap ? ` style="cursor:pointer" onclick="pt(${i})"` : ""}/>`;
  }
  return h + `</svg>`;
}
const num = (q, a, e, k, hk) => ({ q, ty: 1, num: 1, a, acc: [a], opts: [], e, k: ["t:" + k], hk });
function genMal() {
  const k = rnd(S.cfg.kind), r = rnd(S.cfg.gr.flatMap(g => RW[g])), b = 1 + Math.floor(Math.random() * 10), p = r * b, sw = Math.random() < .5, T = "Einmaleins", r2 = Math.max(2, r);
  if (k == "zehner") {
    const s = rnd([10, 100]), hk = `${Math.min(r2, b)} · ${Math.max(r2, b)}`;
    return Math.random() < .5 ? num(`${r2 * s} · ${b} = ?`, String(r2 * b * s), `${r2} · ${b} = ${r2 * b}, dann mal ${s}`, T, hk)
      : num(`${r2 * b * s} : ${b} = ?`, String(r2 * s), `${r2 * b} : ${b} = ${r2}, dann mal ${s}`, T, hk);
  }
  if (k == "rest") {
    const rem = 1 + Math.floor(Math.random() * (r2 - 1)), a = `${b} Rest ${rem}`, x = num(`${r2 * b + rem} : ${r2} = ? (mit Rest)`, a, `${r2} · ${b} = ${r2 * b}, dazu Rest ${rem}: ${a}`, T, `Rest ${r2}`);
    x.acc = [a, `${b} R ${rem}`]; x.num = 0; x.ph = "z. B. 9 Rest 2"; return x;
  }
  const q = k == "mal" ? (sw ? `${b} · ${r} = ?` : `${r} · ${b} = ?`) : k == "geteilt" ? `${p} : ${r} = ?` : sw ? `? · ${r} = ${p}` : `${r} · ? = ${p}`;
  return num(q, String(k == "mal" ? p : b), `${r} · ${b} = ${p}`, T, `${Math.min(r, b)} · ${Math.max(r, b)}`);
}
function genBr() {
  const t = rnd(S.cfg.bk), { key, F } = pickF(), K2 = ["t:Brüche"], ns = [1, 2, 4].map(m => F.d * m).filter(n => n >= 2 && n <= 12);
  if (t == "lesen") {
    const n = rnd(ns), k = n * F.n / F.d, o = Math.floor(Math.random() * n);
    let ot; if (F.d == 10) ot = sh([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x != F.n)).slice(0, 3).map(x => x + "/10"); else { const pool = sh(["½", "¼", "¾", "4/4"].filter(x => x != F.s)); ot = pool.slice(0, 3); }
    return { q: "Welcher Teil des Kuchens ist gefärbt?", vis: pie(n, Array.from({ length: k }, (_, i) => (o + i) % n)), a: F.s, opts: sh([F.s].concat(ot)), e: `${k} von ${n} Stücken sind gefärbt. Das ist ${F.s}.`, k: K2, hk: "Kuchen lesen " + F.s };
  }
  if (t == "faerben") {
    const n = rnd(ns);
    return { q: `Tippe auf die Stücke: Färbe ${F.s} des Kuchens.`, pie: { n, fn: F.n, fd: F.d }, a: F.s, opts: [], e: `${F.s} von ${n} Stücken sind ${n * F.n / F.d} Stücke.`, k: K2, hk: "Kuchen färben " + F.s };
  }
  if (t == "teil") {
    const m = F.d * rnd(F.d == 10 ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12]), a = String(m / F.d * F.n), sm = m <= 16, u = rnd(["€", "kg", "m", "cm", "l"]);
    const x = num(sm ? `Ein Kuchen hat ${m} Stücke. Du isst ${F.s} davon. Wie viele Stücke sind das?` : `Wie viel ist ${F.s} von ${m} ${u}?`, a, `${m} : ${F.d} = ${m / F.d}${F.n > 1 ? `, mal ${F.n} = ${a}` : ""}`, "Brüche", `${F.s} von ${m}`);
    if (sm) x.vis = pie(m, []); return x;
  }
  if (S.cfg.fr.includes("z10") && Math.random() < .5) {
    const d = 10, x = 1 + Math.floor(Math.random() * 9), y = 1 + Math.floor(Math.random() * (d - x)), sm = x + y, q = `${fmt(x, d)} + ${fmt(y, d)} = ?`;
    const w = [...new Set([fmt(sm + 1 <= d ? sm + 1 : sm - 2, d), fmt(sm - 1, d), fmt(sm, 2 * d)])].filter(z => z != fmt(sm, d)).slice(0, 3);
    return { q, a: fmt(sm, d), opts: sh([fmt(sm, d)].concat(w)), e: `Gleiche Nenner: nur die Zähler zählen. ${x} + ${y} = ${sm}.`, k: K2, hk: q };
  }
  const L = C.sums.filter(z => z.f.every(f => S.cfg.fr.includes(f))), z = rnd(L.length ? L : C.sums);
  return z.typed ? num(z.q, z.a, z.e, "Brüche", z.q) : { q: z.q, a: z.a, opts: sh([z.a].concat(z.wrong)), e: z.e, k: K2, hk: z.q };
}
const UP = [["km", "m", 1000], ["m", "cm", 100], ["cm", "mm", 10], ["m", "mm", 1000]];
const GM = [["km", "m", 1000, [100, 200, 250, 300, 400, 500, 600, 750, 800, 900]], ["m", "cm", 100, [10, 20, 25, 30, 40, 50, 60, 75, 80, 90]], ["cm", "mm", 10, [1, 2, 3, 4, 5, 6, 7, 8, 9]]];
const LR = [[["km", "m"], () => { const x = rnd([100, 200, 250, 300, 400, 500, 600, 700, 750, 800, 900]); return [`1 km − ${x} m = ? m`, 1000 - x, `1 km = 1000 m, also 1000 − ${x}`]; }],
  [["m", "cm"], () => { const x = rnd([5, 10, 20, 25, 30, 40, 45, 60, 75, 80, 90]); return [`1 m − ${x} cm = ? cm`, 100 - x, `1 m = 100 cm, also 100 − ${x}`]; }],
  [["cm", "mm"], () => { const x = rnd([1, 2, 3, 4, 5, 6, 7, 8, 9]); return [`1 cm − ${x} mm = ? mm`, 10 - x, `1 cm = 10 mm, also 10 − ${x}`]; }],
  [["m"], () => { const x = rnd([120, 250, 350, 450, 600, 850]); return [`Der Schulweg ist ${x} m lang. Hin und zurück sind es ? m.`, 2 * x, `2 · ${x} = ${2 * x}`]; }],
  [["m", "cm"], () => { const x = rnd([2, 3, 4, 5]), y = rnd([20, 35, 40, 50, 65]); return [`Ein Band ist ${x} m lang. Du schneidest ${y} cm ab. Wie viele cm bleiben?`, x * 100 - y, `${x} m = ${x * 100} cm, minus ${y}`]; }],
  [["m", "cm"], () => { const s = rnd([20, 25, 50]), m = rnd([2, 3, 4, 5]); return [`Ein Schritt ist ${s} cm lang. Wie viele Schritte sind ${m} m?`, m * 100 / s, `${m} m = ${m * 100} cm, geteilt durch ${s}`]; }]];
function genLg() {
  const us = S.cfg.lu, k = rnd(S.cfg.lk), T = "Längen", nm = x => String(x).replace(".", ","), K2 = ["t:Längen"];
  let P = UP.filter(p => us.includes(p[0]) && us.includes(p[1])); if (!P.length) P = UP;
  const [big, sm, f] = rnd(P);
  if (k == "umr") {
    if (Math.random() < .5) { const x = Math.random() < .3 ? rnd([1, 2, 3, 4, 5, 6, 8]) + .5 : rnd([1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 25, 50]), a = String(Math.round(x * f)); return num(`${nm(x)} ${big} = ? ${sm}`, a, `1 ${big} = ${f} ${sm}, also ${nm(x)} · ${f} = ${a}`, T, `${big} → ${sm}`); }
    const x = rnd([1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 25]), v = x * f; return num(`${v} ${sm} = ? ${big}`, String(x), `${f} ${sm} = 1 ${big}, also ${v} : ${f} = ${x}`, T, `${sm} → ${big}`);
  }
  if (k == "gem") {
    let G = GM.filter(g => us.includes(g[0]) && us.includes(g[1])); if (!G.length) G = GM;
    const g = rnd(G), x = rnd([1, 2, 3, 4, 5, 6, 7, 8, 9]), y = rnd(g[3]), a = String(x * g[2] + y);
    return num(`${x} ${g[0]} ${y} ${g[1]} = ? ${g[1]}`, a, `${x} ${g[0]} = ${x * g[2]} ${g[1]}, plus ${y} = ${a}`, T, `${g[0]} + ${g[1]}`);
  }
  if (k == "ver") {
    const A = rnd([1, 2, 3, 4, 5, 6, 7, 8, 9]), d = rnd([-1, 0, 1]) * Math.max(1, f / 10), B = A * f + d, ta = `${A} ${big}`, tb = `${B} ${sm}`, a = d > 0 ? tb : d < 0 ? ta : "gleich lang";
    return { q: `Was ist länger: ${ta} oder ${tb}?`, a, opts: sh([ta, tb, "gleich lang"]), e: `${A} ${big} = ${A * f} ${sm}`, k: K2, hk: `${big} ↔ ${sm} vergleichen` };
  }
  if (k == "rech") {
    let L = LR.filter(r => r[0].every(u => us.includes(u))); if (!L.length) L = LR;
    const [q, a, e] = rnd(L)[1](); return num(q, String(a), e, T, q.slice(0, 18));
  }
  let L = C.est.filter(z => z.u.every(u => us.includes(u))); if (!L.length) L = C.est;
  const z = rnd(L); return { q: z.q, a: z.a, opts: sh([z.a].concat(z.wrong)), e: `Richtig: ${z.a}.`, k: K2, hk: z.q };
}
function gen(f, n) {
  const seen = new Set(), o = [];
  for (let i = 0; i < n * 30 && o.length < n; i++) { const x = f(), id = x.q + (x.vis || "") + JSON.stringify(x.pie || 0); if (!seen.has(id)) { seen.add(id); o.push(x); } }
  while (o.length < n) o.push(f());
  return o;
}

/* ---------- Quiz-Motor ---------- */
let Q = null;
function rec(q, g) {
  q.k.forEach(k => { S.st[k] = S.st[k] || [0, 0]; S.st[k][g ? 0 : 1]++; });
  if (q.hk) S.hard[q.hk] = Math.max(0, (S.hard[q.hk] || 0) + (g ? -1 : 1));
  if (g) { S.pts += 10; FD.record(10); } save();
}
function start(qs, t, er, again) { Q = { qs, t, i: 0, ok: 0, sel: null, pt: [], er: !!er, again }; location.hash = "#quiz"; render(); window.scrollTo && scrollTo(0, 0); }
function quiz() {
  if (!Q) return home();
  const q = Q.qs[Q.i];
  if (!q) return `<h1>Fertig! 🎉</h1><div class="card"><div class="big">${Q.ok} von ${Q.qs.length} richtig</div><p class="mu">+${Q.ok * 10} Punkte</p><p>${Q.ok == Q.qs.length ? "Perfekt!" : Q.ok >= Q.qs.length * .7 ? "Sehr gut gemacht!" : "Übung hilft – versuch es gleich noch einmal."}</p>${Q.again && (!Q.er || S.err.length) ? `<button class="p" onclick="Q.again()">Nochmal üben</button>` : ""}<a class="btn" href="#home">Zur Startseite</a></div>`;
  const open = Q.sel == null;
  let h = `<h1>${esc(Q.t)}</h1><p class="mu">Aufgabe ${Q.i + 1} von ${Q.qs.length} · <a href="#home" style="color:var(--pr)" onclick="Q=null">Beenden</a></p><div class="card">${q.pie ? pie(q.pie.n, Q.pt, open) : q.vis || ""}<div class="big">${esc(q.q)}</div>`;
  q.opts.forEach((o, i) => { const c = open ? "" : o == q.a ? "ok" : o == Q.sel ? "bad" : ""; h += `<button class="opt ${c}" onclick="ans(${i})">${esc(o)}</button>`; });
  if (q.ty && open) h += `<input id="qa" ${q.num ? 'inputmode="numeric" pattern="[0-9]*"' : ""} autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="${esc(q.ph || 'Antwort')}" onkeydown="if(event.key=='Enter')tans()"><button class="p" onclick="tans()">Prüfen</button>`;
  if (q.pie && open) h += `<button class="p" onclick="pck()">Prüfen</button>`;
  if (!open && q.pie && Q.sel != q.a) h += `<p class="mu" style="text-align:center;margin:8px 0 0">So sieht ${esc(q.a)} aus:</p>` + pie(q.pie.n, Array.from({ length: q.pie.n * q.pie.fn / q.pie.fd }, (_, i) => i), false);
  if (!open) h += `<p class="${Q.sel == q.a ? "good" : "badc"}">${Q.sel == q.a ? "Richtig! ✅" : "Nicht ganz."} ${esc(q.e || "")}</p><button class="p" onclick="nxt()">Weiter</button>`;
  return h + `</div>`;
}
function fin(q, g) { Q.sel = g ? q.a : "✗"; if (g) Q.ok++; rec(q, g); errRec(q, g); render(); }
function ans(i) { const q = Q.qs[Q.i]; if (Q.sel != null) return; const g = q.opts[i] == q.a; fin(q, g); if (!g) Q.sel = q.opts[i]; render(); }
function tans() { const q = Q.qs[Q.i], r = $("#qa"); if (Q.sel != null || !r || !norm(r.value)) return; fin(q, accepts(q.acc, r.value)); }
function pt(i) { if (Q.sel != null) return; Q.pt = Q.pt.includes(i) ? Q.pt.filter(x => x != i) : [...Q.pt, i]; render(); }
function pck() { const q = Q.qs[Q.i]; if (Q.sel == null) fin(q, Q.pt.length * q.pie.fd == q.pie.fn * q.pie.n); }
function nxt() { Q.i++; Q.sel = null; Q.pt = []; render(); window.scrollTo && scrollTo(0, 0); }
function errRec(q, g) {                                      // Meine Fehler: nach 2 richtigen Wiederholungen weg
  const key = q.q + "|" + q.a + "|" + (q.vis || "").length + (q.pie ? q.pie.n : ""), it = S.err.find(x => x.key == key);
  if (it) { if (g) { it.ok++; if (it.ok >= 2) S.err = S.err.filter(x => x !== it); } else it.ok = 0; }
  else if (!g && !Q.er) { S.err.push(Object.assign({}, q, { key, ok: 0 })); if (S.err.length > 150) S.err.shift(); }
  save();
}
function errGo(n) { start(sh(S.err).slice(0, n).map(it => Object.assign({}, it, { opts: it.opts.length ? sh(it.opts) : [] })), "Meine Fehler", 1, () => errGo(n)); }
const go = (t, n) => start(gen(t == "mal" ? genMal : t == "lg" ? genLg : genBr, n), t == "mal" ? "Einmaleins" : t == "lg" ? "Längen" : "Brüche", 0, () => go(t, n));
const startTest = n => { const a = Math.ceil(n / 3); start(sh(gen(genMal, a).concat(gen(genBr, a), gen(genLg, n - 2 * a))), "Test", 0, () => startTest(n)); };

/* ---------- Ansichten ---------- */
const NAV = [["home", "Start"], ["einmaleins", "Einmaleins"], ["brueche", "Brüche"], ["laengen", "Längen"], ["test", "Test"], ["fortschritt", "Fortschritt"], ["fehler", "Fehler"], ["einstellungen", "Einstellungen"]];
function render() {
  const v = location.hash.slice(1) || "home";
  $("#nav").innerHTML = NAV.map(n => `<a href="#${n[0]}" class="${n[0] == v ? "on" : ""}">${n[1]}</a>`).join("");
  $("#app").innerHTML = ({ home, einmaleins, brueche, laengen, test, fortschritt, fehler, einstellungen, quiz }[v] || home)();
  const a = $("#qa"); if (a) a.focus();
  const on = $("#nav a.on"); if (on && on.scrollIntoView) on.scrollIntoView({ inline: "center", block: "nearest" });
}
addEventListener("hashchange", () => { render(); window.scrollTo && scrollTo(0, 0); });
const chips = (k, items) => items.map(([v, l]) => `<button class="${S.cfg[k].includes(v) ? "on" : ""}" onclick="tg('${k}','${v}')">${l}</button>`).join("");
function tg(k, v) { const a = S.cfg[k], n = a.includes(v) ? a.filter(x => x != v) : [...a, v]; if (n.length) S.cfg[k] = n; save(); render(); }
function allc(k) { S.cfg[k] = defS().cfg[k]; save(); render(); }
const dk = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
function tm(w) {
  const n = new Date(); if (!w) return S.t[dk(n)] || 0;
  const m = new Date(n); m.setDate(n.getDate() - ((n.getDay() + 6) % 7)); let s = 0;
  for (let i = 0; i < 7; i++) { const d = new Date(m); d.setDate(m.getDate() + i); s += S.t[dk(d)] || 0; }
  return s;
}
const ttxt = () => `Heute: <b>${Math.floor(tm(0) / 60)} min</b> &nbsp;·&nbsp; Woche: <b>${Math.floor(tm(1) / 60)} min</b>`;
function home() {
  const h = new Date().getHours(), g = h < 11 ? "Guten Morgen" : h < 18 ? "Hallo" : "Guten Abend";
  return `<div style="display:flex;align-items:center;gap:12px"><span class="logo">${LOGO}</span><h1 style="margin:0">${g} ${esc(A.child)}! 👋</h1></div>
  <p class="mu">${esc(A.line)} · <b>${S.pts}</b> Punkte</p>
  <div class="grid"><a class="tile" href="#einmaleins"><span>✖️</span>Einmaleins</a><a class="tile" href="#brueche"><span>🍰</span>Brüche</a><a class="tile" href="#laengen"><span>📏</span>Längen</a><a class="tile" href="#test"><span>🏆</span>Test</a><a class="tile" href="#fortschritt"><span>📈</span>Fortschritt</a><a class="tile" href="#fehler"><span>🔁</span>Meine Fehler</a></div>
  <p id="tt" class="mu" style="text-align:center;margin-top:24px">${ttxt()}</p>
  <p class="mu" style="text-align:center;font-size:13px;margin-top:12px">${esc(A.version)}<br>${esc(A.copyright)}</p>`;
}
function einmaleins() {
  return `<h1>Einmaleins ✖️</h1><div class="card"><b>Welches Einmaleins?</b><br>${chips("gr", [["klein", "Kleines 1×1 (1–10)"], ["gross", "Großes 1×1 (11–20)"]])}<br><b>Aufgabenarten</b><br>${chips("kind", [["mal", "Malnehmen"], ["geteilt", "Teilen"], ["luecke", "Lücke"], ["zehner", "Mit Zehnern"], ["rest", "Mit Rest"]])}<p class="mu">Alles im Kopf, ohne Taschenrechner.</p></div><button class="p" onclick="go('mal',10)">10 Aufgaben</button><button class="p" onclick="go('mal',20)">20 Aufgaben</button>`;
}
function brueche() {
  return `<h1>Brüche 🍰</h1><div class="card"><b>Welche Brüche?</b><br>${chips("fr", [["1/2", "½"], ["1/4", "¼"], ["3/4", "¾"], ["4/4", "4/4"], ["z10", "x/10"]])}<br><b>Aufgabenarten</b><br>${chips("bk", [["lesen", "Kuchen lesen"], ["faerben", "Kuchen färben"], ["teil", "Teil von einer Zahl"], ["rechnen", "Rechnen mit Teilen"]])}<p class="mu">Alles im Kopf, ohne Taschenrechner.</p></div><button class="p" onclick="go('br',10)">10 Aufgaben</button><button class="p" onclick="go('br',20)">20 Aufgaben</button>`;
}
function laengen() {
  return `<h1>Längen 📏</h1><div class="card"><b>Welche Einheiten?</b><br>${chips("lu", [["km", "km"], ["m", "m"], ["cm", "cm"], ["mm", "mm"]])}<br><b>Aufgabenarten</b><br>${chips("lk", [["umr", "Umrechnen"], ["gem", "Gemischt (2 m 30 cm)"], ["ver", "Vergleichen"], ["rech", "Rechnen"], ["sch", "Schätzen"]])}<p class="mu">Alles im Kopf, ohne Taschenrechner.</p></div><button class="p" onclick="go('lg',10)">10 Aufgaben</button><button class="p" onclick="go('lg',20)">20 Aufgaben</button>`;
}
function test() {
  return `<h1>Test 🏆</h1><p class="mu">Gemischt aus Einmaleins, Brüchen und Längen, passend zu deiner Auswahl.</p><button class="p" onclick="startTest(10)">Kurz (10)</button><button class="p" onclick="startTest(20)">Groß (20)</button>`;
}
function fortschritt() {
  const rows = Object.entries(S.st).sort(), hard = Object.entries(S.hard).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 10);
  let h = `<h1>Fortschritt</h1>${FD.card()}<h2>Pro Thema</h2>`;
  if (!rows.length) h += `<p class="mu">Noch nichts geübt – los geht’s!</p>`;
  rows.forEach(([k, [o, b]]) => { h += `<div class="card"><div class="row" style="border:0"><b>${esc(k.replace("t:", ""))}</b><span>${o} richtig · ${b} falsch</span></div><div class="bar"><i style="width:${Math.round(o / (o + b) * 100)}%"></i></div></div>`; });
  h += `<h2>Schwierige Aufgaben</h2>`;
  return h + (hard.length ? hard.map(([k, n]) => `<div class="row"><span>${esc(k)}</span><span class="badc">${n}× falsch</span></div>`).join("") : `<p class="mu">Keine schwierigen Aufgaben. Super!</p>`);
}
function fehler() {
  const n = S.err.length, h = `<h1>Meine Fehler 🔁</h1>`;
  if (!n) return h + `<div class="card">Keine Fehler – super gemacht! 🎉<br><span class="mu">Sobald etwas falsch war, taucht es hier auf. Nach zwei richtigen Antworten verschwindet es wieder.</span></div>`;
  return h + `<div class="card"><p class="mu">${n} Aufgabe(n) zum Wiederholen</p><button class="p" onclick="errGo(10)">10 üben</button><button onclick="errGo(30)">30 üben</button></div>`;
}

/* ---------- Einstellungen: Aussehen, Sicherung ---------- */
function setSet(k, v) { S.set[k] = v; save(); applyTheme(); render(); }
function applyTheme() {
  const s = S.set, r = document.documentElement, dm = matchMedia("(prefers-color-scheme: dark)").matches, m = s.mode || "auto", dark = m == "dark" || (m == "auto" && dm);
  if (m == "light" || m == "dark") r.setAttribute("data-theme", m); else r.removeAttribute("data-theme");
  const c = COL[s.color] || COL.blau; r.style.setProperty("--pr", dark ? c[1] : c[0]);
  const mt = document.querySelector('meta[name=theme-color]'); if (mt) mt.content = dark ? "#10141d" : "#f4f7fc";
}
function einstellungen() {
  const s = S.set;
  return `<h1>Einstellungen</h1><h2>Aussehen</h2><div class="card"><b>Helligkeit</b><br>` + [["auto", "Automatisch"], ["light", "Hell"], ["dark", "Dunkel"]].map(a => `<button class="${s.mode == a[0] ? "on" : ""}" onclick="setSet('mode','${a[0]}')">${a[1]}</button>`).join("") +
    `<br><b>Farbe</b><br>` + Object.keys(COL).map(k => `<button class="colb ${s.color == k ? "on" : ""}" style="border-color:${COL[k][0]}" onclick="setSet('color','${k}')"><i style="background:${COL[k][0]}"></i>${COL[k][2]}</button>`).join("") + `</div>
  <h2>Sicherung</h2><div class="card"><b>Daten sichern</b><p class="mu">Der Lernstand liegt nur auf diesem Gerät. Text kopieren und z. B. in einer Notiz speichern.</p><textarea id="ex" readonly>${esc(JSON.stringify(S))}</textarea><button class="p" onclick="cp()">Kopieren</button></div>
  <div class="card"><b>Lernstand löschen</b><p class="mu">Setzt Punkte, Verlauf und Fehler zurück. Die Auswahl und das Aussehen bleiben.</p><button onclick="rst()">Lernstand löschen</button></div>
  <div class="card"><b>Wiederherstellen</b><textarea id="im" placeholder="Gesicherten Text hier einfügen"></textarea><button class="p" onclick="imp()">Wiederherstellen</button><p id="msg"></p></div>`;
}
function rst() { if (confirm("Wirklich alle Punkte, den Verlauf und die Fehler löschen? Das kann nicht rückgängig gemacht werden.")) { const a = S.set, b = S.cfg; S = defS(); S.set = a; S.cfg = b; Q = null; save(); render(); } }
function cp() { const t = $("#ex"); t.select(); try { navigator.clipboard.writeText(t.value); } catch (e) { try { document.execCommand("copy"); } catch (x) {} } }
function imp() {
  try { const d = JSON.parse($("#im").value); if (!d || typeof d != "object" || !d.st) throw 0; S = Object.assign(defS(), d); S.cfg = Object.assign(defS().cfg, S.cfg || {}); S.set = Object.assign(defS().set, S.set || {}); save(); applyTheme(); $("#msg").textContent = "Wiederhergestellt ✅"; }
  catch (e) { $("#msg").textContent = "Das hat nicht geklappt. Ist der ganze Text eingefügt?"; }
}

/* ---------- Lernzeit (nur bei sichtbarer App und Bedienung in den letzten 2 Minuten) ---------- */
let LA = Date.now(), TS = 0;
["click", "keydown", "touchstart", "scroll", "mousemove"].forEach(e => addEventListener(e, () => { LA = Date.now(); }, { passive: true }));
setInterval(() => {
  if (document.visibilityState !== "visible" || Date.now() - LA > 120000) return;
  const k = dk(new Date()); S.t[k] = (S.t[k] || 0) + 5; if (++TS % 6 == 0) save();
  const el = document.getElementById("tt"); if (el) el.innerHTML = ttxt();
}, 5000);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") save(); });
applyTheme();
try { matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme); } catch (e) {}
render();
