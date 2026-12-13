# FR Makler Designsystem – Nutzung in Claude Code

## Inhalt
- `README.md` – Brand Book: Farbrollen, Typografie, Layout, Bildsprache, Regeln. **Zuerst lesen.**
- `tokens.json` – alle Tokens als Daten (Farben, Schriften, Abstände, Radien, Layout).
- `tokens.css` – dieselben Tokens als CSS-Variablen (`--brand-800`, `--spacing-36` …) plus Textstil-Klassen (`.text-h1`, `.text-body` …).
- `components.css` – Komponentenstile mit Präfix `fr-` (Buttons, Navigation, Karten, FAQ, CTA, Footer …); lädt Fraunces und Inter von Google Fonts.
- `components/*.md` – Leitfaden je Komponente.
- `beispiele.html` – alle Komponenten auf einer Seite (im Browser öffnen).

## Einbinden
1. Ordner ins Projekt legen, z. B. `design-system/`.
2. `tokens.css` und danach `components.css` laden.
3. In der `CLAUDE.md` deines Projekts ergänzen:

```
## Design
Verwende ausschließlich das Designsystem in design-system/.
Lies zuerst design-system/README.md und halte dich an Farbrollen, Typografie und Abstände.
Nutze die CSS-Variablen aus tokens.css und die fr-Klassen aus components.css – keine eigenen Farb- oder Schriftwerte.
Beispiele für alle Komponenten: design-system/beispiele.html.
```

## Hinweise
- Farben immer über die Rollen (`--bg-secondary`, `--text-primary` …) statt über Rohwerte.
- `--brand-500` nie für Fließtext auf Weiß (zu wenig Kontrast).
- Logo fehlt noch – bitte als SVG ergänzen.
