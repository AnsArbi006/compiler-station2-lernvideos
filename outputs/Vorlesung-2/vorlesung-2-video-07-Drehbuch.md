# Vorlesung 2, Video 7 von 8: Die gesamte L-Int-Pipeline prüfen

Termin: **16.11.2026** · Dauer: **7:23** · **15 Kapitel**

## Video-Inhalt

Vollständiger gesprochener Erklärungstext in der Reihenfolge des Videos.

### 1. Der ganze Weg einer Rechnung · 0:03

Wir verbinden jetzt die bisher getrennten Teile. Aus eingetipptem Text werden Token. Aus Token entsteht ein Ausdrucksbaum. Aus dem Baum berechnet der Interpreter einen Wert. Diesen Weg nennen wir Pipeline, also eine Verarbeitungskette. Jede Stufe bekommt ein bestimmtes Eingabeformat und liefert ein bestimmtes Ergebnis an die nächste Stufe.

**Merksatz:** Jede Stufe hat eine klar abgegrenzte Aufgabe.

### 2. Unser durchgängiges Beispiel · 0:33

Wir verwenden zehn minus die Summe aus drei und fünf. Bevor wir Technik anschauen, rechnen wir das von Hand aus. Drei plus fünf ergibt acht. Zehn minus acht ergibt zwei. Diese zwei ist unser erwartetes Endergebnis. Sie hilft später, Fehler zu entdecken, ersetzt aber nicht die Prüfung der Zwischenstufen.

**Merksatz:** Das erwartete Ergebnis steht vor dem Test fest.

### 3. Stufe eins: Zeichen zu Token · 1:01

Der Lexer liest zunächst die äußere Klammer, Minus und die ganze zehn. Danach folgen die innere Klammer, Plus, drei, fünf und zwei schließende Klammern. Abschließend fügt er das Endsignal an. Das sind zehn Token einschließlich E O F. Die beiden Zeichen der zehn sind in genau einem Zahlentoken zusammengefasst.

**Merksatz:** Prüfe sowohl Tokenarten als auch ihre Lexeme.

### 4. Stufe zwei: Token zu Baum · 1:30

Der Parser erkennt die äußere Subtraktion. Ihr linkes Kind ist die zehn. Ihr rechtes Kind ist die gesamte innere Addition mit drei und fünf. Die Klammern sind im Baum keine eigenen Rechenknoten. Sie haben beim Einlesen bestimmt, dass die Addition zusammengehört und rechts unter der Subtraktion sitzt.

**Merksatz:** Der AST bewahrt die Klammerung als Struktur.

### 5. Stufe drei: Baum zu Wert · 1:56

Der Interpreter betrachtet den Wurzelknoten Sub. Um ihn auszuwerten, braucht er beide Kinderwerte. Links bekommt er zehn. Rechts wertet er zuerst den Add-Knoten aus und bekommt acht. Dann bildet er zehn minus acht. Das Resultat ist ein IntVal mit dem Wert zwei, also ein Datenpaket für das Ergebnis.

**Merksatz:** Die Auswertung folgt der Struktur des Baums.

### 6. Was ein Test überhaupt macht · 2:24

Ein Test vergleicht tatsächliches und erwartetes Verhalten. Wir geben zum Beispiel einen bekannten Text hinein und erwarten ein bestimmtes Ergebnis. Wenn beides nicht übereinstimmt, meldet der Test einen Fehler. Das ist kein Beweis für alle denkbaren Programme. Es ist eine gezielte Kontrolle für Fälle, die wir bewusst ausgewählt haben.

**Merksatz:** Ein Test braucht eine klare, vorher bekannte Erwartung.

### 7. Den Lexer allein prüfen · 2:52

Für einen Lexer-Test brauchen wir noch keinen Parser. Wir geben Text hinein und vergleichen die vollständige Tokenliste. Bei zwölf erwarten wir ein I-N-T-Token mit dem Lexem zwölf und anschließend E O F. Außerdem testen wir Plus, Minus und beide Klammern. So sehen wir sofort, wenn ein Zeichenfall in nextToken fehlt.

**Merksatz:** Einzelne Lexer-Tests dürfen auch Tokenfragmente verwenden.

### 8. Den Parser allein prüfen · 3:19

Für einen Parser-Test können wir die Tokenliste direkt vorbereiten. Danach vergleichen wir nicht nur irgendein Endergebnis, sondern die Baumstruktur. Bei acht minus drei minus eins muss der bisherige Sub-Baum links stehen. Ein falsch rechts geschachtelter Baum kann an anderen Eingaben zufällig gleich wirken. Die Strukturprüfung macht den Fehler trotzdem sichtbar.

**Merksatz:** Ein Parser-Test kontrolliert den Aufbau des AST.

### 9. Den Interpreter allein prüfen · 3:49

Den Interpreter können wir mit einem von Hand gebauten Baum testen. Dann sind Lexer und Parser überhaupt nicht beteiligt. Für Sub mit sieben links und zwei rechts erwarten wir fünf. Vertauschen wir die Kinder, erwarten wir minus fünf. Diese zwei Tests prüfen, ob die Subtraktionsreihenfolge im Interpreter wirklich stimmt.

**Merksatz:** Gegenbeispiele machen eine vertauschte Reihenfolge sichtbar.

### 10. Alles zusammen prüfen · 4:18

Ein Integrationstest verbindet die Stufen. Er beginnt beim echten Quelltext und endet beim Ergebniswert. Wir wählen dafür einfache Zahlen, Additionen, Subtraktionen und geschachtelte Ausdrücke. Zusätzliche Leerzeichen und Kommentare sollten das erwartete Resultat nicht verändern. Ein solcher Test prüft besonders gut, ob die Schnittstellen zwischen unseren Bausteinen zusammenpassen.

**Merksatz:** Ein Integrationstest prüft das Zusammenspiel.

### 11. Ungültige Eingaben gehören dazu · 4:50

Wir testen auch absichtlich falsche Eingaben. Ein unbekanntes At-Zeichen muss beim Lexer auffallen. Eine Addition mit nur einem Operanden muss der Parser ablehnen. Dasselbe gilt für eine fehlende Schlussklammer und für eine zusätzliche Zahl nach einem fertigen Ausdruck. Hier erwarten wir eine Fehlermeldung statt eines Zahlenwerts.

**Merksatz:** Ein guter Fehlertest erwartet gezielt eine Ablehnung.

### 12. Den Fehler eingrenzen · 5:17

Wenn das Endergebnis falsch ist, gehen wir die Zwischenstufen durch. Stimmen die Token nicht, prüfen wir den Lexer. Stimmen die Token, aber der Baum nicht, prüfen wir den Parser. Stimmen Token und Baum, aber das Ergebnis nicht, prüfen wir die Auswertung. Dieses Vorgehen ist einfacher als überall gleichzeitig nach einem Fehler zu suchen.

**Merksatz:** Die erste falsche Zwischenstufe zeigt die Suchrichtung.

### 13. Eine kurze Fehlerdetektiv-Aufgabe · 5:47

Die gemeinte Rechnung ist sieben minus zwei. Die Token sind korrekt, und der Baum hat sieben links sowie zwei rechts unter einem Sub-Knoten. Trotzdem erscheint als Ergebnis minus fünf. In welcher Stufe suchst du zuerst? Wir haben die beiden vorherigen Ergebnisse bereits ausdrücklich kontrolliert. Nutze genau diese Information für deine Entscheidung.

**Merksatz:** Suche hinter der letzten nachweislich richtigen Zwischenstufe.

### 14. Die Auswertung ist der erste Verdacht · 6:22

Wir schauen zuerst in den Interpreter. Der Baum beschreibt korrekt sieben minus zwei, also fünf. Wenn stattdessen minus fünf erscheint, könnte die Auswertung rechts minus links gerechnet haben. Das ist ein konkreter Verdacht, noch kein bewiesener Codefehler. Ein Test mit den vertauschten Kindern hilft, die Ursache zu bestätigen.

**Merksatz:** Ein richtiges Zwischenprodukt grenzt den Fehler stark ein.

### 15. Was diese Prüfung dir bringt · 6:50

Du hast jetzt einen vollständigen Interpreterweg mit kontrollierbaren Zwischenstationen. Du musst nicht darauf hoffen, dass am Ende zufällig die richtige Zahl erscheint. Du kannst erklären, wie Text, Token, Baum und Wert zusammenhängen. Genau diese Trennung hilft im nächsten Schritt, die Schreibweise zu wechseln und Teile der bisherigen Umsetzung weiterzuverwenden.

**Merksatz:** Klare Zwischenformen machen Fehler verständlich und Änderungen leichter.

## Video-Aufbau

**Einstieg:** Der ganze Weg einer Rechnung. Jede Stufe hat eine klar abgegrenzte Aufgabe.

Danach wird jeder neue Begriff am sichtbaren Beispiel eingeführt. Kapitelmarken beziehen sich auf die tatsächlich gerenderte Videodatei.

### 0:03–0:33 · Einstieg: Der ganze Weg einer Rechnung

**Ziel dieses Schritts:** Jede Stufe hat eine klar abgegrenzte Aufgabe.

**Auf dem Bild:** Text → Lexer → Token · Token → Parser → AST · AST → Interpreter → Wert

### 0:33–1:01 · Erklärungsschritt: Unser durchgängiges Beispiel

**Ziel dieses Schritts:** Das erwartete Ergebnis steht vor dem Test fest.

**Auf dem Bild:** (- 10 (+ 3 5)) · 3 + 5 = 8 · 10 - 8 = 2

### 1:01–1:30 · Erklärungsschritt: Stufe eins: Zeichen zu Token

**Ziel dieses Schritts:** Prüfe sowohl Tokenarten als auch ihre Lexeme.

**Auf dem Bild:** 10 ist ein INT-Token, nicht zwei Ziffern-Token · zwei Schlussklammern bleiben zwei Token

### 1:30–1:56 · Erklärungsschritt: Stufe zwei: Token zu Baum

**Ziel dieses Schritts:** Der AST bewahrt die Klammerung als Struktur.

**Auf dem Bild:** Wurzel: Sub · links: Int 10 · rechts: Add mit 3 und 5

### 1:56–2:24 · Erklärungsschritt: Stufe drei: Baum zu Wert

**Ziel dieses Schritts:** Die Auswertung folgt der Struktur des Baums.

**Auf dem Bild:** eval(Int 10) → 10 · eval(Add(3,5)) → 8 · eval(Sub(10,8)) → IntVal(2)

### 2:24–2:52 · Erklärungsschritt: Was ein Test überhaupt macht

**Ziel dieses Schritts:** Ein Test braucht eine klare, vorher bekannte Erwartung.

**Auf dem Bild:** Eingabe: (- 10 (+ 3 5)) · Erwartung: IntVal(2) · tatsächliches Ergebnis damit vergleichen

### 2:52–3:19 · Erklärungsschritt: Den Lexer allein prüfen

**Ziel dieses Schritts:** Einzelne Lexer-Tests dürfen auch Tokenfragmente verwenden.

**Auf dem Bild:** „12“ → INT „12“, EOF · „+“ → PLUS, EOF · „-“ → MINUS, EOF · „)“ → RPAREN, EOF

### 3:19–3:49 · Erklärungsschritt: Den Parser allein prüfen

**Ziel dieses Schritts:** Ein Parser-Test kontrolliert den Aufbau des AST.

**Auf dem Bild:** erwartet: Sub(Sub(8,3),1) · prüfen: Knotentypen und Kinderpositionen

### 3:49–4:18 · Erklärungsschritt: Den Interpreter allein prüfen

**Ziel dieses Schritts:** Gegenbeispiele machen eine vertauschte Reihenfolge sichtbar.

**Auf dem Bild:** Sub(Int 7, Int 2) → 5 · Sub(Int 2, Int 7) → -5

### 4:18–4:50 · Erklärungsschritt: Alles zusammen prüfen

**Ziel dieses Schritts:** Ein Integrationstest prüft das Zusammenspiel.

**Auf dem Bild:** Quelltext → scan → parse → eval · „(- 10 (+ 3 5))“ → IntVal(2) · mit Leerraum und Kommentaren ebenfalls IntVal(2)

### 4:50–5:17 · Erklärungsschritt: Ungültige Eingaben gehören dazu

**Ziel dieses Schritts:** Ein guter Fehlertest erwartet gezielt eine Ablehnung.

**Auf dem Bild:** (+ 1 @) → unbekanntes Zeichen · (+ 1) → zweiter Operand fehlt · (+ 1 2 → Schlussklammer fehlt · (+ 1 2) 3 → unerlaubter Rest

### 5:17–5:47 · Erklärungsschritt: Den Fehler eingrenzen

**Ziel dieses Schritts:** Die erste falsche Zwischenstufe zeigt die Suchrichtung.

**Auf dem Bild:** falsche Token → Lexer untersuchen · richtige Token, falscher AST → Parser untersuchen · richtiger AST, falscher Wert → Interpreter untersuchen

### 5:47–6:22 · Denkpause: Eine kurze Fehlerdetektiv-Aufgabe

**Ziel dieses Schritts:** Suche hinter der letzten nachweislich richtigen Zwischenstufe.

**Auf dem Bild:** AST: Sub(Int 7, Int 2) · angezeigter Wert: -5 · Welche Stufe zuerst untersuchen?

**Denkzeit:** 5 Sekunden. Die anschließende Szene zeigt und erklärt die Lösung.

### 6:22–6:50 · Auflösung: Die Auswertung ist der erste Verdacht

**Ziel dieses Schritts:** Ein richtiges Zwischenprodukt grenzt den Fehler stark ein.

**Auf dem Bild:** Baum richtig: links 7, rechts 2 · erwartet: 7 - 2 = 5 · Verdacht: fälschlich 2 - 7 gerechnet

### 6:50–7:20 · Abschluss: Was diese Prüfung dir bringt

**Ziel dieses Schritts:** Klare Zwischenformen machen Fehler verständlich und Änderungen leichter.

**Auf dem Bild:** Text ist nicht Token · Token sind nicht AST · AST ist nicht Ergebniswert

## Individuelle visuelle Umsetzung

**Thema dieses Videos:** Die gesamte L-Int-Pipeline prüfen

Digitale Lerntafel mit warmem Hintergrund `#F5F3EC` und dunkler Schrift `#192C32`. Petrol markiert den aktuellen Verarbeitungsschritt, Orange den aktiven Operanden und Violett Struktur oder Ergebnis. Kurzer Aufbau, danach ein ruhiges Bild zum Verstehen. Der dunkle Untertitelbereich bleibt vom eigentlichen Beispiel getrennt.

Die folgenden Darstellungen sind auf die tatsächlichen Beispiele jeder Szene abgestimmt.

### Szene 1: Der ganze Weg einer Rechnung

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- Text → Lexer → Token
- Token → Parser → AST
- AST → Interpreter → Wert

**Ruhender Merksatz:** Jede Stufe hat eine klar abgegrenzte Aufgabe.

### Szene 2: Unser durchgängiges Beispiel

Große Rechenzeichen und, wo passend, getrennte Token-Kästchen. Das im Skript ausgewählte Zeichen orange markieren und die Leserichtung eindeutig beibehalten.

**Sichtbare Inhalte:**

- (- 10 (+ 3 5))
- 3 + 5 = 8
- 10 - 8 = 2

**Ruhender Merksatz:** Das erwartete Ergebnis steht vor dem Test fest.

### Szene 3: Stufe eins: Zeichen zu Token

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- 10 ist ein INT-Token, nicht zwei Ziffern-Token
- zwei Schlussklammern bleiben zwei Token

**Token-Reihe:** `(` · `-` · `10` · `(` · `+` · `3` · `5` · `)` · `)` · `EOF`

**Aktive Markierung:** `10` an Position 3.

**Ruhender Merksatz:** Prüfe sowohl Tokenarten als auch ihre Lexeme.

### Szene 4: Stufe zwei: Token zu Baum

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- Wurzel: Sub
- links: Int 10
- rechts: Add mit 3 und 5

**Baumstruktur:**

```text
Sub
├─ Int 10
└─ Add
   ├─ Int 3
   └─ Int 5
```

**Ruhender Merksatz:** Der AST bewahrt die Klammerung als Struktur.

### Szene 5: Stufe drei: Baum zu Wert

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- eval(Int 10) → 10
- eval(Add(3,5)) → 8
- eval(Sub(10,8)) → IntVal(2)

**Ruhender Merksatz:** Die Auswertung folgt der Struktur des Baums.

### Szene 6: Was ein Test überhaupt macht

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Eingabe: (- 10 (+ 3 5))
- Erwartung: IntVal(2)
- tatsächliches Ergebnis damit vergleichen

**Ruhender Merksatz:** Ein Test braucht eine klare, vorher bekannte Erwartung.

### Szene 7: Den Lexer allein prüfen

Eine kleine, gut lesbare Übersicht mit ausgerichteten Einträgen. Werte Schritt für Schritt zeigen; Erläuterungen außerhalb der Daten lassen.

**Sichtbare Inhalte:**

- „12“ → INT „12“, EOF
- „+“ → PLUS, EOF
- „-“ → MINUS, EOF
- „)“ → RPAREN, EOF

**Ruhender Merksatz:** Einzelne Lexer-Tests dürfen auch Tokenfragmente verwenden.

### Szene 8: Den Parser allein prüfen

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- erwartet: Sub(Sub(8,3),1)
- prüfen: Knotentypen und Kinderpositionen

**Baumstruktur:**

```text
Sub
├─ Sub
│  ├─ Int 8
│  └─ Int 3
└─ Int 1
```

**Ruhender Merksatz:** Ein Parser-Test kontrolliert den Aufbau des AST.

### Szene 9: Den Interpreter allein prüfen

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Sub(Int 7, Int 2) → 5
- Sub(Int 2, Int 7) → -5

**Ruhender Merksatz:** Gegenbeispiele machen eine vertauschte Reihenfolge sichtbar.

### Szene 10: Alles zusammen prüfen

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- Quelltext → scan → parse → eval
- „(- 10 (+ 3 5))“ → IntVal(2)
- mit Leerraum und Kommentaren ebenfalls IntVal(2)

**Ruhender Merksatz:** Ein Integrationstest prüft das Zusammenspiel.

### Szene 11: Ungültige Eingaben gehören dazu

Eine kleine, gut lesbare Übersicht mit ausgerichteten Einträgen. Werte Schritt für Schritt zeigen; Erläuterungen außerhalb der Daten lassen.

**Sichtbare Inhalte:**

- (+ 1 @) → unbekanntes Zeichen
- (+ 1) → zweiter Operand fehlt
- (+ 1 2 → Schlussklammer fehlt
- (+ 1 2) 3 → unerlaubter Rest

**Ruhender Merksatz:** Ein guter Fehlertest erwartet gezielt eine Ablehnung.

### Szene 12: Den Fehler eingrenzen

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- falsche Token → Lexer untersuchen
- richtige Token, falscher AST → Parser untersuchen
- richtiger AST, falscher Wert → Interpreter untersuchen

**Ruhender Merksatz:** Die erste falsche Zwischenstufe zeigt die Suchrichtung.

### Szene 13: Eine kurze Fehlerdetektiv-Aufgabe

Eine klar abgegrenzte Denkfrage mit ruhigem Bild und sichtbarer Pausenaufforderung. Die Lösung erst in der folgenden Szene zeigen.

**Sichtbare Inhalte:**

- AST: Sub(Int 7, Int 2)
- angezeigter Wert: -5
- Welche Stufe zuerst untersuchen?

**Ruhender Merksatz:** Suche hinter der letzten nachweislich richtigen Zwischenstufe.

### Szene 14: Die Auswertung ist der erste Verdacht

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Baum richtig: links 7, rechts 2
- erwartet: 7 - 2 = 5
- Verdacht: fälschlich 2 - 7 gerechnet

**Ruhender Merksatz:** Ein richtiges Zwischenprodukt grenzt den Fehler stark ein.

### Szene 15: Was diese Prüfung dir bringt

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- Text ist nicht Token
- Token sind nicht AST
- AST ist nicht Ergebniswert

**Ruhender Merksatz:** Klare Zwischenformen machen Fehler verständlich und Änderungen leichter.
