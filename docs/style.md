# nokta Stil

Stand 30.11.2026. Grundlage für das Redesign auf `nokta/redesign`. Jede Seite und jeder Baustein wird gegen diese Datei geprüft. Was hier nicht steht, wird nicht eingeführt.

## Vorbilder

**1. OFFICE Kersten Geers David Van Severen, officekgdvs.com** (gesehen am 30.11.2026)
- Raum: Das Bild füllt die halbe Breite bis an den Rand, daneben steht ein Plan auf viel Weiß. Es gibt keinen Rahmen und keine Kachel.
- Schrift: eine Familie (Folio) in zwei Größen, 14 und 27 px. Hervorgehoben wird nur durch Gewicht und Versalien.
- Kontrast: schwarz auf weiß. Die einzige Farbe kommt aus den Fotos.
- Ordnung: Projekte heißen nach ihrer Nummer („OFFICE 349“), der Titel folgt danach. Bildzähler „1/6“ in der Ecke.
- Für nokta: Bild und Zeichnung als gleichwertiges Paar, Nummer vor Titel, Zähler statt Pfeilknöpfen.

**2. Herzog & de Meuron, herzogdemeuron.com/projects** (gesehen am 30.11.2026)
- Raum: Hunderte Projekte, alle Vorschaubilder klein und gleich groß. Kein Bild drängt sich vor.
- Schrift: zwei Familien und fett gesetzte Navigation. Das übernehmen wir nicht.
- Kontrast: schwarz auf weiß, abgeschaltete Optionen in Grau statt in Farbe.
- Ordnung: dreistellige Werknummer, Name und Ort. Ansicht umschaltbar zwischen Raster, Liste und Karte.
- Für nokta: Die Liste ist eine vollwertige Ansicht und nicht der Notbehelf zum Raster. Fakten stehen als Paare aus Bezeichnung und Wert.

**3. Josef Müller-Brockmann, „Rastersysteme für die visuelle Gestaltung“ (1981)**
- Raum: Das Raster folgt aus Schriftgrad und Zeilenabstand. Bildfelder stehen auf denselben Linien wie der Text.
- Schrift: eine Schrift, wenige Grade. Ordnung entsteht durch Position, nicht durch Auszeichnung.
- Kontrast: Weißraum ist Teil des Rasters und kein Rest.
- Ordnung: Spalten und Felder sind vor dem Inhalt festgelegt. Jedes Element nimmt ganze Felder ein.
- Für nokta: 12 Spalten, Grundlinie 8 px, alle Abstände aus dieser Einheit.

## Festlegungen

| | |
|---|---|
| Schrift | **Schibsted Grotesk**, variabel, über `next/font`, Subsets latin und latin-ext (TR). JA fällt auf die Systemschrift zurück, wie heute. Gewichte nur 400 und 500. |
| Grade | 13 · 16 · 20 · 28 · 44 · 64 px. Zeilenabstand immer ein Vielfaches von 8 px. |
| Grund | `--paper` **#f3f1ec**, hell. Die Arbeiten sind Tageslicht-Architektur und Pläne; beides liest sich auf hellem Grund. |
| Text | `--ink` #1a1a18 (15,4:1), `--ink-muted` #6b6a65 (4,8:1) für Bildunterschriften. |
| Akzent | `--accent` #b83636, 5,1:1 auf dem neuen Grund. Damit ist Rot auch für Text AA-tauglich, die Ersatztöne `--accent-on-ink` und `--accent-on-paper` entfallen. Höchstens ein roter Gegenstand pro Bildschirm: der Punkt im Wortzeichen, der aktive Menüpunkt oder die Anfrage. |
| Linien | `--hair` #cfccc4, 1 px. Ersetzt jeden Schatten. Ränder von Bedienelementen `--control` #8a8881 (3,1:1). |
| Raster | 12 Spalten, Satzspiegel max. 1440 px, Rand 40 / 24 / 16 px (Desktop / Tablet / Mobil). |
| Abstände | 8 · 16 · 24 · 40 · 64 · 104 px. |
| Radius | 0. Nur der Fokusring darf 2 px haben. |
| Bilder | Immer im eigenen Format, nie beschnitten. Unterschrift darunter: Titel, dann Art · Jahr · Auftraggeber oder Eigenprojekt. |
| Bewegung | Nur Übergänge, die einen Zustand zeigen (Menü auf, Bild wechselt), 200 ms. Inhalte sind ohne JS sichtbar. Bei `prefers-reduced-motion` keine Bewegung. |

Offen für Kaan: der helle Grund dreht die Kolonnade-Entscheidung (Seite in Tinte) zurück. Alternative ist Tinte als Grund mit denselben Regeln; dann bleiben die beiden Ersatztöne für rote Schrift nötig.

## Verbotsliste

- **Schrift:** mehr als eine Familie. Kein Syne, kein DM Sans, kein Mono, keine Kursiv-Schnitte, kein Gewicht über 500.
- **Farbe:** eine zweite Akzentfarbe. Keine Kobalt- oder Grünflächen, keine roten Flächen über Knopfgröße.
- **Layout:**
  - keine Kartenraster (gleich große Kästen mit Bild, Titel, Text)
  - kein Hero mit zwei Buttons
  - keine farbigen Kacheln als Navigation
  - keine Registerbänder oder Moiré-Trenner zwischen Abschnitten
- **Oberfläche:**
  - keine Schatten
  - keine abgerundeten Ecken über 2 px
  - kein Glassmorphism, kein Weichzeichner
  - keine Verläufe als Dekoration
- **Dekoration:**
  - keine Deko-Animation ohne Bezug zur Arbeit (Halbton-Feld, Linienzeichnung, Scheibenfeld)
  - kein Einblenden beim Scrollen
  - keine Icons außer Pfeil, Schließen und Menü
- **Text:** Versalien nur für Kennzeichnungen unter 14 px, nie für Knöpfe.
