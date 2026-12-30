# Trainings-App

Web-App für iPhone (Home-Bildschirm) und Mac: Training, Ernährung, Messwerte. Reines HTML, CSS und JavaScript, kein Build, keine Abhängigkeiten. Alles auf Deutsch, auch Kommentare und Commits.

## Nicht öffnen

Erzeugte oder fremde Dateien, zusammen rund 8 MB. Nie ganz lesen, ausgeben oder durchsuchen:

- `bilder0.js` bis `bilder10.js`: Übungszeichnungen als SVG-Pfade
- `koerper.js`, `three.min.js`, `figur.js`: alte 3D-Figur, nur noch Rückfall für Übungen ohne Eintrag in `bewegung.js`
- `klein.webp`: Vorschaubilder

Suchen so: `git grep -n "Wort" -- app.js daten.js bewegung.js puppe.js uebungen.js style.css`. Viele Zeilen sind sehr lang, deshalb Treffer mit `| cut -c1-200` kürzen und nur die passenden Zeilen lesen, nicht die ganze Datei.

## Wo steht was

- `app.js`: Oberfläche. Ansichten heißen `v…` (`vHome`, `vPlans`, `vPlan`, `vTrain`, `vEx`, `vSets`, `vPick`, `vFood`, `vRez`, `vData`). Klicks laufen über `data-a="name"` zu `A.name`. Danach Wischen und der Lichtkreis der Startseite.
- `daten.js`: Speichern, Export, Zusammenführen, Abgleich über GitHub, Gewichtsvorschlag (`rat`). `S` = Trainings und Pläne, `J` = Tagebuch mit Ernährung, Messwerten und Zielen.
- `uebungen.js`: Übungskatalog, eine Zeile je Übung, Format steht oben in der Datei.
- `bewegung.js`: Bewegungen des Männchens und Geräte. `puppe.js`: das Männchen selbst.
- `bewegung3d.js`: drehbare Bewegungen mit Gerät im Raum für alle Übungen. Schlüssel wie in `bewegung.js`; ohne WebGL zeigt die App die flache Fassung von dort, die Farbstärke `k` und `zyk` kommen immer von dort. Bausteine für Geräte und Griffe stehen vor den Übungen. `figur3d.js`: das drehbare Männchen und das Zeichnen, Umrisse und Striche aus `puppe.js`.
- `style.css`, `index.html`, `sw.js` (Offline-Speicher)

## Bei jeder Änderung

- In `sw.js` die Nummer in `CACHE` erhöhen, sonst behalten die Geräte die alte Fassung. Bei geänderten Zeichnungen oder 3D-Teilen auch die Nummer in `uebungen-1` (`vorrat()` in `app.js`) erhöhen und den alten Speicher in `sw.js` löschen lassen, sonst liefert er weiter die alten Bilder.
- Für eine neue Version `VERSION` in `daten.js` erhöhen.
- Gespeicherte Daten müssen lesbar bleiben. Neue Felder auch in `clean`, `sauber` und `PRUEF` eintragen, sonst gehen sie beim Abgleich verloren.
- Text von Nutzern immer durch `esc()`.
- In iPhone-Breite (393 px) und Mac-Breite prüfen. Nur testen, was die Änderung berührt.
- `main` ist sofort online (GitHub Pages). Änderungen als Pull Request, zusammenführen erst nach Freigabe.

## Feste Regeln für die App

- Sätze eintragen muss ohne Internet gehen.
- Kein Startknopf und kein Pausentimer im Training.
- Beim Neustart öffnet sich immer die Startseite. Leiste unten: Start, Training, Ernährung, Daten.
- Löschen durch Wischen von rechts nach links.
- Beim Tauschen zuerst Übungen für dieselbe Muskelregion zeigen.
- Übungen haben zwei Ansichten: Zeichnung und Bewegung. Keine Seitenansicht.
- Figuren schwarz-weiß, beanspruchte Muskeln farbig. Geräte mit Steckgewicht sehen aus wie Technogym, Geräte mit Scheiben wie Hammer Strength.
- Reps in Reserve: 0 bis 4 und 5+ (gespeichert als 5).
- Der Hinweis auf die Zeichnungen (Open Exercise Art, CC BY-SA 4.0) muss in der App bleiben.

## Öffentliches Repository

Keine persönlichen Angaben, Ziele, Trainings- oder Körperdaten, Schlüssel oder Zitate in Code, Commits oder Pull Requests. Beispieldaten erfinden.
