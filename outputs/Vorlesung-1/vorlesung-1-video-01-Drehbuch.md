# Vorlesung 1, Video 1 von 6: Lispy lesen und L-Int verstehen

Termin: **09.11.2026** · Dauer: **7:51** · **16 Kapitel**

## Video-Inhalt

Vollständiger gesprochener Erklärungstext in der Reihenfolge des Videos.

### 1. Wozu eine eigene Sprache? · 0:03

Stell dir vor, du schreibst acht minus drei in eine Datei. Für dich ist klar: Das Ergebnis ist fünf. Der Computer bekommt zunächst aber nur Zeichen. Wir wollen selbst ein kleines Programm bauen, das solche Eingaben versteht und ausrechnet. Genau dafür beginnen wir mit einer sehr kleinen Sprache.

**Merksatz:** Vom geschriebenen Text zum berechneten Ergebnis.

### 2. Was bedeutet L-Int? · 0:29

Eine Programmiersprache legt fest, welche Eingaben erlaubt sind und was sie bedeuten. Unsere erfundene Sprache heißt Lispy. Ell Int ist ihre erste, besonders einfache Ausbaustufe. Int erinnert an Integer, also ganze Zahlen. Heute gibt es Zahlen, Addition und Subtraktion. Mehr brauchen wir für den Einstieg nicht.

**Merksatz:** L-Int ist ein bewusst kleiner Anfang.

### 3. Was macht ein Interpreter? · 0:59

Ein Interpreter ist das Programm, das eine Eingabe nach den Regeln dieser Sprache ausführt. Bei unserer Rechensprache bedeutet ausführen: das Ergebnis bestimmen. Wir schreiben den Interpreter in Java. Die Eingabe ist trotzdem Lispy. Die Sprache des Werkzeugs und die Sprache seiner Eingabe sind also zwei verschiedene Dinge.

**Merksatz:** Der Interpreter führt die Regeln der Sprache aus.

### 4. Warum steht das Plus vorne? · 1:27

Du kennst zwei plus fünf. In Lispy schreiben wir stattdessen Klammer auf, Plus, zwei, fünf, Klammer zu. Das Pluszeichen steht vor den beiden Zahlen. Diese Schreibweise heißt Präfixnotation. Prä bedeutet davor. An der Rechnung ändert das nichts: Zwei und fünf werden addiert, das ergibt sieben.

**Merksatz:** Präfix: Der Operator steht zuerst.

### 5. Operator und Operanden · 1:55

Jetzt geben wir den Teilen Namen. Das Plus ist der Operator: Er sagt, welche Rechnung ausgeführt wird. Zwei und fünf sind die Operanden: Mit ihnen wird gerechnet. Die Klammern zeigen, welche Teile zusammengehören. Sie sind keine zusätzlichen Zahlen. Diese drei Rollen bleiben auch bei schwierigeren Beispielen gleich.

**Merksatz:** Operator sagt was; Operanden sagen womit.

### 6. Ein Ausdruck liefert einen Wert · 2:23

Einen solchen auswertbaren Baustein nennen wir Ausdruck. Das englische Wort ist Expression. Ein Ausdruck beschreibt etwas, dessen Wert wir bestimmen können. Sogar die einzelne Zahl zweiundvierzig ist ein vollständiger Ausdruck. Hier ist keine Rechnung nötig. Ihr Wert ist einfach zweiundvierzig. Ein Ell Int Programm besteht genau aus einem Ausdruck.

**Merksatz:** Ein Ausdruck kann eine Zahl oder eine Rechnung sein.

### 7. Subtraktion: Die Reihenfolge zählt · 2:55

Bei Minus lesen wir genauso. In der Klammer steht zuerst der Operator, danach der erste und danach der zweite Operand. Minus, acht, drei bedeutet acht minus drei. Das ergibt fünf. Wenn wir die Zahlen vertauschen, steht dort drei minus acht. Dann bekommen wir minus fünf. Die Reihenfolge ist entscheidend.

**Merksatz:** Bei Minus darfst du die Operanden nicht vertauschen.

### 8. Warum null minus fünf? · 3:26

Minus fünf ist ein möglicher Ergebniswert. Aber ein direkt geschriebenes negatives Zahlenliteral gehört noch nicht zu dieser Sprachstufe. Wir erzeugen den Wert deshalb durch null minus fünf. Die Null wird nicht selbst negativ gemacht. Sie ist der erste Operand einer ganz normalen Subtraktion. Von null ziehen wir fünf ab.

**Merksatz:** Null minus fünf ergibt minus fünf.

### 9. Schreibweise und Ergebnis unterscheiden · 3:54

Ein Literal ist eine Zahl, die direkt im Programmtext steht. Ell Int erlaubt dort nur nichtnegative Ganzzahlen, also beispielsweise null, fünf oder zweiundvierzig. Das bedeutet nicht, dass jedes berechnete Ergebnis positiv sein muss. Die erlaubte Eingabeschreibweise und der spätere Ergebniswert sind zwei verschiedene Fragen.

**Merksatz:** Nichtnegative Literale können negative Ergebnisse liefern.

### 10. Ein Operand darf eine Rechnung sein · 4:22

Schauen wir auf zehn minus Klammer drei plus fünf. In Lispy steht außen Minus. Der erste Operand ist zehn. Der zweite Operand ist der ganze Ausdruck Plus, drei, fünf. Dieser innere Ausdruck gehört vollständig zusammen. Wir haben außen weiterhin zwei Operanden, obwohl insgesamt drei Zahlen im Text stehen.

**Merksatz:** Ein vollständiger Ausdruck kann ein Operand sein.

### 11. Erst die innere Rechnung · 4:51

Wir berechnen zunächst den Wert des rechten Operanden. Drei plus fünf ergibt acht. Jetzt kann die äußere Subtraktion mit diesem Wert weiterarbeiten. Es bleibt zehn minus acht. Das ergibt zwei. Du musst also nicht sämtliche Zahlen blind von links nach rechts verrechnen. Die Klammerstruktur sagt, welche Teilrechnung zusammengehört.

**Merksatz:** Zuerst Werte der Teil-Ausdrücke bestimmen.

### 12. Wie viele Operanden sind erlaubt? · 5:21

In dieser Sprachstufe braucht eine Addition oder Subtraktion mindestens zwei Operanden. Mehr sind ebenfalls erlaubt. Bei zwanzig minus fünf minus drei rechnen wir zuerst zwanzig minus fünf und ziehen dann drei vom Zwischenergebnis ab. Eine einzelne Zahl nach dem Plus reicht dagegen nicht. Die genaue Aufbauregel folgt im nächsten Video.

**Merksatz:** Eine Operation braucht mindestens zwei Operanden.

### 13. Kommentare und ein vollständiges Programm · 5:50

Zwei Semikolons beginnen einen Kommentar. Alles danach bis zum Zeilenende ist eine Notiz für Menschen und wird nicht mitgerechnet. Ein fertiger Ausdruck ist dagegen bereits das ganze Programm. Wenn dahinter noch eine weitere Zahl steht, ist das keine erlaubte Fortsetzung. Wir erwarten genau einen vollständigen Ausdruck.

**Merksatz:** Kommentare erklären; ein zweiter Ausdruck gehört nicht dazu.

### 14. Syntax und Semantik · 6:17

Für diese beiden Fragen gibt es Fachwörter. Syntax fragt: Ist die Eingabe nach unseren Schreibregeln aufgebaut? Semantik fragt: Was bedeutet die gültige Eingabe? Bei Minus, zwei, sieben ist die Syntax korrekt. Die Bedeutung ist die Subtraktion zwei minus sieben. Der Interpreter führt sie aus und liefert minus fünf.

**Merksatz:** Syntax beschreibt die Form, Semantik die Bedeutung.

### 15. Deine kurze Denkpause · 6:46

Prüfe jetzt den Ausdruck auf dem Bildschirm. Außen steht Plus. Links steht eins und rechts die vollständige Rechnung fünf minus zwei. Welche Rechnung musst du zuerst lösen, damit du anschließend den Wert des gesamten Ausdrucks bestimmen kannst? Halte das Video bei Bedarf an und gehe wirklich nur einen Schritt weiter.

**Merksatz:** Erst den inneren Ausdruck, dann den äußeren.

### 16. Auflösung und nächster Schritt · 7:18

Fünf minus zwei ergibt zuerst drei. Danach addieren wir eins und drei. Das Gesamtergebnis ist vier. Du kannst jetzt die Grundformen von Ell Int lesen. Als Nächstes schreiben wir die erlaubten Formen als präzise Regeln auf. Das nennt sich Grammatik. Sie hilft unserem späteren Programm, gültige Eingaben zu erkennen.

**Merksatz:** Operator zuerst lesen und Operanden vollständig erfassen.

## Video-Aufbau

**Einstieg:** Wozu eine eigene Sprache?. Vom geschriebenen Text zum berechneten Ergebnis.

Danach wird jeder neue Begriff am sichtbaren Beispiel eingeführt. Kapitelmarken beziehen sich auf die tatsächlich gerenderte Videodatei.

### 0:03–0:29 · Einstieg: Wozu eine eigene Sprache?

**Ziel dieses Schritts:** Vom geschriebenen Text zum berechneten Ergebnis.

**Auf dem Bild:** Eingabetext: 8 − 3 · Unser Programm verarbeitet die Eingabe · Ergebnis: 5

### 0:29–0:59 · Erklärungsschritt: Was bedeutet L-Int?

**Ziel dieses Schritts:** L-Int ist ein bewusst kleiner Anfang.

**Auf dem Bild:** Lispy = unsere kleine Programmiersprache · L-Int = erste Sprachstufe · Integer = ganze Zahl · Operationen: + und −

### 0:59–1:27 · Erklärungsschritt: Was macht ein Interpreter?

**Ziel dieses Schritts:** Der Interpreter führt die Regeln der Sprache aus.

**Auf dem Bild:** Lispy-Eingabe · Interpreter, in Java geschrieben · Berechneter Wert

### 1:27–1:55 · Erklärungsschritt: Warum steht das Plus vorne?

**Ziel dieses Schritts:** Präfix: Der Operator steht zuerst.

**Auf dem Bild:** Gewohnt: 2 + 5 · Lispy: (+ 2 5) · Ergebnis: 7

### 1:55–2:23 · Erklärungsschritt: Operator und Operanden

**Ziel dieses Schritts:** Operator sagt was; Operanden sagen womit.

**Auf dem Bild:** Operator: + · Erster Operand: 2 · Zweiter Operand: 5 · Klammern begrenzen den gesamten Ausdruck

### 2:23–2:55 · Erklärungsschritt: Ein Ausdruck liefert einen Wert

**Ziel dieses Schritts:** Ein Ausdruck kann eine Zahl oder eine Rechnung sein.

**Auf dem Bild:** 42 → Wert 42 · (+ 2 5) → Wert 7 · Beides sind vollständige Ausdrücke

### 2:55–3:26 · Erklärungsschritt: Subtraktion: Die Reihenfolge zählt

**Ziel dieses Schritts:** Bei Minus darfst du die Operanden nicht vertauschen.

**Auf dem Bild:** (- 8 3) → 8 − 3 = 5 · (- 3 8) → 3 − 8 = −5

### 3:26–3:54 · Erklärungsschritt: Warum null minus fünf?

**Ziel dieses Schritts:** Null minus fünf ergibt minus fünf.

**Auf dem Bild:** Eingabe: (- 0 5) · Rechnung: 0 − 5 · Ergebnis: −5

### 3:54–4:22 · Erklärungsschritt: Schreibweise und Ergebnis unterscheiden

**Ziel dieses Schritts:** Nichtnegative Literale können negative Ergebnisse liefern.

**Auf dem Bild:** -5 → kein gültiges L-Int-Literal · (- 0 5) → gültiger Ausdruck · Ergebnis dieses Ausdrucks: −5

### 4:22–4:51 · Erklärungsschritt: Ein Operand darf eine Rechnung sein

**Ziel dieses Schritts:** Ein vollständiger Ausdruck kann ein Operand sein.

**Auf dem Bild:** (- 10 (+ 3 5)) · Äußerer Operator: − · Operand links: 10 · Operand rechts: (+ 3 5)

### 4:51–5:21 · Erklärungsschritt: Erst die innere Rechnung

**Ziel dieses Schritts:** Zuerst Werte der Teil-Ausdrücke bestimmen.

**Auf dem Bild:** (- 10 (+ 3 5)) · Innere Rechnung: 3 + 5 = 8 · Äußere Rechnung: 10 − 8 = 2

### 5:21–5:50 · Erklärungsschritt: Wie viele Operanden sind erlaubt?

**Ziel dieses Schritts:** Eine Operation braucht mindestens zwei Operanden.

**Auf dem Bild:** (+ 1 2) → erlaubt · (+ 1 2 3) → erlaubt · (+ 1) → nicht erlaubt · (- 20 5 3) → (20 − 5) − 3

### 5:50–6:17 · Erklärungsschritt: Kommentare und ein vollständiges Programm

**Ziel dieses Schritts:** Kommentare erklären; ein zweiter Ausdruck gehört nicht dazu.

**Auf dem Bild:** Kommentar: ab ;; bis zum Zeilenende · Ein Programm: genau ein Ausdruck

### 6:17–6:46 · Erklärungsschritt: Syntax und Semantik

**Ziel dieses Schritts:** Syntax beschreibt die Form, Semantik die Bedeutung.

**Auf dem Bild:** Syntax: Ist (- 2 7) erlaubt? → ja · Semantik: Was bedeutet es? → 2 − 7 · Ergebnis: −5

### 6:46–7:18 · Denkpause: Deine kurze Denkpause

**Ziel dieses Schritts:** Erst den inneren Ausdruck, dann den äußeren.

**Auf dem Bild:** (+ 1 (- 5 2)) · Welcher Teil wird zuerst ausgerechnet? · Welchen Wert hat der gesamte Ausdruck?

**Denkzeit:** 5 Sekunden. Die anschließende Szene zeigt und erklärt die Lösung.

### 7:18–7:48 · Abschluss: Auflösung und nächster Schritt

**Ziel dieses Schritts:** Operator zuerst lesen und Operanden vollständig erfassen.

**Auf dem Bild:** (- 5 2) → 3 · (+ 1 3) → 4 · Nächstes Video: die Grammatik

## Individuelle visuelle Umsetzung

**Thema dieses Videos:** Lispy lesen und L-Int verstehen

Digitale Lerntafel mit warmem Hintergrund `#F5F3EC` und dunkler Schrift `#192C32`. Petrol markiert den aktuellen Verarbeitungsschritt, Orange den aktiven Operanden und Violett Struktur oder Ergebnis. Kurzer Aufbau, danach ein ruhiges Bild zum Verstehen. Der dunkle Untertitelbereich bleibt vom eigentlichen Beispiel getrennt.

Die folgenden Darstellungen sind auf die tatsächlichen Beispiele jeder Szene abgestimmt.

### Szene 1: Wozu eine eigene Sprache?

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- Eingabetext: 8 − 3
- Unser Programm verarbeitet die Eingabe
- Ergebnis: 5

**Ruhender Merksatz:** Vom geschriebenen Text zum berechneten Ergebnis.

### Szene 2: Was bedeutet L-Int?

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- Lispy = unsere kleine Programmiersprache
- L-Int = erste Sprachstufe
- Integer = ganze Zahl
- Operationen: + und −

**Ruhender Merksatz:** L-Int ist ein bewusst kleiner Anfang.

### Szene 3: Was macht ein Interpreter?

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- Lispy-Eingabe
- Interpreter, in Java geschrieben
- Berechneter Wert

**Ruhender Merksatz:** Der Interpreter führt die Regeln der Sprache aus.

### Szene 4: Warum steht das Plus vorne?

Große Rechenzeichen und, wo passend, getrennte Token-Kästchen. Das im Skript ausgewählte Zeichen orange markieren und die Leserichtung eindeutig beibehalten.

**Sichtbare Inhalte:**

- Gewohnt: 2 + 5
- Lispy: (+ 2 5)
- Ergebnis: 7

**Token-Reihe:** `(` · `+` · `2` · `5` · `)`

**Aktive Markierung:** `+` an Position 2.

**Ruhender Merksatz:** Präfix: Der Operator steht zuerst.

### Szene 5: Operator und Operanden

Große Rechenzeichen und, wo passend, getrennte Token-Kästchen. Das im Skript ausgewählte Zeichen orange markieren und die Leserichtung eindeutig beibehalten.

**Sichtbare Inhalte:**

- Operator: +
- Erster Operand: 2
- Zweiter Operand: 5
- Klammern begrenzen den gesamten Ausdruck

**Token-Reihe:** `(` · `+` · `2` · `5` · `)`

**Aktive Markierung:** `2` an Position 3.

**Ruhender Merksatz:** Operator sagt was; Operanden sagen womit.

### Szene 6: Ein Ausdruck liefert einen Wert

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- 42 → Wert 42
- (+ 2 5) → Wert 7
- Beides sind vollständige Ausdrücke

**Ruhender Merksatz:** Ein Ausdruck kann eine Zahl oder eine Rechnung sein.

### Szene 7: Subtraktion: Die Reihenfolge zählt

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- (- 8 3) → 8 − 3 = 5
- (- 3 8) → 3 − 8 = −5

**Ruhender Merksatz:** Bei Minus darfst du die Operanden nicht vertauschen.

### Szene 8: Warum null minus fünf?

Große Rechenzeichen und, wo passend, getrennte Token-Kästchen. Das im Skript ausgewählte Zeichen orange markieren und die Leserichtung eindeutig beibehalten.

**Sichtbare Inhalte:**

- Eingabe: (- 0 5)
- Rechnung: 0 − 5
- Ergebnis: −5

**Token-Reihe:** `(` · `-` · `0` · `5` · `)`

**Aktive Markierung:** `0` an Position 3.

**Ruhender Merksatz:** Null minus fünf ergibt minus fünf.

### Szene 9: Schreibweise und Ergebnis unterscheiden

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- -5 → kein gültiges L-Int-Literal
- (- 0 5) → gültiger Ausdruck
- Ergebnis dieses Ausdrucks: −5

**Ruhender Merksatz:** Nichtnegative Literale können negative Ergebnisse liefern.

### Szene 10: Ein Operand darf eine Rechnung sein

Große Rechenzeichen und, wo passend, getrennte Token-Kästchen. Das im Skript ausgewählte Zeichen orange markieren und die Leserichtung eindeutig beibehalten.

**Sichtbare Inhalte:**

- (- 10 (+ 3 5))
- Äußerer Operator: −
- Operand links: 10
- Operand rechts: (+ 3 5)

**Token-Reihe:** `(` · `-` · `10` · `(` · `+` · `3` · `5` · `)` · `)`

**Aktive Markierung:** `+` an Position 5.

**Ruhender Merksatz:** Ein vollständiger Ausdruck kann ein Operand sein.

### Szene 11: Erst die innere Rechnung

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- (- 10 (+ 3 5))
- Innere Rechnung: 3 + 5 = 8
- Äußere Rechnung: 10 − 8 = 2

**Ruhender Merksatz:** Zuerst Werte der Teil-Ausdrücke bestimmen.

### Szene 12: Wie viele Operanden sind erlaubt?

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- (+ 1 2) → erlaubt
- (+ 1 2 3) → erlaubt
- (+ 1) → nicht erlaubt
- (- 20 5 3) → (20 − 5) − 3

**Ruhender Merksatz:** Eine Operation braucht mindestens zwei Operanden.

### Szene 13: Kommentare und ein vollständiges Programm

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Kommentar: ab ;; bis zum Zeilenende
- Ein Programm: genau ein Ausdruck

**Code-Ausschnitt:**

```text
(+ 2 5) ;; ergibt sieben

(+ 2 5) 3 ;; unerlaubter Rest
```

**Ruhender Merksatz:** Kommentare erklären; ein zweiter Ausdruck gehört nicht dazu.

### Szene 14: Syntax und Semantik

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Syntax: Ist (- 2 7) erlaubt? → ja
- Semantik: Was bedeutet es? → 2 − 7
- Ergebnis: −5

**Ruhender Merksatz:** Syntax beschreibt die Form, Semantik die Bedeutung.

### Szene 15: Deine kurze Denkpause

Eine klar abgegrenzte Denkfrage mit ruhigem Bild und sichtbarer Pausenaufforderung. Die Lösung erst in der folgenden Szene zeigen.

**Sichtbare Inhalte:**

- (+ 1 (- 5 2))
- Welcher Teil wird zuerst ausgerechnet?
- Welchen Wert hat der gesamte Ausdruck?

**Ruhender Merksatz:** Erst den inneren Ausdruck, dann den äußeren.

### Szene 16: Auflösung und nächster Schritt

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- (- 5 2) → 3
- (+ 1 3) → 4
- Nächstes Video: die Grammatik

**Ruhender Merksatz:** Operator zuerst lesen und Operanden vollständig erfassen.
