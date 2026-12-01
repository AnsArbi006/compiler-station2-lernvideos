# Vorlesung 2, Video 3 von 8: Whitespace und Kommentare überspringen

Termin: **16.11.2026** · Dauer: **7:23** · **15 Kapitel**

## Video-Inhalt

Vollständiger gesprochener Erklärungstext in der Reihenfolge des Videos.

### 1. Nicht alles ist eine Anweisung · 0:03

Ein Programm enthält oft zusätzliche Abstände und Kommentare für Menschen. Für unsere Rechnung sind diese Teile unwichtig. Der Lexer muss sie trotzdem lesen, damit er zum nächsten nützlichen Zeichen gelangt. Wir schauen deshalb auf eine Hilfsmethode namens skipIrrelevant. Übersetzt heißt das ungefähr: Überspringe, was hier keine Bedeutung trägt.

**Merksatz:** Abstände verändern diese L-Int-Rechnung nicht.

### 2. Was zählt als Whitespace? · 0:33

Whitespace ist ein Sammelbegriff für Leerraum. Dazu gehören normale Leerzeichen, Tabulatoren und Zeilenumbrüche. Ein Tabulator ist der größere Sprung, den du mit der Tab-Taste erzeugst. In L-Int dürfen diese Zeichen zwischen den Bausteinen stehen, ohne selbst als Token beim Parser anzukommen. Das gilt nicht automatisch für jede Programmiersprache.

**Merksatz:** In L-Int wird dieser Leerraum übersprungen.

### 3. Überspringen heißt weitergehen · 1:03

Wenn wir Leerraum überspringen, löschen wir nichts aus dem ursprünglichen Text. Unser Cursor geht einfach weiter, und wir erzeugen dafür kein Token. Bei zwei Leerzeichen vor einer öffnenden Klammer verbraucht advance zuerst das erste Leerzeichen, dann das zweite. Danach bleibt der Cursor auf der Klammer stehen.

**Merksatz:** Der Quelltext bleibt unverändert.

### 4. Kommentare beginnen mit zwei Semikolons · 1:27

In unserer Lispy-Sprache beginnt ein Zeilenkommentar mit zwei Semikolons direkt hintereinander. Alles danach gehört bis zum Zeilenende zum Kommentar. Der Text erklärt etwas für Menschen. Er soll nicht ausgeführt werden. Die zwei Semikolons müssen gemeinsam erkannt werden; ein einzelnes Semikolon ist noch kein solcher Kommentaranfang.

**Merksatz:** Zwei Semikolons kennzeichnen den Kommentar.

### 5. Zwei Zeichen ansehen · 1:56

Der Lexer steht zunächst auf dem ersten Semikolon. Er schaut mit peek auf dieses Zeichen und mit peek eins auf das folgende. Nur wenn beide Semikolons sind, beginnt der Kommentar. Diese Vorausschau arbeitet auf einzelnen Zeichen. Wir haben hier noch keine Parser-Token und auch keinen Rechenbaum.

**Merksatz:** Für den Kommentarstart brauchen wir zwei Zeichen.

### 6. Den Kommentar entlanggehen · 2:22

Sobald der Kommentarstart feststeht, bewegt sich der Cursor nach rechts. Er verbraucht die Semikolons und anschließend den Kommentartext. Vor dem Zeilenumbruch oder am Eingabeende stoppt diese innere Schleife. Für die gelesenen Wörter entsteht kein Zahlen-, Operator- oder Namenstoken. Sie bleiben vollständig innerhalb des Kommentars.

**Merksatz:** Kommentartext erzeugt keine normalen Token.

### 7. Nach dem Kommentar kommt noch Leerraum · 2:51

Ein übersprungener Kommentar bedeutet nicht automatisch, dass als Nächstes schon eine Rechnung kommt. Häufig folgt zuerst ein Zeilenumbruch, dann eine Einrückung oder ein weiterer Kommentar. Deshalb muss skipIrrelevant wiederholt prüfen. Nach jedem übersprungenen Teil beginnt die Entscheidung erneut am jetzt aktuellen Zeichen.

**Merksatz:** Überspringen braucht eine äußere Wiederholung.

### 8. Die Entscheidung als Ablauf · 3:18

Unsere Schleife stellt nacheinander drei Fragen. Ist das Eingabeende erreicht? Dann stoppen. Steht hier Leerraum? Dann ein Zeichen weitergehen und erneut prüfen. Beginnen hier zwei Semikolons? Dann den Kommentar überspringen und erneut prüfen. Trifft nichts zu, gehört das aktuelle Zeichen zum nächsten echten Token, und wir verlassen die Schleife.

**Merksatz:** Wir wiederholen, bis etwas Relevantes beginnt.

### 9. Ein Kommentar ganz am Ende · 3:51

Betrachte einen Text, der nur aus einem Kommentar besteht und keinen abschließenden Zeilenumbruch hat. Der Cursor erreicht irgendwann trotzdem das Textende. Die Kommentar-Schleife muss diese Grenze prüfen. Danach liefert nextToken das künstliche E-O-F-Token. Ohne Endprüfung könnte das Programm sonst über das Ende hinauslesen oder in einer Schleife hängen bleiben.

**Merksatz:** Auch ohne letzte neue Zeile endet ein Kommentar sicher.

### 10. Fortschritt oder Stopp · 4:21

Jede Runde einer überspringenden Schleife muss entweder den Cursor vorwärts bewegen oder aufhören. Das ist unsere Fortschrittsregel. Wenn eine Runde weder ein Zeichen verbraucht noch stoppt, sieht sie danach exakt dieselbe Situation erneut. Dann wiederholt sie sich endlos. Dieses einfache Prüfbild hilft auch bei späteren Parser-Schleifen.

**Merksatz:** Eine Schleife muss Fortschritt machen oder enden.

### 11. Ein unbekanntes Zeichen · 4:49

Was passiert bei einem At-Zeichen mitten in unserer Rechnung? Es passt zu keiner erlaubten Tokenart. Die einfachste Strategie ist eine klare Fehlermeldung und Abbruch. Dazu können wir die Position speichern, damit die Meldung auf die richtige Stelle zeigt. Kommentare zu überspringen bedeutet nicht, beliebige unbekannte Zeichen stillschweigend zu ignorieren.

**Merksatz:** Ungültige Zeichen verdienen eine erkennbare Fehlermeldung.

### 12. Andere Fehlerstrategien einordnen · 5:19

Es gibt auch den Panic Mode: Der Lexer meldet den Fehler und sucht hinter dem störenden Zeichen weiter. Andere Ansätze versuchen, einzelne Zeichen einzufügen, zu entfernen oder zu ersetzen. Das sind bewusst gewählte Reparaturstrategien. Der Lexer kennt die Absicht des Menschen nicht zuverlässig. Für unseren ersten Interpreter ist verständliches Abbrechen völlig sinnvoll.

**Merksatz:** Fehlerkorrektur muss eine ausdrücklich gewählte Regel sein.

### 13. Welche Token bleiben übrig? · 5:51

Jetzt verbinden wir Leerraum und Kommentare. Oben steht ein Kommentar. Darunter steht die Addition von eins und zwei, mit zusätzlichen Abständen. Hinter der Rechnung steht ein weiterer Kommentar. Welche sinnvollen Token kommen beim Parser an? Du kennst schon alle Regeln: Kommentartext und Leerraum erzeugen hier keine Token.

**Merksatz:** Blende nur Leerraum und Kommentare aus.

### 14. Die Token nach dem Aufräumen · 6:25

Übrig bleiben die öffnende Klammer, Plus, die eins, die zwei und die schließende Klammer. Dazu kommt das künstliche Endsignal. Beide Kommentare und alle Abstände wurden vom Cursor durchlaufen, ohne eigene Token zu erzeugen. Der Parser sieht dadurch die gleiche Liste wie bei einer knapp geschriebenen Addition ohne Kommentare.

**Merksatz:** Kommentare ändern diese Rechnung nicht.

### 15. Die Grenze des Lexers · 6:52

Der Lexer erkennt Formen im Text, aber keine Gedanken. In einer Sprache mit Namen könnte fi zum Beispiel ein erlaubter Name sein, obwohl jemand vielleicht if schreiben wollte. Dieses allgemeine Beispiel gehört noch nicht zu L-Int. Merke dir vor allem: Zeichen erkennen, Unwichtiges überspringen und unbekannte Zeichen verständlich melden sind unterschiedliche Aufgaben.

**Merksatz:** Der Lexer entscheidet anhand von Regeln, nicht anhand vermuteter Absicht.

## Video-Aufbau

**Einstieg:** Nicht alles ist eine Anweisung. Abstände verändern diese L-Int-Rechnung nicht.

Danach wird jeder neue Begriff am sichtbaren Beispiel eingeführt. Kapitelmarken beziehen sich auf die tatsächlich gerenderte Videodatei.

### 0:03–0:33 · Einstieg: Nicht alles ist eine Anweisung

**Ziel dieses Schritts:** Abstände verändern diese L-Int-Rechnung nicht.

**Auf dem Bild:** (+ 1 2) · (  +   1   2  )

### 0:33–1:03 · Erklärungsschritt: Was zählt als Whitespace?

**Ziel dieses Schritts:** In L-Int wird dieser Leerraum übersprungen.

**Auf dem Bild:** Leerzeichen: Abstand zwischen Zeichen · Tabulator: Einrückung · Zeilenumbruch: nächste Zeile

### 1:03–1:27 · Erklärungsschritt: Überspringen heißt weitergehen

**Ziel dieses Schritts:** Der Quelltext bleibt unverändert.

**Auf dem Bild:** ␠ ␠ ( + 1 2 ) · advance, advance → Stopp vor „(“

### 1:27–1:56 · Erklärungsschritt: Kommentare beginnen mit zwei Semikolons

**Ziel dieses Schritts:** Zwei Semikolons kennzeichnen den Kommentar.

**Auf dem Bild:** ;; startet einen Zeilenkommentar · Kommentar endet am Zeilenende

### 1:56–2:22 · Erklärungsschritt: Zwei Zeichen ansehen

**Ziel dieses Schritts:** Für den Kommentarstart brauchen wir zwei Zeichen.

**Auf dem Bild:** peek() = „;“ · peek(1) = „;“ · zusammen: Kommentarstart „;;“

### 2:22–2:51 · Erklärungsschritt: Den Kommentar entlanggehen

**Ziel dieses Schritts:** Kommentartext erzeugt keine normalen Token.

**Auf dem Bild:** ;; nur eine Erklärung ↵ · Cursor läuft bis zum Zeilenumbruch

### 2:51–3:18 · Erklärungsschritt: Nach dem Kommentar kommt noch Leerraum

**Ziel dieses Schritts:** Überspringen braucht eine äußere Wiederholung.

**Auf dem Bild:** Kommentar → Zeilenumbruch → Kommentar · erst danach beginnt ein echtes Token

### 3:18–3:51 · Erklärungsschritt: Die Entscheidung als Ablauf

**Ziel dieses Schritts:** Wir wiederholen, bis etwas Relevantes beginnt.

**Auf dem Bild:** Ende? → stoppen · Leerraum? → advance und erneut prüfen · Kommentar? → bis Zeilenende und erneut prüfen · sonst → nächstes Token beginnt hier

### 3:51–4:21 · Erklärungsschritt: Ein Kommentar ganz am Ende

**Ziel dieses Schritts:** Auch ohne letzte neue Zeile endet ein Kommentar sicher.

**Auf dem Bild:** ;; Kommentar ohne Zeilenumbruch · Ergebnis der Tokenisierung: EOF

### 4:21–4:49 · Erklärungsschritt: Fortschritt oder Stopp

**Ziel dieses Schritts:** Eine Schleife muss Fortschritt machen oder enden.

**Auf dem Bild:** gut: Zeichen verbrauchen oder stoppen · gefährlich: gleiche Position erneut ohne Änderung

### 4:49–5:19 · Erklärungsschritt: Ein unbekanntes Zeichen

**Ziel dieses Schritts:** Ungültige Zeichen verdienen eine erkennbare Fehlermeldung.

**Auf dem Bild:** @ ist kein erlaubtes L-Int-Zeichen · Meldung: unbekanntes Zeichen an dieser Position

### 5:19–5:51 · Erklärungsschritt: Andere Fehlerstrategien einordnen

**Ziel dieses Schritts:** Fehlerkorrektur muss eine ausdrücklich gewählte Regel sein.

**Auf dem Bild:** Abbruch → Fehler melden und stoppen · Panic Mode → melden und vorwärts suchen · Reparatur → mögliche Änderung vermuten

### 5:51–6:25 · Denkpause: Welche Token bleiben übrig?

**Ziel dieses Schritts:** Blende nur Leerraum und Kommentare aus.

**Auf dem Bild:** ;; Start · ( + 1 2 ) ;; Ende · Welche Token bleiben für den Parser?

**Denkzeit:** 5 Sekunden. Die anschließende Szene zeigt und erklärt die Lösung.

### 6:25–6:52 · Auflösung: Die Token nach dem Aufräumen

**Ziel dieses Schritts:** Kommentare ändern diese Rechnung nicht.

**Auf dem Bild:** LPAREN → PLUS → INT „1“ · INT „2“ → RPAREN → EOF

### 6:52–7:20 · Abschluss: Die Grenze des Lexers

**Ziel dieses Schritts:** Der Lexer entscheidet anhand von Regeln, nicht anhand vermuteter Absicht.

**Auf dem Bild:** bekannte Form → Token bilden · Leerraum oder Kommentar → überspringen · unbekanntes Zeichen → Fehlerstrategie

## Individuelle visuelle Umsetzung

**Thema dieses Videos:** Whitespace und Kommentare überspringen

Digitale Lerntafel mit warmem Hintergrund `#F5F3EC` und dunkler Schrift `#192C32`. Petrol markiert den aktuellen Verarbeitungsschritt, Orange den aktiven Operanden und Violett Struktur oder Ergebnis. Kurzer Aufbau, danach ein ruhiges Bild zum Verstehen. Der dunkle Untertitelbereich bleibt vom eigentlichen Beispiel getrennt.

Die folgenden Darstellungen sind auf die tatsächlichen Beispiele jeder Szene abgestimmt.

### Szene 1: Nicht alles ist eine Anweisung

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- (+ 1 2)
- (  +   1   2  )

**Ruhender Merksatz:** Abstände verändern diese L-Int-Rechnung nicht.

### Szene 2: Was zählt als Whitespace?

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- Leerzeichen: Abstand zwischen Zeichen
- Tabulator: Einrückung
- Zeilenumbruch: nächste Zeile

**Ruhender Merksatz:** In L-Int wird dieser Leerraum übersprungen.

### Szene 3: Überspringen heißt weitergehen

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- ␠ ␠ ( + 1 2 )
- advance, advance → Stopp vor „(“

**Ruhender Merksatz:** Der Quelltext bleibt unverändert.

### Szene 4: Kommentare beginnen mit zwei Semikolons

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- ;; startet einen Zeilenkommentar
- Kommentar endet am Zeilenende

**Code-Ausschnitt:**

```text
;; zwei Zahlen addieren
(+ 1 2)
```

**Ruhender Merksatz:** Zwei Semikolons kennzeichnen den Kommentar.

### Szene 5: Zwei Zeichen ansehen

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- peek() = „;“
- peek(1) = „;“
- zusammen: Kommentarstart „;;“

**Ruhender Merksatz:** Für den Kommentarstart brauchen wir zwei Zeichen.

### Szene 6: Den Kommentar entlanggehen

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- ;; nur eine Erklärung ↵
- Cursor läuft bis zum Zeilenumbruch

**Ruhender Merksatz:** Kommentartext erzeugt keine normalen Token.

### Szene 7: Nach dem Kommentar kommt noch Leerraum

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Kommentar → Zeilenumbruch → Kommentar
- erst danach beginnt ein echtes Token

**Code-Ausschnitt:**

```text
;; erster Kommentar
   ;; zweiter Kommentar
(+ 1 2)
```

**Ruhender Merksatz:** Überspringen braucht eine äußere Wiederholung.

### Szene 8: Die Entscheidung als Ablauf

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- Ende? → stoppen
- Leerraum? → advance und erneut prüfen
- Kommentar? → bis Zeilenende und erneut prüfen
- sonst → nächstes Token beginnt hier

**Ruhender Merksatz:** Wir wiederholen, bis etwas Relevantes beginnt.

### Szene 9: Ein Kommentar ganz am Ende

Große Rechenzeichen und, wo passend, getrennte Token-Kästchen. Das im Skript ausgewählte Zeichen orange markieren und die Leserichtung eindeutig beibehalten.

**Sichtbare Inhalte:**

- ;; Kommentar ohne Zeilenumbruch
- Ergebnis der Tokenisierung: EOF

**Ruhender Merksatz:** Auch ohne letzte neue Zeile endet ein Kommentar sicher.

### Szene 10: Fortschritt oder Stopp

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- gut: Zeichen verbrauchen oder stoppen
- gefährlich: gleiche Position erneut ohne Änderung

**Ruhender Merksatz:** Eine Schleife muss Fortschritt machen oder enden.

### Szene 11: Ein unbekanntes Zeichen

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- @ ist kein erlaubtes L-Int-Zeichen
- Meldung: unbekanntes Zeichen an dieser Position

**Code-Ausschnitt:**

```text
(+ 12 @ 3)
      ^
```

**Ruhender Merksatz:** Ungültige Zeichen verdienen eine erkennbare Fehlermeldung.

### Szene 12: Andere Fehlerstrategien einordnen

Eine kleine, gut lesbare Übersicht mit ausgerichteten Einträgen. Werte Schritt für Schritt zeigen; Erläuterungen außerhalb der Daten lassen.

**Sichtbare Inhalte:**

- Abbruch → Fehler melden und stoppen
- Panic Mode → melden und vorwärts suchen
- Reparatur → mögliche Änderung vermuten

**Ruhender Merksatz:** Fehlerkorrektur muss eine ausdrücklich gewählte Regel sein.

### Szene 13: Welche Token bleiben übrig?

Eine klar abgegrenzte Denkfrage mit ruhigem Bild und sichtbarer Pausenaufforderung. Die Lösung erst in der folgenden Szene zeigen.

**Sichtbare Inhalte:**

- ;; Start
- ( + 1 2 ) ;; Ende
- Welche Token bleiben für den Parser?

**Ruhender Merksatz:** Blende nur Leerraum und Kommentare aus.

### Szene 14: Die Token nach dem Aufräumen

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- LPAREN → PLUS → INT „1“
- INT „2“ → RPAREN → EOF

**Token-Reihe:** `(` · `+` · `1` · `2` · `)` · `EOF`

**Ruhender Merksatz:** Kommentare ändern diese Rechnung nicht.

### Szene 15: Die Grenze des Lexers

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- bekannte Form → Token bilden
- Leerraum oder Kommentar → überspringen
- unbekanntes Zeichen → Fehlerstrategie

**Ruhender Merksatz:** Der Lexer entscheidet anhand von Regeln, nicht anhand vermuteter Absicht.
