# Vorgabe für neue Animationen („Vorgänge im Körper“)
Stand 28.12.2026 · geschrieben vom App-Chat für den Animations-Chat. Aufbau wie `bandscheibe.html` (Seitengerüst ENG), das bleibt die Vorlage.

## Was ins ZIP gehört (je Animation)
- `app/<id>.html`, `app/<id>.en.html`, `app/<id>-daten.js` – `<id>` nur Kleinbuchstaben
- `app/vg-<id>.webp`, 480 × 300, ohne Schrift, Motiv mittig
- `quiz.json` und `passt-dazu.txt` (siehe unten), `EINBAU.txt` mit Änderungen seit der letzten Lieferung
- Bitte nur geänderte oder neue Animationen liefern, nicht jedes Mal alle

## Technik
- Nur `assets/three.min.js`, `assets/fonts.css` und eigene Dateien. Kein `fetch`, keine fremden Server: Alles muss **offline** laufen und wird komplett auf das Gerät geladen.
- Größe: Daten möglichst unter 1,5 MB, höchstens 3 MB. Jede Animation verlängert den Offline-Download.
- `<script src="vorgaenge.js"></script>` am Ende. Diese Datei selbst pflegt nur der App-Chat.
- „Ansicht zurück“ (`#home`) und Sprache (`#lang`) stehen im i-Fenster, nicht mehr im Kopf. Das macht `vorgaenge.js` von selbst, die Knöpfe bitte weiter mitliefern.
- `vgui.js` (seit Paket 20) lädt `vorgaenge.js` selbst: Pfeil zur nächsten Situation, Hinweis beim ersten Öffnen, Platz für die Kästen. In den Seiten nicht einbinden, Änderungen daran liefert der Animations-Chat.
- Feste IDs behalten: `#back` `#lang` `#home` `#ib` `#info` `#chips` `#zoomb` `#side` (Kästen `.box` mit `data-l`) `#card` `#cap` `#pats` `#pat` `#play` `#spd` `#wave` `#strip`.
- Die IDs `bQ` und `bZ` gehören dem App-Chat (Quiz und „Passt dazu“), bitte keinen eigenen Kasten so nennen. In `widerstand` hieß einer `bZ`, er heißt jetzt `bZw`.
- „Passt dazu“ hängt der App-Chat selbst als letzten Kasten in `#side`. Bitte dort höchstens drei eigene Kästen je Ebene.

## Direktlinks
Links öffnen eine bestimmte Ansicht: `bandscheibe.html#a=4&m=lat` (a = Ebene ab 0, m = Kennung im Auswahlmenü).
- `window.__e` mit `S` (`S.t` Zeit 0–1, `S.lvl` Ebene), `level(n)`, `mode(id)`, `modes(n)`, `play(an)`, `shot(t)`, `pick(null)`, `z(zoom)`, `CT` wie bisher (braucht das Quiz)
- Auswahlknöpfe tragen `data-p="<Kennung>"`, Kennungen kurz und nur `a–z 0–9 _`
- Reihenfolge der Ebenen und Kennungen nach der ersten Lieferung nicht mehr ändern, sonst führen Links ins Leere

## quiz.json: 6 bis 7 Fragen je Animation, dazu 3 zum Mitmachen
```json
[{ "t": "n", "f": ["Frage?", "Question?"],
   "a": [["richtige Antwort", "right answer"], ["falsch 1", "wrong 1"], ["falsch 2", "wrong 2"], ["falsch 3", "wrong 3"]],
   "e": ["Erklärung in ein bis zwei Sätzen.", "Explanation."],
   "z": [1, "beugen", 0.36, 0.7] },
 { "t": "w", "f": ["… Was passiert als Nächstes?", "… What happens next?"], "a": [], "e": ["", ""],
   "w": [1, "beugen", 0.05, 0.35, 0.7] }]
```
- `t`: `n` Frage, `f` Fallbeispiel, `w` Was passiert als Nächstes? Bitte mischen: etwa 3 × n, 2 × f, 2 × w.
- `z` = [Ebene, Kennung, von, bis]: Diese Ansicht zeigt die Antwort, sie läuft von–bis und hält an. Die Bildunterschrift dort muss zur Antwort passen.
- `w` = [Ebene, Kennung, von, Halt, bis]: läuft bis zum Halt, dann kommt die Frage, nach der Antwort geht es weiter bis „bis“.
- `v` = [Ebene, Kennung, von, bis]: Bild vor der Antwort. Es läuft von „von“ bis „bis“ und hält dann an. Pflicht bei jeder Frage vom Typ `n` und `f`. Es muss zur Frage passen (gleiche Übung, gleiche Körperstelle) und darf die Lösung nicht verraten.
- `l` (nur `atmung`): Ebenen, die zur Frage zusätzlich eingeblendet werden, zum Beispiel `["ice", "acc"]`.
- Solange „Tippe es an“ offen ist, steht die Klasse `vgt` am `body`. Seiten zeigen dann keine Farbe, die die Lösung verrät. Nach der Antwort nimmt die App `vgt` weg, und die Farben kommen zurück. Es müssen immer mehrere sinnvolle Teile zur Auswahl stehen.
- Zum Mitmachen (seit 23.12.), `a` enthält dann nur die Lösung `[["Zwerchfell", "Diaphragm"]]`:
  - `t`: `t` = **Tippe es an**: `k` = Kennungen der gesuchten Teile (wie in `pick("…")`), `z` = [Ebene, Kennung, Zeit]. Beschriftungen blendet die App dabei aus. Das Teil muss am Handy gut zu treffen sein (mindestens etwa 20 px).
  - `t`: `s` = **Stell es ein**: `k: "t"` = Zeitleiste mit `ok: [[von, bis], …]` und `z` = Startansicht, `ro` (optional) = Nummer des mitlaufenden Werts unter der Animation (ab 0). Oder `k: ["s1", "s2"]` = Regler, `m` = id des Ergebnisfelds, `min` = Mindestwert, `sol` = Beispiel-Lösung.
  - Bitte 2 × `t` und 1 × `s` je Animation.
- Die erste Antwort ist immer die richtige, gemischt wird in der App. Nur fragen, was die Animation wirklich zeigt. Alle Antworten etwa gleich lang, die richtige nicht als längste.
- Fallbeispiele: Notfälle klar benennen, sonst „ärztlich abklären“, wo es passt.
- Oberfläche und Einbau macht der App-Chat (`app/vgquiz.js`). `#quiz` am Link öffnet das Quiz direkt.

## passt-dazu.txt
Vorschläge für Übungen, Tests, Gelenke und Segmente mit der jeweils passenden Ansicht (Direktlink). Kennungen stehen unten.

## Inhalt
- **Fachsprache (Entscheidung vom 28.12., gilt für alle Texte der App):** Fachbegriffe für Strukturen, Lage, Bewegungen und Diagnosen (Tibia, ventral, Flexion, VKB-Ruptur, Herzinsuffizienz, Thrombozyten, ischiokrurale Muskulatur, Myelinscheide, Prolaps). Geläufige Organwörter bleiben (Zwerchfell, Vorhof, Kammer, Lunge, Bandscheibe, Kleinhirn, Ferse, Knorpel, Rückenmark, Einatmung, Ausatmung). Die Sätze bleiben einfach: „Das Zwerchfell senkt sich, Luft strömt ein.“
- Zu jeder Zahl eine Quelle; gemessen, gerechnet und geschätzt klar trennen (Abschnitt „Was gemessen ist und was nicht“).
- Links nur auf PubMed, PMC, DOI oder Fachbücher, keine Testserver oder Suchportale.
- Gangphasen auch auf Deutsch mit den englischen Namen: Initial Contact, Loading Response, Mid Stance, Terminal Stance, Pre-Swing, Initial Swing, Mid Swing, Terminal Swing (IC, LR, MSt, TSt, PSw, ISw, MSw, TSw). „Standphase“ und „Schwungphase“ als Oberbegriffe bleiben.
- Nur Modelle aus BodyParts3D oder eigene. Nichts aus Z-Anatomy übernehmen (auch keine Menisken oder Bandansätze aus `knie.html`, `huefte.html`, `sprunggelenk.html`), das steht unter CC BY-SA 4.0.
- Namensnennung in `#info` (seit 29.12.): „BodyParts3D, © The Database Center for Life Science, lizenziert unter CC BY 4.0“ mit Link auf https://creativecommons.org/licenses/by/4.0/deed.de (englisch „licensed under CC BY 4.0“, Link ohne deed.de), ohne den alten Zusatz „bearbeitete Fassung unter CC BY-SA 4.0“. Im Kopf der `-daten.js` genauso. Dazu der Hinweis „ersetzt keine Untersuchung“. Notfälle klar benennen, wo es passt.
- Fuß: Inversion = Plantarflexion + Supination, Eversion = Dorsalextension + Pronation.

## Eingebaut (Stand 28.12.)
Gesamtpaket 20 (Teil 1_sofort) ist drin und ersetzt alle früheren Fassungen. Öffentlich: atmung, muskel, bandscheibe, herz, reflex, heilung, knorpel, gelenkkraft, gleiten, kreuzband, knochen, muskelriss, nerv, energie, training, manschette, huefttep, knietep, mtgrund, widerstand, uebungswahl, skoliose, schlaganfall, blutstillung. Offen: Manuelle Therapie an Schulter und Hüfte.
Frühere Korrekturen des App-Chats (alle in Paket 20 enthalten):
- `huefttep`, „Tippe auf den Muskel, der beim Gehen das Becken gerade hält“: `z` ist jetzt `[1, "hinten", 0.35]`. Im Zugang von der Seite war der Muskel am Handy kaum zu treffen.
- `knietep`: Quelle PMC3889432 heißt jetzt „Zingde et al. 2013“, bei Stevens 2003 und Perry 1975 steht die Zeitschrift dabei. Bei PMC4756894 stimmen die Zahlen, der Autorenname fehlt noch.
- `nerv`: Im Aufbau zeigte ein Tipp auf das Perineurium „Epineurium“, weil beide Hüllen als `userData.soft` übersprungen wurden. In `tap()` steht jetzt `!i.object.userData.soft||i.object.material.opacity>.85`. Bitte so übernehmen.
- `mtgrund`: Quellen heißen jetzt „Talbott und Witt 2016, Kraftmessung“ (gleiche Arbeit wie PMC5125433), „López-de-Celis et al. 2023“ und „Jacobs und Sciascia 2011“. `widerstand`: „Fuentes García et al. 2024“, „Hirschmann et al. 2010“, „Uchida et al. 2016“.
- Paket 9 und 10, Quellennamen geprüft und ergänzt: `uebungswahl` „Fuentes García et al. 2024“; `skoliose` „Weinstein und Dolan 2015“ (PMC6951844, nicht 2019), „Margalit et al. 2017“; `schlaganfall` „Rajkumar et al. 2022“ (PMC9896406), „Alt Murphy et al. 2025“ (europäische Leitlinie); `blutstillung` „Tomaiuolo et al. 2017“, „Ro et al. 2017“, „Knobe und Berntorp 2011“.
- `schlaganfall`, Arme im FAST-Test: Der Shader hebt die Arme, das Antippen traf aber die hängende Ruhestellung. Damit war die Quizfrage „Tippe auf den Arm, der gleich absinkt“ nicht lösbar. Jetzt rechnet `lbM.raycast` mit der sichtbaren Stellung, und das Gewicht `aW` sagt, welcher Arm es ist. **Allgemein: Verschiebt ein Shader ein antippbares Teil deutlich, muss `raycast` dieselbe Verschiebung mitmachen.** Für den Ring im Quiz dazu `userData.hg` (Funktion, gibt die sichtbare Geometrie zurück) und, falls `userData.s` eine Funktion ist, `userData.hk(i)` (Kennung je Punkt).
- `blutstillung`, Haften am Handy: „Innenwand“ erscheint erst nach „Kollagen liegt frei“, vorher lagen beide übereinander.
- Korrektur vom 24.12. eingebaut (Bilder vor der Antwort, Auswahl beim Antippen, Regler wechseln in die passende Ansicht, `uebungswahl` heißt „Übungen im Vergleich“). Die Adresse der Textseite bleibt `vorgaenge/uebungen-optimieren.html`, damit der Link bei Google stimmt.
- Quizring: Hängt ein Teil vom Ort ab (`userData.s` als Funktion) und hat mehrere Flecken, sitzt der Ring jetzt an der dichtesten Stelle statt dazwischen.
- `manschette`: beide DOI-Links (CSAW 2018, Teunis 2014) sind geprüft und richtig.
- Einstellaufgaben haben jetzt zwei Versuche und etwas Spielraum am Rand (1,2 % der Zeitleiste). `ok` trotzdem lieber großzügig wählen: Alles, was zur Erklärung passt, soll zählen.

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
