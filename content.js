/* content.js – Texte und feste Aufgaben der Mathe-App (Rechenaufgaben werden in app.js zufällig erzeugt). */
window.CONTENT = {
  app: {
    title: "Mathe Trainer", child: "Mia", line: "Klasse 5 · Mathematik",
    version: "Version 0.2612", copyright: "Copyright by Patrick Uhle",
    storageKey: "mathe"            // EINDEUTIG pro App
  },
  /* Rechnen mit Teilen: f = benötigte Brüche (nur Aufgaben, die zur Auswahl passen). Ohne typed = Multiple Choice */
  sums: [
    { q: "½ + ½ = ?", a: "1 Ganzes", wrong: ["½", "¼"], f: ["1/2"], e: "Zwei Hälften sind ein Ganzes." },
    { q: "¼ + ¼ = ?", a: "½", wrong: ["¼", "¾"], f: ["1/4"], e: "Zwei Viertel sind eine Hälfte." },
    { q: "¼ + ¼ + ¼ = ?", a: "¾", wrong: ["½", "1 Ganzes"], f: ["1/4", "3/4"], e: "Drei Viertel." },
    { q: "½ + ¼ = ?", a: "¾", wrong: ["½", "1 Ganzes"], f: ["1/2", "1/4", "3/4"], e: "½ sind zwei Viertel, dazu ein Viertel: ¾." },
    { q: "¾ + ¼ = ?", a: "1 Ganzes", wrong: ["½", "¾"], f: ["3/4", "1/4"], e: "Vier Viertel sind ein Ganzes." },
    { q: "1 Ganzes − ¼ = ?", a: "¾", wrong: ["½", "¼"], f: ["1/4", "3/4"], e: "Von vier Vierteln fehlt eins: ¾." },
    { q: "1 Ganzes − ½ = ?", a: "½", wrong: ["¼", "¾"], f: ["1/2"], e: "Ein Ganzes minus eine Hälfte ist eine Hälfte." },
    { q: "¾ − ¼ = ?", a: "½", wrong: ["¼", "1 Ganzes"], f: ["3/4", "1/4", "1/2"], e: "Drei Viertel minus ein Viertel sind zwei Viertel = ½." },
    { q: "Wie viele Viertel ergeben ein Ganzes?", a: "4", typed: 1, f: ["1/4"], e: "4 Viertel sind ein Ganzes." },
    { q: "Wie viele Hälften ergeben ein Ganzes?", a: "2", typed: 1, f: ["1/2"], e: "2 Hälften sind ein Ganzes." },
    { q: "½ ist so viel wie … Viertel.", a: "2", typed: 1, f: ["1/2", "1/4"], e: "½ = 2 Viertel." },
    { q: "Wie heißt die Zahl unter dem Bruchstrich?", a: "Nenner", wrong: ["Zähler", "Bruchteil"], f: [], e: "Der Nenner sagt, in wie viele gleiche Teile das Ganze geteilt ist." },
    { q: "Wie heißt die Zahl über dem Bruchstrich?", a: "Zähler", wrong: ["Nenner", "Ganzes"], f: [], e: "Der Zähler sagt, wie viele Teile genommen werden." },
    { q: "Was ist mehr: ½ oder ¼?", a: "½", wrong: ["¼", "gleich viel"], f: ["1/2", "1/4"], e: "Je größer der Nenner, desto kleiner die Teile." },
    { q: "Wie viele Zehntel ergeben ein Ganzes?", a: "10", typed: 1, f: ["z10"], e: "10 Zehntel sind ein Ganzes." },
    { q: "½ ist so viel wie … Zehntel.", a: "5", typed: 1, f: ["1/2", "z10"], e: "½ = 5/10." },
    { q: "4/4 sind wie viele Ganze?", a: "1", typed: 1, f: ["4/4"], e: "4/4 sind ein Ganzes." },
    { q: "4/4 − ¼ = ?", a: "¾", wrong: ["½", "¼"], f: ["4/4", "1/4", "3/4"], e: "Von vier Vierteln fehlt eins: ¾." },
    { q: "¾ sind … Viertel.", a: "3", typed: 1, f: ["3/4", "1/4"], e: "¾ = 3 Viertel." } ],
  /* Längen schätzen: u = beteiligte Einheiten */
  est: [
    { q: "Wie lang ist ein Bleistift ungefähr?", a: "15 cm", wrong: ["15 mm", "15 m"], u: ["cm", "mm", "m"] },
    { q: "Wie hoch ist eine Zimmertür ungefähr?", a: "2 m", wrong: ["2 cm", "2 km"], u: ["m", "cm", "km"] },
    { q: "Wie lang ist ein Schulweg oft?", a: "1 km", wrong: ["1 m", "1 cm"], u: ["km", "m", "cm"] },
    { q: "Wie dick ist eine Münze ungefähr?", a: "2 mm", wrong: ["2 cm", "2 m"], u: ["mm", "cm", "m"] },
    { q: "Wie lang ist ein Fußballfeld ungefähr?", a: "100 m", wrong: ["100 cm", "100 km"], u: ["m", "cm", "km"] },
    { q: "Wie breit ist ein Fingernagel ungefähr?", a: "1 cm", wrong: ["1 m", "1 mm"], u: ["cm", "m", "mm"] },
    { q: "Wie groß ist ein Kind in der 5. Klasse?", a: "150 cm", wrong: ["150 mm", "150 m"], u: ["cm", "mm", "m"] },
    { q: "Wie lang ist ein Marathonlauf?", a: "42 km", wrong: ["42 m", "42 cm"], u: ["km", "m", "cm"] }
  ]
};

/* Auszeichnungen (Fortschritts-Diagramm): [Punkte, Titel, Symbol] */
FD.cfg.awards = [[100, "Zahlen-Lehrling", "🌱"], [200, "Rechen-Entdecker", "🧭"], [500, "Mathe-Mäuschen", "🐭"], [1000, "Bruch-Profi", "🍰"], [1500, "Rechenmeister", "👑"]];
