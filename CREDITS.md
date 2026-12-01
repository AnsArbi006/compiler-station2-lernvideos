# Quellen und Produktion

## Fachliche Grundlage

Compilerbau, Bachelor, Wintersemester 2026: [Compiler-CampusMinden/CB-Vorlesung-Bachelor-W26](https://github.com/Compiler-CampusMinden/CB-Vorlesung-Bachelor-W26), von **BC George, Carsten Gips und contributors**. Lizenz laut README: [Creative Commons Attribution–ShareAlike 4.0 International](https://creativecommons.org/licenses/by-sa/4.0/).

Geprüfter Repository-Stand: `23e614e553adf9fdf4feb33326de7953aae756b4`, abgerufen am 30.11.2026. Die verwendeten Originalkapitel liegen unter `sources/course/`.

- Vorlesung 1, 09.11.: `lecture/02-lint/01-lint.md`, `02-grammar.md`, `03-interpreter.md`.
- Vorlesung 2, 16.11.: `lecture/02-lint/04-lexer.md`, `05-rdparser.md`, `homework/sheet03-lint.md`.
- Vorlesung 3, 23.11.: `lecture/03-lexpr/01-lexpr.md`, `02-precedence.md`, `03-antlr-grammar.md`, `04-antlr-visitor.md`, `homework/sheet04-lexpr.md`.

Bearbeitung: neue deutsche Erklärtexte, vereinfachte Beispiele, zusätzliche Zwischenschritte, Übungen und eigens gezeichnete Diagramme. Die fachliche Lernaufbereitung und ihre Texte/Diagramme werden ebenfalls unter CC BY-SA 4.0 bereitgestellt. Sie sind keine offiziellen Vorlesungsaufzeichnungen und enthalten keine Stimme oder Abbildung der Lehrenden. Gegenüber dem früheren Materialarchiv wurde die aktuelle Position der Hilfsmethode `asInt` in `InterpreterLint` berücksichtigt.

## Lemo-Opuscar

[lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar), Lemomo/LemoLab, geprüfter Stand `439b98af08b04400f8fd8a8dd19cd773c0c96532`.

Verwendet wurden der Produktionsablauf (Treatment, eigener visueller Stil, Audio vor Bild, reproduzierbare Ausgabe und Qualitätsprüfung) sowie tatsächlich der Code aus `core/tts/tts_zh.py` für Audio-Decodierung und Plausibilitätsprüfung. Die Datei wird unverändert im lokalen Produktionsarchiv unter `vendor/lemo-opuscar/` mitgeliefert. Die Erweiterung in `produce.py` ergänzt deutsche Sprache, Wortzeitmarken, Untertitel, Kapitel und Stapelproduktion. Der projektspezifische Bildrenderer wurde mit Pillow und FFmpeg erstellt, wie vom Lemo-Workflow für einen eigenen Stack vorgesehen.

Der verwendete Code steht unter MIT; die ursprüngliche Lizenzübersicht und Lizenztexte liegen im lokalen Produktionsarchiv in `vendor/lemo-opuscar/`. Es wurden keine Demo-Filme, fremden Figuren, Logos, Demo-Stimmen oder fremden Musikdateien übernommen. Der Produktionsstil ist ein eigener Projektstil mit einer digitalen Lerntafel.

## Sprache, Bilder und Werkzeuge

- Synthetische deutsche Stimme: Microsoft Edge TTS, `de-DE-KatjaNeural`, Sprechtempo `-8%`, über das freie Python-Paket `edge-tts`. Die Stimme ist künstlich erzeugt.
- Diagramme und Texttafeln: projektspezifischer Python-Renderer, Pillow.
- Video und Audio: FFmpeg; H.264, 1920×1080, 24 fps, AAC. Lautheit auf ungefähr −16 LUFS normalisiert.
- Schriften: lokal vorhandenes Arial und Menlo. Schriftdateien werden nicht weitergegeben.
- Untertitel: Wortzeitmarken der Synthese mit wiederhergestellter Interpunktion. Eingebrannt im Film, zusätzlich separat als SRT zum Bearbeiten.
- Sprachstichprobe: lokal vorhandenes whisper.cpp mit mehrsprachigem Modell. Das ist eine Stichprobe, keine komplette Prüfung jeder gesprochenen Minute.

Keine Musik oder externen Bildbestände. Die Videothek funktioniert lokal ohne Konten, externe Skripte oder Netzwerkanfragen.

## Übungsbereich

65 neu formulierte Übungsaufgaben und Musterlösungen orientieren sich an den oben genannten Kurskapiteln und Blatt 3/4. Sie wurden am 01.12.2026 ergänzt. Die fachliche Aufbereitung steht ebenfalls unter CC BY-SA 4.0. Praktische Entwürfe werden vom Lernenden selbst anhand der Musterlösung bewertet; es erfolgt keine Codeausführung.

## Gestaltung der Lernoberfläche

Eigene Compilerbau-Oberfläche, inspiriert von Duolingos [Typografie-Richtlinien](https://design.duolingo.com/identity/typography) und der [Gestaltung des Lernpfads](https://blog.duolingo.com/new-duolingo-home-screen-design/). Keine Verbindung zu Duolingo. Die Figur in `assets/code-friend.svg` ist eine eigene Illustration.

Die lokal eingebundene Schrift Nunito stammt aus [Google Fonts](https://github.com/google/fonts/tree/main/ofl/nunito) und steht unter der SIL Open Font License 1.1; siehe `assets/Nunito-OFL.txt`.

## Klausurtraining

Die sechs zusätzlichen Filme sind eine neue Bearbeitung der oben genannten Kursmaterialien von BC George, Carsten Gips und contributors. Sie verbinden selbst formulierte Erläuterungen, Beispiele, Programmier- und Diagnoseaufgaben mit animierten Lösungsschritten und synthetischer deutscher Sprache. Die bearbeiteten Lerninhalte, Drehbücher und Diagramme dieser Reihe werden unter [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) bereitgestellt. Die zugehörigen Kapitel und Blätter sind bei jedem Film einzeln verlinkt.

Produktionsgrundlage: [LEMO / lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar). Schrift und Lizenz der selbst gestalteten Lernoberfläche siehe oben.

Die Klausurfilme wurden mit dem CSS-Szenenrenderer auf Basis von LEMOs `core/render/page.mjs` und `core/lib.js` (Stand `8ca0dd805e214bcc1d30714cd5b9d21cc02a454b`) gedreht. Deutsche Synthesestimme Conrad Neural mit +13 % Sprechtempo. Die MP4-Dateien enthalten Kapitel. WebVTT und SRT stehen separat bereit.
