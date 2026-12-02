# Mathe Trainer – Kurzdokumentation

Web-App (Klasse 5), läuft offline nach dem ersten Öffnen. Nur Lernstand im Gerät (localStorage, Schlüssel `lernapp-mathe`).

**Reiter:** Start · Einmaleins · Brüche · Längen · Test · Fortschritt · Fehler · Einstellungen

- **Einmaleins (Niveau Klasse 5):** Reihen 1–20 wählbar; Malnehmen, Teilen, Lücke, mit Zehnern (z. B. 30 · 7, 420 : 6), Division mit Rest.
- **Brüche:** ½ ¼ ¾ ⅓ ⅔ ⅕ ⅗ ⅛ ⅜ ⅒ wählbar; Kuchen lesen, Kuchen färben (antippen), Teil von einer Zahl (auch € kg m), Rechnen mit gleichen Nennern, Zähler/Nenner.
- **Längen:** km, m, cm, mm wählbar; Umrechnen (auch 2,5 m), Gemischt (2 m 30 cm), Vergleichen, Rechnen, Schätzen.
- Alle Aufgaben werden zufällig in `app.js` erzeugt (`genMal`, `genBr`), alles im Kopf lösbar. Feste Rechenaufgaben mit Brüchen: `sums` in `content.js`.
- Neue Aufgabenart: Funktion schreiben, die ein Objekt `{q, a, opts[], ty, acc[], e, k[], vis, pie}` liefert, dann in `genBr`/`genMal` einbinden.

**Update:** geänderte Dateien hochladen, `V` in `sw.js` hochzählen (`mathe-v1` → `mathe-v2`), `version` in `content.js` anpassen.
**GitHub Pages:** Repository (public) → alle Dateien ins Hauptverzeichnis hochladen → Settings → Pages → `main` / root.
**iPad/iPhone:** in Safari öffnen → Teilen → „Zum Home-Bildschirm“ → „Als Web-App öffnen“.
