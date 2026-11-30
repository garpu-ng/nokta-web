# Startseite `/`, Layout in Worten

Stand 30.11.2026. Gilt zusammen mit `docs/style.md`. Erst nach Kaans Freigabe wird gebaut.

Leser: Empfänger einer Akquise-Mail, Architekturbüro, Bauträger oder Amt in NRW. Er entscheidet in unter einer Minute. Die Seite beantwortet drei Fragen in dieser Reihenfolge: Was macht nokta? Wie sieht das aus? Wie frage ich an?

## Kopf (alle Seiten)

Eine Zeile, 64 px hoch, Hintergrund Papier, unten eine Haarlinie.
- Links das Wortzeichen „nokta“ mit rotem Punkt, verlinkt auf `/`.
- Ab der Rasterlinie von Spalte 7 vier Einträge in normaler Schreibung ohne Punkt: Arbeiten, Leistungen, Studio, Kontakt. „Leistungen“ führt auf `/3d-visualisierung`. Der aktuelle Eintrag ist rot.
- Ganz rechts die Sprache als ein Kürzel „DE“. Ein Klick lässt EN, TR und JA in derselben Zeile folgen, ohne schwebende Liste.
- Der Bewegungs-Schalter steht im Fuß, solange andere Seiten noch Animation haben, und entfällt danach.
- Mobil (390): Wortzeichen links, rechts „Menü“. Das Menü öffnet sich als Fläche über die ganze Breite mit den vier Einträgen untereinander (Tap-Ziel 48 px) und der Sprachwahl darunter.

## 1. Erster Bildschirm

Desktop 1440: zwei Felder im 12er-Raster.
- **Spalten 1 bis 5, auf zwei Linien mit dem Bild:** Die Überschrift beginnt an der Oberkante des Bildes, der Knopf endet an seiner Unterkante.
  - Ein Satz als Überschrift, 44 px, Gewicht 500: „3D-Visualisierungen für Architekturbüros, Bauträger und öffentliche Auftraggeber in NRW.“
  - Darunter in 20 px: „Außerdem Editorial, Satz und CAD-Druck. Studio von Kaan, Mert und Mohammed.“
  - Darunter ein einziger Knopf „Projekt anfragen“, schwarz mit heller Schrift, 48 px hoch, eckig. Er führt auf `/kontakt`.
- **Spalten 6 bis 12:** ein echtes Rendering im eigenen Format, ohne Rahmen. Vorschlag: Teahouse (`/projects/teahouse/plate.jpg`, heute schon das Leitbild der Startseite). Unter dem Bild klein: „Teahouse · Rendering · 2024 · Eigenprojekt“.
- Das Bild wird mit `preload` geladen. Es ist das LCP-Element und hat feste Maße, damit nichts springt.

Mobil 390: Satz, Unterzeile und Knopf zuerst, das Bild direkt darunter über die volle Breite. Knopf über die volle Breite.

Weg fällt: Halbton-Animation, „Arbeiten ansehen“, die drei Zielgruppen-Links im Hero, die Kennzeile „Designstudio aus NRW“.

## 2. Arbeiten

Kein Registerband. Jeder Abschnitt beginnt mit einer Registerzeile: Haarlinie, links der Name in 13 px, rechts eine Tatsache, wo es eine gibt (beim Index die Anzahl der Arbeiten aus `lib/works.ts`).
- Drei Arbeiten untereinander, jede so groß, wie ihr Format im Raster erlaubt: Beat Building, Abschlussbericht KI-Kommission, Sanktgores Residence. Breite nach Format: Querformat 9 Spalten, quadratisch 6, Hochformat 5. Die Unterschrift beginnt zwei Spalten nach dem Bild und steht an seinem Fuß.
- Unterschrift je Arbeit: Titel in 20 px, darunter die Zeile Art · Jahr · Auftraggeber oder Eigenprojekt, darunter der vorhandene Beschreibungssatz, falls es einen gibt.
- Danach eine **Index-Liste aller Arbeiten** aus `lib/works.ts`: eine Zeile pro Arbeit mit Nummer, Titel, Art, Jahr, Auftraggeber oder Eigenprojekt. Haarlinie zwischen den Zeilen, Zeilenhöhe 48 px. Die ganze Zeile ist der Link zur Detailseite. Keine Vorschaubilder beim Überfahren.
- Mobil: Bilder volle Breite, Unterschrift darunter. Die Liste zeigt Nummer und Titel in der ersten Zeile, die Fakten in der zweiten.

## 3. Leistungen

Drei Zeilen, getrennt durch Haarlinien, ohne Farbflächen und ohne Zeichen.
- Je Zeile: Buchstabe a, b, c in Spalte 1 (auf der Achse der Index-Nummern), Titel ab Spalte 2, ein Satz ab Spalte 7. Die ganze Zeile ist der Link, kein Pfeil.
- 3D-Visualisierung führt auf `/3d-visualisierung`, Editorial und Satz auf `/fuer-institutionen`, CAD und Druck auf `/kontakt?kind=cad`. Gleiche Ziele wie heute.
- Unter den drei Zeilen eine Textzeile mit den Zielseiten: „Seiten für Bauträger, Architekturbüros und Institutionen.“ Jede Gruppe als Link. Das ist ihr neuer Platz statt im Hero.

## 4. Anfrage

Kein rotes Band. Haarlinie, dann in Spalten 1 bis 7:
- Ein Satz in 28 px, der vorhandene Text „Haben Sie einen Punkt, an dem wir anfangen?“ bleibt.
- Der vorhandene Satz darunter, dann derselbe schwarze Knopf „Projekt anfragen“ und daneben als Text hallo@nokta-studio.de.

## Fuß

Haarlinie. Links Wortzeichen, ein Satz über das Studio und die E-Mail. Ab Spalte 7 alle Seiten als fortlaufende Zeile, einschließlich der drei Zielseiten und des Shops. Darunter eine Zeile mit Copyright, Impressum, Datenschutz und dem Bewegungs-Schalter. Keine Spaltenüberschriften. Mobil alles untereinander.

## Neue oder geänderte Texte

Neu auf Deutsch, danach EN, TR, JA mit gleichen Schlüsseln:
- `home.hero.title`: „3D-Visualisierungen für Architekturbüros, Bauträger und öffentliche Auftraggeber in NRW.“
- `home.hero.sub`: „Außerdem Editorial, Satz und CAD-Druck. Studio von Kaan, Mert und Mohammed.“
- `home.forPages`: „Seiten für Bauträger, Architekturbüros und Institutionen.“
- Nav-Texte ohne Punkt und groß geschrieben.

Nicht mehr verwendete Schlüssel (`home.hero.eyebrow`, `home.hero.ctaWork`, `home.plate.oneline` und andere) werden erst entfernt, wenn alle Seiten umgebaut sind.
