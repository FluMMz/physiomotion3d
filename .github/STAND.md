# PhysioMotion 3D – gemeinsamer Stand für alle Chats
Vor jeder Arbeit lesen, nach jedem Hochladen unten eine Zeile ergänzen (Datum · Chat · was geändert · welche Dateien).

| Chat | zuständig für | fasst nicht an |
|---|---|---|
| App-Chat „PhysioMotion 3D“ (Hauptchat: führt alles zusammen, lädt hoch, pflegt diese Datei) | /app/, /uebungen/, sitemap.xml, .well-known/ | CNAME, Impressum |
| Website-Chat | Startseiten, Impressum, Datenschutz, img/, Werbung | /app/, /uebungen/ |
| Animations-Chat | liefert fertige Seiten als ZIP, Einbau macht der App-Chat | alles im Repo |
| Android-Chat | eigenes Android-Studio-Projekt (Trusted Web Activity, öffnet https://physiomotion3d.de/app/), Play Store | alles im Repo – liefert nur Paketname und SHA-256 für .well-known/assetlinks.json an den App-Chat |

Immer: vorher `git pull`, nur eigene Dateien committen, keine externen Dienste, Quellenangaben (BodyParts3D, Z-Anatomy, MakeHuman) bleiben. Keine privaten Daten in diese Datei (Repo ist öffentlich).

## Vorgänge im Körper (Animationen) – so kommt eine neue dazu
**Ausführliche Vorgabe mit allen geplanten Themen, Direktlinks und Quizformat: `.github/ANIMATIONEN.md`.**
Lieferung als ZIP: `<id>.html`, `<id>.en.html`, `<id>-daten.js`; Aufbau wie atmung.html/muskel.html (gleiche Knöpfe, `#back`, `#lang`, `#play`, `#pat`, `#chips`, `#info` mit Quellen).
Einbau im App-Chat: Dateien nach /app/, ein Vorschaubild `vg-<id>.webp` (480 × 300) und ein Eintrag in `/app/vorgaenge.js`. Daraus entstehen Kachel und Suche auf der Startseite und die passenden Knöpfe in den Infokarten (Gelenke, MotionLab, Haut & Nerven). Dazu eine Zeile in der Sitemap.
Schon drin: 24 Animationen, siehe `app/vorgaenge.js`. Geplant: Manuelle Therapie an Schulter und Hüfte.
Zurück-Knopf: Die Knöpfe in den Infokarten hängen die Herkunft an (`#von=motionlab.html~ex=dips`); `vorgaenge.js` macht daraus „‹ Zurück“ zur vorherigen Seite. Die Animationsseiten selbst müssen dafür nichts tun, nur `#back` und `#lang` behalten.
Einträge in `vorgaenge.js` pflegt der App-Chat; Vorschläge aus der ZIP (`vorgaenge-eintraege.js`) werden übernommen, Muster aber angepasst (z. B. „Discus articularis“ darf nicht zur Bandscheibe führen).

## Offline-Modus
`app/offline.js` lädt alle Dateien der gewählten Sprache in den Speicher `pm3d`, `app/sw.js` liefert sie ohne Netz aus. In der installierten App startet das im WLAN von selbst, bei mobilen Daten fragt sie, im Browser nur auf Knopfdruck. Die Liste `app/offline.json` (Pfad, Prüfsumme, Größe) entsteht bei jedem Hochladen durch das Werkzeug des App-Chats. **Wer eine Datei in /app/ ändert, muss diese Liste neu erzeugen lassen** – deshalb Änderungen in /app/ nur über den App-Chat. Die Cache-Nummer in sw.js muss nicht mehr erhöht werden.
An den Android-Chat: Für die App ändert sich nichts, sie öffnet weiter https://physiomotion3d.de/app/. Der erste Start braucht Internet.
An den Android-Chat (23.12.): `.well-known/assetlinks.json` (Paket `de.physiomotion3d.app`, drei Fingerabdrücke) und `.nojekyll` sind im Repo.
Startseite (seit 23.12. nachmittags, vom App-Chat umgebaut): Kopf, Film „Vorgänge im Körper“ (`app/vg-schleife.mp4`, 20 s, 960 × 540, ohne Ton, 1,4 MB, Standbild `app/vg-schleife.webp`), Unterstützen, Direkt zu einer Region, Fuß. Wunsch: kurz und knapp halten. Zahl der Animationen (`id="vgn"`) und Szenennamen (`data-z`) setzt das Werkzeug des App-Chats bei jedem Hochladen neu. **An den Website-Chat: bitte vor Änderungen an index.html und index.en.html neu holen.**
Neu seit 23.12.: 24 Animationen (Liste in `app/vorgaenge.js`), Dermatome in neuen Farben. `img/nerven.webp` wird nicht mehr gebraucht und ist gelöscht.
Neu seit 23.12.: Textseiten zu den Animationen unter `/vorgaenge/` (deutsch, englisch `/vorgaenge/index.en.html`), je Animation eine Seite mit Bildern, Quellen und Link in die App. Auf der Startseite verlinkt. Es gibt sie für alle 24 Animationen, die im Repo sind.

## Verlauf
- 21.12.2026 · App-Chat · Muskelwerte, MotionLab englisch, Übungsseiten; außerdem Startseiten-Texte und Android-Abschnitt in datenschutz.html/privacy.html korrigiert
- 22.12.2026 · App-Chat · Hände greifen, Quiz-Kamera, Schulterblatt- und EMG-Werte (app/motionlab*, app/dermatome*, app/index*, uebungen/)
- 22.12.2026 · App-Chat · Animationen Atmung und Muskelkontraktion eingebaut (app/atmung*, app/muskel*, app/vorgaenge.js, app/vg-*.webp), neue Übungen (Shrugs, Y-T-W, einbeiniges Kreuzheben, Farmer’s Carry) und Varianten, „Über Kopf greifen“ entfernt, MotionLab-Fehler behoben (app/motionlab*, app/index*, uebungen/, sitemap.xml)
- 22.12.2026 · App-Chat · Kachel „Vorgänge im Körper“ ganz anklickbar, eigene Übersicht unter app/#vorgaenge (app/vorgaenge.js)
- 22.12.2026 · Website-Chat · Startseite: „App starten“ auf dem Handy ohne Scrollen sichtbar, Bild darunter (index.html, index.en.html)
- 22.12.2026 · App-Chat · Neue Animationen Herzzyklus, Reflex und Nerv, Wund- und Sehnenheilung, Atmung und Muskelkontraktion aktualisiert (app/herz*, app/reflex*, app/heilung*, app/atmung*, app/muskel*, app/vorgaenge.js, app/vg-*.webp); Nervenverläufe an Arm und Bein an die Knochen angepasst (app/dermatome*); Dips, Push-up Plus, Seitbeuge, Muskelschichten am Rumpf, blauer Rand für Mobilität & Dehnen (app/motionlab*, app/index*); uebungen/ (Seitbeuge neu benannt, alte Adressen leiten weiter), sitemap.xml
- 22.12.2026 · Animations-Chat · ZIP geliefert: neu Bandscheibe unter Last; die fünf anderen aktualisiert (flüssigeres Drehen und Zoomen, Beschriftungen bleiben im Bild, Quellenlink Abe 1996)
- 22.12.2026 · App-Chat · diese ZIP eingebaut (app/bandscheibe*, app/atmung*, app/muskel*, app/reflex*, app/herz*, app/heilung*, app/vg-*.webp, app/vorgaenge.js, app/sw.js, app/lizenzen*, sitemap.xml)
- 22.12.2026 · App-Chat · Offline-Modus (app/offline.js, app/offline.json, app/sw.js), dazu Sätze in datenschutz.html/privacy.html; Vorgänge nach Themen, Kachel mit Film unter MotionLab, Direktlinks in passende Ansichten, „Passt dazu“ (app/vorgaenge.js, app/vg-schleife.*); Vorgabe .github/ANIMATIONEN.md
- 22.12.2026 · App-Chat · Handy-Layout: Test-Fenster unten und klappbar, Abspielleiste, Stellungsleiste über den Varianten; Testinfos auf Englisch ergänzt (alle Regionsseiten, app/motionlab*, app/index*, app/offline.json)
- 22.12.2026 · App-Chat · Quiz in allen sechs Animationen, 41 Fragen (app/vgquiz.js, app/vorgaenge.js, app/offline.json); Vorgabe für quiz.json in .github/ANIMATIONEN.md aktualisiert
- 23.12.2026 · App-Chat · Zehn neue Mobi- und Dehnübungen (Piriformis, 90/90, Adduktoren-Rockback, Knie zur Wand, Kindhaltung, Thread the Needle, Herabschauender Hund, Cross-Body, Nacken, World’s Greatest Stretch), Wadendehnung mit gebeugtem Knie samt Vergleich nach Muskellänge (app/motionlab*, app/index*, app/offline.json, uebungen/, sitemap.xml)
- 23.12.2026 · App-Chat · Textseiten zu den sechs Animationen, deutsch und englisch (vorgaenge/, sitemap.xml, Link in uebungen/); Quiz mit 19 neuen Aufgaben „Tippe es an“ und „Stell es ein“ (app/vgquiz.js, app/offline.json); Vorgabe für quiz.json in .github/ANIMATIONEN.md erweitert
- 23.12.2026 · App-Chat · 12 neue Animationen eingebaut (Pakete 3 bis 7 des Animations-Chats): knorpel, gelenkkraft, gleiten, kreuzband, knochen, muskelriss, nerv, energie, training, manschette, huefttep, knietep, mit Quiz (179 Fragen insgesamt), „Passt dazu“, Suche, Sitemap und Offline-Liste; bandscheibe korrigiert. Quiz: Schutz vor Doppeltipp, zwei Versuche bei „Stell es ein“, Regler bleiben stehen. MotionLab: Dermatom-Knopf entfernt (app/ml-derm.js gelöscht), Myotome T1–T12 auch auf Englisch. Dermatome: klarer getrennte Farben
- 23.12.2026 · App-Chat · `.well-known/assetlinks.json` und `.nojekyll` für die Android-App übernommen; korrigiertes Paket 3 bis 5 (gleiten, knorpel, bandscheibe) eingebaut
- 23.12.2026 · App-Chat · Paket 8 eingebaut: mtgrund und widerstand (mit Quiz, Quellennamen ergänzt). Startseite gekürzt (Drei Wege und Was PhysioMotion 3D ausmacht entfernt), neuer Film „Vorgänge im Körper“ auf der Startseite und in der App. Quiz „Stell es ein“: Tasten − und +, „Prüfen“ immer klickbar, dazu „Auflösen“
- 23.12.2026 · Animations-Chat · Paket 9 geliefert: uebungswahl (Widerstandsprofile Teil 2) und skoliose; Paket 10 geliefert: schlaganfall (mit Spastik) und blutstillung
- 23.12.2026 · App-Chat · Paket 9 und 10 eingebaut (uebungswahl, skoliose, schlaganfall, blutstillung, mit Quiz, Quellennamen ergänzt; Reihe widerstand → uebungswahl → training). Film ohne die gerissene Achillessehne. In der App führen Logo und Name im Kopf zur Startseite (nur im Browser auf physiomotion3d.de, nicht in der installierten App)
- 24.12.2026 · Animations-Chat · Paket 11, 12 und 13 geliefert
- 24.12.2026 · App-Chat · Textseiten in `vorgaenge/` für alle 24 Animationen (de und en, 48 Seiten, dazu die Übersicht nach Themen), Sitemap mit 198 Adressen. Paket 11 bis 13 sind geprüft und fertig vorbereitet, aber noch nicht im Repo. Bitte hier nichts davon hochladen, bis Frederik es freigibt
- 24.12.2026 · App-Chat · Die Play-Store-Grafiken sind im Android-Chat fertig, im App-Chat nichts mehr dazu offen
- 24.12.2026 · Animations-Chat · Korrektur geliefert: Bilder vor den Quizantworten, Auswahl bei „Tippe es an“, Regler, neuer Titel „Übungen im Vergleich“; Paket 11 bis 13 in neuer Fassung, Paket 14 und 15 geliefert
- 25.12.2026 · App-Chat · Neues Thema „Nerven und Gehirn“ (Kennung n) in der Übersicht der Vorgänge: Reflex, Nerv, Schlaganfall. Neue Animationen zu Nerven bitte mit g: 'n' liefern (app/vorgaenge.js, vorgaenge/)
- 25.12.2026 · App-Chat · Übungsseiten verlinken jetzt auf passende Vorgänge („Was dabei im Körper passiert“, 85 Seiten). Paket 16 liegt mit 11 bis 15 bereit, noch nicht freigegeben und nicht im Repo. App unverändert
- 25.12.2026 · App-Chat · Korrektur eingebaut (alle 239 Fragen, sechs Seiten, Textseiten mitgezogen). Paket 11 bis 15 liegen fertig vorbereitet beim App-Chat und sind nicht im Repo. Bitte nichts davon hochladen, bis Frederik es freigibt
- 25.12.2026 · App-Chat · Übrige deutsche Wörter in englischen Werten und Sätzen korrigiert (app/ellenbogen, hand, huefte, hws, kiefer, knie, wirbelsaeule, motionlab, jeweils .en.html, app/offline.json)
- 26.12.2026 · App-Chat · Pronator teres neu aufgebaut, springt bei der Pronation nicht mehr (app/ellenbogen*, app/motionlab*). Animationen: „Ansicht zurück“ und Sprache stehen jetzt im i-Fenster, Doppeltippen stellt die Ansicht zurück; die Suche in der Übersicht filtert beim Tippen (app/vorgaenge.js, app/offline.json)
- 26.12.2026 · Website-Chat · Startseite: Video (`img/start.mp4`, 11 s, 720 × 900, ohne Ton, Standbild `img/start.webp`) statt Skelettbild, Szenennamen im Skript am Seitenende; Instagram-Link oben und über „Direkt zu einer Region“, Absatz dazu im Datenschutz (index.html, index.en.html, datenschutz.html, privacy.html, img/). Geplant: Szene mit dem Gehirn, sobald es in der App ist
- 26.12.2026 · App-Chat · Muskeln in Bewegung überarbeitet (alle neun Gelenkseiten): Mittellinie auf dem kürzesten Weg um die Knochen, kein Springen zwischen zwei Knochenseiten; „Nur beteiligte“ zeigt nach „Alle“ oder „Keine“ wieder Muskeln (app/<gelenk>*.html, app/offline.json). Paket 17 (Gehirn) ist geprüft und liegt mit 11 bis 16 beim App-Chat, noch nicht freigegeben und nicht im Repo
- 28.12.2026 · App-Chat · Gelenkseiten im neuen Rahmen (app/<gelenk>*.html, neu app/pmrahmen.js, app/offline.json): Ansichten Bewegen, Tests, Last, Nerven, Eigene, Boxen statt Menü. Tests laufen einmal bis zur Endstellung und nennen dort den Befund. Paket 11 bis 17 weiter nicht freigegeben und nicht im Repo
