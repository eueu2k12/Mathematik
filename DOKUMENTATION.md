# Mathe Trainer – Kurzdokumentation

Web-App (Klasse 5), läuft offline nach dem ersten Öffnen. Nur Lernstand im Gerät (localStorage, Schlüssel `lernapp-mathe`).

**Reiter:** Start · Einmaleins · Brüche · Längen · Test · Fortschritt · Fehler · Einstellungen

- **Quiz:** Beenden-Link, „Nochmal üben“, Hinweis-Kuchen bei falsch gefärbtem Kuchen, „Lernstand löschen“ in den Einstellungen.
- **Einmaleins:** Option „Kleines 1×1 (1–10)“ und „Großes 1×1 (11–20)“; Malnehmen, Teilen, Lücke, mit Zehnern, Division mit Rest.
- **Brüche:** nur ½, ¼, ¾, 4/4 und x/10 (Zehntel) wählbar; Kuchen lesen, Kuchen färben (antippen), Teil von einer Zahl, Rechnen mit Zehnteln, Zähler/Nenner.
- **Längen:** km, m, cm, mm wählbar; Umrechnen (auch 2,5 m), Gemischt (2 m 30 cm), Vergleichen, Rechnen, Schätzen.
- Alle Aufgaben werden zufällig in `app.js` erzeugt (`genMal`, `genBr`), alles im Kopf lösbar. Feste Rechenaufgaben mit Brüchen: `sums` in `content.js`.
- Neue Aufgabenart: Funktion schreiben, die ein Objekt `{q, a, opts[], ty, acc[], e, k[], vis, pie}` liefert, dann in `genBr`/`genMal` einbinden.

**Fortschritt:** Punkte-Diagramm je Monat, Vormonat, bester Monat und Auszeichnungen (Modul `fortschritt-diagramm.js/.css`, Titel in `content.js`). **Update:** geänderte Dateien hochladen, `V` in `sw.js` hochzählen, `version` in `content.js` anpassen.
**GitHub Pages:** Repository (public) → alle Dateien ins Hauptverzeichnis hochladen → Settings → Pages → `main` / root.
**iPad/iPhone:** in Safari öffnen → Teilen → „Zum Home-Bildschirm“ → „Als Web-App öffnen“.
