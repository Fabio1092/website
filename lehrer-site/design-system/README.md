# FR Makler

Designsystem für Fabio Rumpf – Versicherungs- und Finanzmakler, Kassel (Schwerpunkt BU & PKV). **Struktur, Schriftgrößen, Maße, Radien, Abstände und Komponenten** folgen exakt der Webflow-Vorlage *Zeneth*; **Farben und Schriftarten** stammen von fr-makler.de (Petrol-, Gold- und Ink-Skala; Fraunces und Inter).

## Grundhaltung

Ruhig, hochwertig, persönlich. Viel Weißraum, große Serifen-Überschriften in Fraunces Semibold, klare Sans für alles Funktionale, dunkle Petrol-Flächen als Anker. Keine Schatten, keine Verläufe – Tiefe entsteht durch Flächen und abgerundete, eingerückte Sektionen.

## Inhalt & Tonalität

- **Anrede:** „Sie“, warm und direkt. Ich-Perspektive des Maklers („Ich finde den Tarif, der wirklich leistet.“).
- **Überschriften** sind Aussagen, keine Schlagwörter: „Absicherung mit Weitblick“ statt „Unsere Leistungen“.
- **Eyebrows** (`sub-text`) benennen die Sektion in 1–3 Wörtern, immer in Großbuchstaben: WER ICH BIN, LEISTUNGEN, ABLAUF.
- **Buttons** beginnen mit einem Verb: „Termin vereinbaren“, „Jetzt beraten lassen“.
- Zahlen nur, wenn belegbar; Fachbegriffe (BU, PKV) beim ersten Auftreten ausschreiben.

## Farbe

Farbrollen übernehmen die Logik der Vorlage (bg-primary … bg-nonary, text-primary … text-nonary), sind aber auf die Palette von fr-makler.de gemappt:

| Rolle | Token | Wert | Einsatz |
|---|---|---|---|
| Dunkle Fläche | `bg-secondary` → `brand-800` | #014345 | Primärbutton, Statistik, CTA, Footer |
| Dunkel, Hover | `bg-tertiary` → `brand-700` | #016467 | Hover dunkler Flächen |
| Seitengrund | `bg-quaternary` → `white` | #ffffff | Standard |
| Weiche Sektion | `bg-quinary` → `brand-50` | #e6fbfb | wechselnde Sektionen, Flächenkarten |
| Paneel | `bg-senary` → `gold-50` | #fbf6e7 | Dropdowns, Hover heller Buttons |
| Highlight | `bg-nonary` → `gold-500` | #c9a227 | Balken, Akzente |
| Überschriften | `text-primary` → `ink-950` | #0a0a0a | auf Hell |
| Fließtext | `text-secondary` → `muted-foreground` | #6b6b6b | auf Weiß 5.3:1, auf brand-50 5.0:1 |
| Text auf Dunkel | `text-tertiary` / `text-quaternary` | weiß / weiß 70 % | 11:1 / 6.3:1 auf brand-800 |
| Akzent auf Dunkel | `text-septenary` → `gold-300` | #e1c36a | Eyebrows auf Petrol (6.5:1) |
| Links | `text-link` → `brand-600` | #017b7f | 5.1:1 auf Weiß |

Regeln:
- `brand-500` (#01a6aa) ist die Signalfarbe der Marke, erreicht auf Weiß aber nur 3:1 – nur für Flächen, Icons ≥ 24px und den Fokusring (`focus-ring`), nie für Fließtext.
- Gold ist Akzent, nicht Fläche: höchstens ein Gold-Element pro Ansicht. Text auf `gold-500` immer `ink-950`.
- Haarlinien: `border-primary` (schwarz 20 %) auf Hell, `border-secondary` (weiß 20 %) auf Dunkel.

## Typografie

Zwei Familien, wie auf fr-makler.de:

- **Display – `Fraunces`** (variable Schrift, auf der Website als „Fraunces Variable“ eingebunden). Alle Überschriften h1–h6, Riesentexte und Kennzahlen, **immer 600 (Semibold)**.
- **Sans – `Inter`** (variabel, „Inter Variable“). Fließtext 400, Navigation 400–500, Buttons und Eyebrows 600.

Beide Schriften sind frei (SIL Open Font License) und über Google Fonts oder Fontsource verfügbar. Größen, Zeilenhöhen und Laufweiten bleiben die der Zeneth-Vorlage.

| Stil | Größe / Zeilenhöhe | Laufweite | Gewicht |
|---|---|---|---|
| `display-1` | clamp(80px, 10.417vw, 200px) / 1 | −4px | 600 |
| `display-2` | clamp(80px, 10.417vw, 160px) / 1 | −4px | 600 |
| `number` | clamp(30px, 15vw, 100px) / 1 | −2px | 600 |
| `h1` | 70px / 1.1 | −1px | 600 |
| `h2` | 46px / 1.15 | −0.6px | 600 |
| `h3` | 30px / 1.15 | −0.4px | 600 |
| `h4` | 23px / 1.25 | +0.6px | 600 |
| `h5` | 20px / 1.3 | +0.8px | 600 |
| `h6` | 18px / 1.25 | +0.8px | 600 |
| `body` | 17px / 1.5 | +0.4px | 400 (Absatzabstand 24px) |
| `button-text` | 15px / 1 | +0.4px | 600 |
| `sub-text` | 14px / 1.5, GROSSBUCHSTABEN | +2px | 600 |
| `menu-text` | 16px / 1 | 0 | 400 |

Große Überschriften (h1–h3) laufen enger, kleine (h4–h6) weiter – diese Umkehr ist Teil des Charakters.

## Layout & Abstände

- **Raster:** 12 Spalten, max. 90rem; Container `container-sm` 80rem, `container-md` 95rem, `container-lg` 113.75rem; seitlicher Gutter 2.5rem (`container-gutter`).
- **Abstandsskala:** `spacing-1` … `spacing-60` (0.0625rem bis 33rem), feine 0.25rem-Schritte bis 12rem.
- **Gaps:** `gap-xs` 1rem · `gap-sm` 1.75rem · `gap-md` 2.5rem · `gap-lg` 3.5rem · `gap-xl` 5rem · `gap-xxl` 8.75rem.
- **Sektionen:** 140px Padding oben und unten (`spacing-36`), Hintergründe wechseln zwischen Weiß und `bg-quinary`.
- **Eingerückte dunkle Sektionen:** CTA und Footer sitzen 12px vom Viewport-Rand (`section-inset`) mit 16px Radius – das wiedererkennbare „Karten-im-Fenster“-Motiv.
- **Hero:** Vollflächiges Porträtfoto mit transparenter Navigation, h1 unten links in Weiß, Kurztext rechts unten.

## Radien

`radius-xxs` 4px (Buttons) · `radius-xs` 8px (Tags, Fotos in Testimonials) · `radius-sm` 12px (Karten, Marquee-Bilder) · `radius-md` 16px (große Karten, CTA, Footer, Menü) · `radius-lg` 20px (Statistik) · `radius-xl` 100% (Kreise) · `radius-xxl` 100px / `radius-xxxl` 200px (große Bildbögen).

## Bildsprache

Porträts in natürlichem, weichem Licht, nahe und ruhig – echte Menschen, kein Stock-Lächeln. Bilder immer mit Radius (12–16px) bzw. großen Bögen (100/200px). Über Fotos nur weiße Typografie mit ausreichend dunklem Bildbereich.

## Ikonografie

Lineare Icons, 1.5px Strich, 16px in Buttons, `currentColor`. Pfeil nach rechts als durchgehendes Motiv in Buttons und Rundbuttons. Plus/Minus aus zwei 1px-Linien für Akkordeons. Keine gefüllten oder farbigen Icon-Sets, keine Emojis.

## Bewegung

Übergänge 300–400ms mit `ease-standard`. Buttons: Text-Roll nach oben beim Hover. Sektionen dürfen beim Scrollen sanft einblenden; nichts blinkt oder springt.

## Komponenten

Button (dunkel, hell, rund) · Navbar · SectionHeading · FeatureCard (Linie / Fläche) · Tag · StatCard · Faq · CtaSection · Footer. Alle Stile liegen in `components/bundle.css` mit dem Präfix `fr-` und lesen ausschließlich Tokens.

## Offen

- **Logo:** Die Datei `Logo.png` von fr-makler.de konnte nicht automatisch übernommen werden. Bitte in der Ansicht *Assets* in eine Gruppe „Logos“ ziehen (am besten als SVG); bis dahin dient „FR Makler“ in der Display-Schrift als Wortmarke.
