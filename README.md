# Compilerbau · Station 2

[Videos ansehen](https://ansarbi006.github.io/compiler-station2-lernvideos/) · [Klausurtraining](https://ansarbi006.github.io/compiler-station2-lernvideos/klausur/) · [Wissen prüfen](https://ansarbi006.github.io/compiler-station2-lernvideos/quiz.html)

23 deutschsprachige Lernvideos zu den Vorlesungen vom 09.11., 16.11. und 23.11.2026 mit Kapitelmarken, Erklärungstexten und gewichteten Video-Häkchen. Dazu 65 Übungen: 18 für Vorlesung 1, 26 für Vorlesung 2 und 21 für Vorlesung 3.

Die Übungen orientieren sich an der individuellen Themenliste und den Kursaufgaben auf Blatt 3/4. Sie sind keine vollständige oder offizielle Prüfungsvorhersage. Auswahlfragen und kurze Antworten werden automatisch geprüft. Praktische Code-/Grammatikaufgaben enthalten Musterlösungen zur Selbstkontrolle; Code wird nicht ausgeführt.

Die statische Seite läuft auf GitHub Pages und funktioniert auch auf dem Handy, unabhängig vom lokalen Computer. JavaScript muss aktiviert sein. Der Lernstand bleibt im Browser und wird nicht auf einen Server übertragen. Für einen Gerätewechsel lassen sich Video-Häkchen und Übungsantworten als JSON exportieren und importieren; automatische Synchronisierung gibt es nicht.

## Lokal öffnen

Im Repository `python3 -m http.server 8767 --bind 127.0.0.1` starten und `http://127.0.0.1:8767/` öffnen. Die MP4-Dateien können auch direkt in einem Medienplayer abgespielt werden.

## Dateien

- `index.html`: Videothek, Kapitel und Erklärungstexte
- `quiz.html` und `quiz/`: Aufgaben, Lösungen und Übungsoberfläche
- `progress-transfer.js`: Lernstand exportieren/importieren
- `outputs/`: Videos, Poster, Zeitmarken, Drehbücher und Untertitel
- `sources/course/`: zugrunde liegende Kurskapitel und Übungsblätter
- `CREDITS.md`: Quellen, Bearbeitung und Lizenzen

Fachliche Grundlage: [Compiler-CampusMinden/CB-Vorlesung-Bachelor-W26](https://github.com/Compiler-CampusMinden/CB-Vorlesung-Bachelor-W26), BC George, Carsten Gips und contributors. Bearbeitete Lerntexte und Diagramme: CC BY-SA 4.0. Keine offiziellen Vorlesungsaufzeichnungen. Deutsche synthetische Sprecherstimme.

### Lernpfad und Gestaltung

Die Lernwerkstatt hat einen farbigen Lernpfad mit drei Stationen pro Thema: Verstehen, Anwenden und Selbst schreiben. „Weiterlernen“ öffnet die nächste unbeantwortete Aufgabe der ausgewählten Vorlesung. Bearbeitete Stationen werden mit einem Häkchen gekennzeichnet; Aufgaben zum Wiederholen bleiben sichtbar. Alle Stationen sind frei zugänglich.

Die Übungsprozente messen bearbeitete Aufgaben je Vorlesung und insgesamt. Automatisch richtige Antworten und eigene Einschätzungen werden separat angezeigt. Der Videofortschritt bleibt nach Laufzeit gewichtet. Die Schrift und Illustration liegen lokal im Ordner `assets`, damit die Gestaltung auch in der Offline-Kopie verfügbar ist.

Der Videokopf zeigt Anzahl und Laufzeit der ausgewählten Vorlesung (6 / 8 / 9 Videos). Am Wiedergabeende steht der Player auf 100 % und setzt das Video-Häkchen automatisch. Bereits gesehene Vorlesungen können über „Alle Videos als gesehen markieren“ nachgetragen werden; einzelne Häkchen lassen sich wieder entfernen.

## Klausurtraining

Die sechs vertiefenden Klausurfilme folgen dem Weg vom Quelltext bis zur Auswertung. Jeder Film hat eine eigene Adresse (z. B. `klausur/?film=4`), zuschaltbare deutsche Untertitel, Aufgabensprünge, begründete Lösungen und einen MP4-Download. Filme 5 und 6 behandeln ANTLR und eine Probeprüfung entlang von Blatt 3 und 4. Das [Praxisprojekt](klausur/praxis/) ergänzt die Videos um ausführbare Aufgaben.

Das Klausurtraining führt einen **eigenen lokalen Filmstand**. Jedes der sechs Häkchen zählt gleich viel. Das Wiedergabeende setzt das Häkchen automatisch. Der Export der ursprünglichen Station-2-Videothek umfasst deren 23 Videos und Übungsstand.

Der [Abschlusstest](klausur/abschlusstest/index.html) enthält 15 Fragen zu allen sechs Filmen. Nach jeder Abgabe erklärt er den Lösungsweg. Die Auswertung nennt die Punktzahl und verlinkt für jede Aufgabe den passenden Film. Angefangene Versuche lassen sich im selben Browser fortsetzen.
