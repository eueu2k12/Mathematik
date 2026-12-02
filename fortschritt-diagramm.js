/* ===========================================================================
   Fortschritts-Diagramm (Modul, Version 1.0)
   Punkte-Diagramm je Kalendermonat mit Aktualisieren-Symbol (Linie fährt vom
   Nullpunkt los), Vormonat, bestem Monat und Auszeichnungen.

   Voraussetzungen der App (im Grundgerüst schon vorhanden):
     - globaler Spielstand  S  mit  S.pts  (Gesamtpunkte)
     - Funktion  save()  (Spielstand speichern)  und  render()  (Seite neu zeichnen)
     - CSS-Variablen  --pr --bd --mu --tx --card --bg --ok

   Einbau in 4 Schritten: siehe ANLEITUNG.md
   =========================================================================== */
const FD = (() => {
  const cfg = {
    /* Auszeichnungen: [Punkte, Titel, Symbol] – für jede App anpassbar */
    awards: [[100, "Anfänger", "🌱"], [500, "Entdecker", "🧭"], [1000, "Profi", "⭐"], [5000, "Meister", "🌟"], [10000, "Experte", "🏆"]],
    points: () => S.pts,                                  // Gesamtpunkte
    history: () => (S.ph = S.ph || {}),                   // { "JJJJ-MM-TT": Punkte an diesem Tag }
    rerender: () => render(),
    save: () => save(),
    label: "Punkte"
  };
  let off = 0;                                            // 0 = aktueller Monat, -1 = Vormonat, ...
  const pad = x => String(x).padStart(2, "0");
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const dkey = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const mkey = (y, m) => y + "-" + pad(m + 1);
  const mname = (y, m) => new Date(y, m, 1).toLocaleDateString("de-DE", { month: "long", year: "numeric" });
  function monthSums() { const o = {}; Object.entries(cfg.history()).forEach(([d, p]) => { const k = d.slice(0, 7); o[k] = (o[k] || 0) + p; }); return o; }

  /* Punkte verbuchen: dort aufrufen, wo S.pts erhöht wird */
  function record(n) { const h = cfg.history(), d = dkey(new Date()); h[d] = (h[d] || 0) + n; }

  function refreshButton() {
    return `<button class="fd-rf" onclick="FD.draw(this)" aria-label="Diagramm aktualisieren" title="Diagramm aktualisieren"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 0-14.3-4.6L4 8.5"/><path d="M4 4v4.5h4.5"/><path d="M4 13a8 8 0 0 0 14.3 4.6L20 15.5"/><path d="M20 20v-4.5h-4.5"/></svg></button>`;
  }

  /* Diagramm, Vormonat, bester Monat, Auszeichnungen (ohne Punkte-Zeile) */
  function html() {
    const now = new Date(), o = Math.min(0, off), dt = new Date(now.getFullYear(), now.getMonth() + o, 1), y = dt.getFullYear(), m = dt.getMonth();
    const ms = monthSums(), key = mkey(y, m), dim = new Date(y, m + 1, 0).getDate(), cur = o == 0, hist = cfg.history(), pts = cfg.points();
    const pm = new Date(y, m - 1, 1), pk = mkey(pm.getFullYear(), pm.getMonth());
    const days = []; let last = cur ? now.getDate() : 0;
    for (let d = 1; d <= dim; d++) { const p = hist[key + "-" + pad(d)] || 0; days.push(p); if (!cur && p) last = d; }
    if (!last) last = 1;
    const cum = [0]; for (let d = 1; d <= last; d++) cum.push(cum[d - 1] + days[d - 1]);
    const total = ms[key] || 0, top = Math.max(100, Math.ceil(Math.max(...cum) / 100) * 100);
    const L = 36, R = 330, T = 12, B = 168, X = d => L + d / dim * (R - L), Yv = v => B - v / top * (B - T);
    const line = cum.map((v, d) => (d ? "L" : "M") + X(d).toFixed(1) + " " + Yv(v).toFixed(1)).join("");
    const grid = [0, .5, 1].map(f => `<line x1="${L}" x2="${R}" y1="${Yv(top * f)}" y2="${Yv(top * f)}" stroke="var(--bd)"/><text x="${L - 4}" y="${Yv(top * f) + 4}" text-anchor="end" font-size="10" fill="var(--mu)">${Math.round(top * f)}</text>`).join("");
    const xl = [1, Math.round(dim / 3), Math.round(dim * 2 / 3), dim].map(d => `<text x="${X(d)}" y="184" text-anchor="middle" font-size="10" fill="var(--mu)">${d}</text>`).join("");
    const ex = X(last), ey = Yv(cum[last]);
    const best = Object.entries(ms).sort((a, b) => b[1] - a[1])[0], bn = best ? mname(+best[0].slice(0, 4), +best[0].slice(5) - 1) + " – " + best[1] + " " + cfg.label : "noch kein Monat";
    const title = cfg.awards.filter(a => pts >= a[0]).pop();
    const hasPrev = Object.keys(ms).some(k => k < key);
    return `<div class="fd" style="margin-top:12px"><div class="fd-row" style="border:0"><b>${esc(mname(y, m))}</b><span>${total} ${cfg.label}</span></div>
  <svg viewBox="0 0 340 190" style="width:100%;display:block">${grid}${xl}<line x1="${L}" x2="${L}" y1="${T}" y2="${B}" stroke="var(--bd)"/>
  <path id="fd-line" d="${line}" pathLength="1" fill="none" stroke="var(--pr)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1" stroke-dashoffset="1"/>
  <g id="fd-end" opacity="0"><circle cx="${ex}" cy="${ey}" r="5" fill="var(--pr)"/><text x="${Math.min(ex, R - 18)}" y="${Math.max(ey - 10, 10)}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--tx)">${cum[last]}</text></g></svg>
  <p class="fd-hint">Tippe auf ⟳ – dann fährt die Linie los. Tage im Monat: 1–${dim}.</p>
  <button onclick="FD.go(${o - 1})" ${hasPrev ? "" : "disabled"}>◀ Vormonat${hasPrev ? " · " + (ms[pk] || 0) + " P." : ""}</button>${cur ? "" : `<button onclick="FD.go(${o + 1})">Weiter ▶</button>`}
  <div class="fd-row"><span>🏅 Bester Monat</span><b>${esc(bn)}</b></div>
  <div style="margin-top:8px"><b>Auszeichnungen</b>${title ? ` <span style="color:var(--ok)">· Dein Titel: ${title[2]} ${esc(title[1])}</span>` : ` <span style="color:var(--mu)">· noch ohne Titel</span>`}<div class="fd-aw">${cfg.awards.map(a => `<span class="${pts >= a[0] ? "got" : ""}"><i>${pts >= a[0] ? a[2] : "🔒"}</i>${esc(a[1])}<small>${a[0]}</small></span>`).join("")}</div></div></div>`;
  }

  /* Komplette Karte: Punkte-Zeile mit ⟳ rechts daneben + Diagramm */
  function card() {
    return `<div class="card"><div class="fd-top"><span>${cfg.points()} ${cfg.label}</span>${refreshButton()}</div>${html()}</div>`;
  }

  /* Animation: Linie fährt vom Nullpunkt nach rechts */
  function draw(btn) {
    const p = document.getElementById("fd-line"), e = document.getElementById("fd-end"); if (!p) return;
    if (btn) { btn.classList.add("spin"); setTimeout(() => btn.classList.remove("spin"), 900); }
    p.style.transition = "none"; p.style.strokeDashoffset = "1"; e.style.transition = "none"; e.setAttribute("opacity", "0"); p.getBoundingClientRect();
    p.style.transition = "stroke-dashoffset 1.8s ease-out"; p.style.strokeDashoffset = "0";
    setTimeout(() => { e.style.transition = "opacity .4s"; e.setAttribute("opacity", "1"); }, 1700);
  }
  function go(o) { off = o; cfg.rerender(); }

  return { cfg, record, html, card, refreshButton, draw, go };
})();
