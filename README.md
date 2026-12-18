# Schachrätsel

Schachrätsel-App mit 25.000 Taktikaufgaben von 0 bis 4000+ Elo. Sie bietet einen Einstufungstest, zwei Spielmodi, Tipps und Erklärungen und läuft offline als installierbare Web-App.

## Installieren

**Windows (Edge):** Die Seite öffnen, oben rechts in der Adressleiste auf das App-Symbol klicken (oder Menü „…“ → Apps → „Diese Website als App installieren“).

**iPad / iPhone (Safari):** Die Seite öffnen, auf Teilen tippen → „Zum Home-Bildschirm“.

Nach dem ersten Öffnen funktioniert die App auch ohne Internet. Wertung und Fortschritt werden nur auf dem jeweiligen Gerät gespeichert.

## Inhalt

- `index.html`: die komplette App, mit allen Rätseln, Schriften und Figuren
- `sw.js`: Offline-Unterstützung
- `manifest.json`, `icon-*.png`: App-Name und Symbole

Rätsel erzeugt und geprüft mit Stockfish. Zugprüfung mit chess.js (BSD-Lizenz), Figuren „cburnett“ von Colin M. L. Burnett (GPLv2+).
