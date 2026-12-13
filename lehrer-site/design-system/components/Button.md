# Button
Rechteckiger Button mit 4px Radius, Text-Roll beim Hover und Pfeil-Icon.

- **Varianten:** `fr-btn--dark` (bg-secondary, Text weiß) auf hellen Flächen; `fr-btn--light` (weiß, Text ink-950) auf dunklen Flächen und über Fotos.
- **Maße:** Padding 16px × 24px (`spacing-5` / `spacing-7`), Abstand Text–Icon 16px, Schrift `button-text` (15px, 600, +0.4px).
- **Hover:** Der Text rollt nach oben und wird durch eine Kopie ersetzt (zwei `<span>` in `.fr-btn-roll`), Hintergrund wechselt zu bg-tertiary bzw. bg-senary, Pfeil rückt 2px nach rechts.
- **Rundbutton** (`fr-round`): 68px Kreis, 1px Rahmen border-tertiary, nur Icon – für Karussell-Navigation und „mehr“-Links. Immer `aria-label`.
- Ein Primärbutton pro Ansicht. Beschriftung als Verb: „Termin vereinbaren“, nicht „Hier klicken“.
- Fokus: 2px Ring in `focus-ring`, 3px Abstand.
