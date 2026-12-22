# Vorgabe für neue Animationen („Vorgänge im Körper“)
Stand 22.12.2026 · geschrieben vom App-Chat für den Animations-Chat. Aufbau wie `bandscheibe.html` (Seitengerüst ENG), das bleibt die Vorlage.

## Was ins ZIP gehört (je Animation)
- `app/<id>.html`, `app/<id>.en.html`, `app/<id>-daten.js` – `<id>` nur Kleinbuchstaben
- `app/vg-<id>.webp`, 480 × 300, ohne Schrift, Motiv mittig
- `quiz.json` und `passt-dazu.txt` (siehe unten), `EINBAU.txt` mit Änderungen seit der letzten Lieferung
- Bitte nur geänderte oder neue Animationen liefern, nicht jedes Mal alle

## Technik
- Nur `assets/three.min.js`, `assets/fonts.css` und eigene Dateien. Kein `fetch`, keine fremden Server: Alles muss **offline** laufen und wird komplett auf das Gerät geladen.
- Größe: Daten möglichst unter 1,5 MB, höchstens 3 MB. Jede Animation verlängert den Offline-Download.
- `<script src="vorgaenge.js"></script>` am Ende. Diese Datei selbst pflegt nur der App-Chat.
- Feste IDs behalten: `#back` `#lang` `#home` `#ib` `#info` `#chips` `#zoomb` `#side` (Kästen `.box` mit `data-l`) `#card` `#cap` `#pats` `#pat` `#play` `#spd` `#wave` `#strip`.
- „Passt dazu“ hängt der App-Chat selbst als letzten Kasten in `#side`. Bitte dort höchstens drei eigene Kästen je Ebene.

## Direktlinks
Links öffnen eine bestimmte Ansicht: `bandscheibe.html#a=4&m=lat` (a = Ebene ab 0, m = Kennung im Auswahlmenü).
- `window.__e` mit `level(n)`, `mode(id)`, `modes(n)`, `play(an)`, `shot(t)`, `z(zoom)`, `CT` wie bisher
- Auswahlknöpfe tragen `data-p="<Kennung>"`, Kennungen kurz und nur `a–z 0–9 _`
- Reihenfolge der Ebenen und Kennungen nach der ersten Lieferung nicht mehr ändern, sonst führen Links ins Leere

## quiz.json: 3 bis 5 Fragen je Animation
```json
[{ "f": ["Frage?", "Question?"],
   "a": [["richtige Antwort", "right answer"], ["falsch 1", "wrong 1"], ["falsch 2", "wrong 2"], ["falsch 3", "wrong 3"]],
   "e": ["Erklärung in ein bis zwei Sätzen.", "Explanation."],
   "z": "a=1&m=beugen" }]
```
Die erste Antwort ist immer die richtige, gemischt wird in der App. `z` ist die Ansicht, in der man die Antwort sieht. Nur fragen, was die Animation wirklich zeigt. Alle Antworten etwa gleich lang.

## passt-dazu.txt
Vorschläge für Übungen, Tests, Gelenke und Segmente mit der jeweils passenden Ansicht (Direktlink). Kennungen stehen unten.

## Inhalt
- Zu jeder Zahl eine Quelle; gemessen, gerechnet und geschätzt klar trennen (Abschnitt „Was gemessen ist und was nicht“).
- Links nur auf PubMed, PMC, DOI oder Fachbücher, keine Testserver oder Suchportale.
- Namensnennung BodyParts3D und Lizenz wie bisher in `#info`, dazu der Hinweis „ersetzt keine Untersuchung“. Notfälle klar benennen, wo es passt.
- Fuß: Inversion = Plantarflexion + Supination, Eversion = Dorsalextension + Pronation.

## Themen und Verknüpfungen
Übungen `motionlab#ex=…`, Tests `<gelenk>#b-…`, Segmente `dermatome#seg=…`. Empfohlene Reihenfolge: 1, 2, 7, dann der Rest.

| Nr. | Animation (Vorschlag für `<id>`) | Thema in der App | passt zu | worauf achten |
|---|---|---|---|---|
| 1 | Knorpel und Arthrose (`knorpel`) | Gelenke und Kräfte | squat, slr, gait · Knie, Hüfte | Grade nach Kellgren-Lawrence, Bild und Beschwerden passen oft nicht zusammen |
| 2 | Gelenkkräfte (`gelenkkraft`) | Gelenke und Kräfte | squat, spanish, wallsit, stairdown, single, pdrop, gait · knie#b-dec, knie#b-zoh, huefte#b-tren | Werte mit dem App-Chat abgleichen, damit sie zum MotionLab passen |
| 3 | Rollen und Gleiten (`gleiten`) | Gelenke und Kräfte | alle Gelenkseiten | Konvex-Konkav-Regel als Modell kennzeichnen, an der Schulter zeigen Messungen Abweichungen |
| 4 | Knochen (`knochen`) | Verletzung und Heilung | calf, dropjump · Sprunggelenk, Hand | Heilungszeiten als Spanne |
| 5 | Muskelfaserriss und Tendinopathie (`muskelriss`) | Verletzung und Heilung | nordic, hamstretch, calf, spanish · schulter#b-t-jobe | nicht mit `heilung` (Achillessehnenriss) doppeln |
| 6 | Nerv (`nerv`) | Verletzung und Heilung | huefte#b-slr, huefte#b-slump, schulter#b-t-ulnt1, sprunggelenk#b-ttt · Haut & Nerven | 1 mm pro Tag als Faustwert, von Strecke und Alter abhängig |
| 7 | Kreuzband und Meniskus (`kreuzband`) | Verletzung und Heilung | dropjump, single, squat · knie#b-lach, #b-vsl, #b-hsl, #b-mcm, #b-the, #b-apc | Umbau der Ersatzplastik dauert Monate, Zeiten als Spanne |
| 8 | Energiebereitstellung (`energie`) | Training | run, kbswing, wallsit | Systeme laufen gleichzeitig, nicht nacheinander; Laktat ist kein Abfall |
| 9 | Training und Anpassung (`training`) | Training | curl, squat, nordic | Superkompensation ist ein vereinfachtes Modell |
| 10 | Schulter: Rotatorenmanschette (`manschette`) | Orthopädie und Chirurgie | erband, srotside, wallslide, press · schulter#b-t-jobe, #b-t-null, #b-t-drop, #b-t-lift | viele Risse machen keine Beschwerden |
| 11a | Hüft-TEP (`huefttep`) | Orthopädie und Chirurgie | abdside, bridge, gait · huefte#b-tren | kritische Bewegungen hängen von Zugang und Klinik ab |
| 11b | Knie-TEP (`knietep`) | Orthopädie und Chirurgie | heelslide, tke, sitstand · Knie | wie 11a; getrennte Seite, sonst wird sie zu groß |
| 12 | Skoliose (`skoliose`) | Orthopädie und Chirurgie | latflex, openbook, catcow · wirbelsaeule#b-trt | Cobb-Winkel erklären, Seite der Rotation und des Rippenbuckels prüfen |
