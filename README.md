# VfB Blau-Weiß Voigtstedt – Website (Entwurf)

## Lokal ansehen
Starte im Ordner einen kleinen Webserver, z. B. `python -m http.server 8000`, und öffne http://localhost:8000. Nicht direkt per Doppelklick: Der Browser blockiert ggf. JSON-Ladevorgänge.

## Veröffentlichen
1. Erstelle ein GitHub-Repository und lade **alle Dateien einschließlich `.pages.yml`** in das Stammverzeichnis hoch.
2. In Cloudflare: Workers & Pages → Pages → bestehendes Git-Repository verbinden. Framework: None; Build command leer; Output directory `/` (ggf. `.` je nach Oberfläche). Production branch `main`.
3. Unter https://app.pagescms.org mit GitHub anmelden, Repository wählen. Die Konfiguration `.pages.yml` bietet Neuigkeiten, Sponsoren und Kontakt an.
4. Jede Änderung wird im Repository gespeichert und Cloudflare veröffentlicht sie automatisch.
5. Eigene Domain bei Cloudflare unter Custom domains hinzufügen und DNS beim Domainanbieter gemäß Cloudflare einrichten.

## Wichtig vor Veröffentlichung
- Das Impressum und die Datenschutzerklärung sind **Platzhalter** und müssen rechtlich geprüft/ergänzt werden.
- Echte Kontaktdaten, Vereinslogo, Sponsorenlogos und Mannschaftsdaten ergänzen.
- Google Fonts werden derzeit extern geladen. Für einen datenschutzärmeren Betrieb vor Livegang Fonts lokal hosten oder die @import-Zeile in style.css entfernen (Fallback-Schriften sind vorhanden).
- Keine Spielpläne, Mannschaftsdaten oder Fotos ohne Berechtigung veröffentlichen.
- Dies ist eine erste Version, kein bereits live geschalteter Webauftritt.
