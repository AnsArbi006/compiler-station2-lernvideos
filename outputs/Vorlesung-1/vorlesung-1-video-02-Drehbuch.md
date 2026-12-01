# Vorlesung 1, Video 2 von 6: Konkrete Grammatik sicher lesen

Termin: **09.11.2026** · Dauer: **7:52** · **16 Kapitel**

## Video-Inhalt

Vollständiger gesprochener Erklärungstext in der Reihenfolge des Videos.

### 1. Warum brauchen wir eine Grammatik? · 0:03

Du kannst inzwischen Plus, eins, zwei lesen. Aber unser Programm muss auch erkennen, dass Plus mit nur einer Zahl nicht erlaubt ist. Dafür brauchen wir Regeln, die keine Vermutungen erfordern. Eine Grammatik ist genau so eine Sammlung von Aufbauregeln. Sie beschreibt, wie gültige Eingaben zusammengesetzt werden.

**Merksatz:** Eine Grammatik beschreibt die erlaubte Form.

### 2. Unsere erste Regel · 0:31

Wir beginnen mit einer kleinen Regel. Links steht der Name einer Struktur, rechts steht ihr erlaubter Aufbau. Die Zeichen mit den zwei Doppelpunkten und dem Gleichheitszeichen liest du als besteht aus. Eform ist hier nur ein Name für Ausdrucksform. Dieser Name wird nicht in ein Lispy Programm hineingeschrieben.

**Merksatz:** Regeln beschreiben die Eingabe; sie sind nicht die Eingabe.

### 3. Token statt einzelner Zeichen · 0:57

Bevor ein Parser mit der Grammatik arbeitet, werden Zeichen in kleine Einheiten zerlegt. Diese Einheiten heißen Token. Die Zahl zweiundvierzig besteht aus zwei Zeichen, wird aber als ein Zahlen-Token behandelt. Die Tokenart heißt im Skript Int. Der tatsächlich geschriebene Text, hier zweiundvierzig, heißt Lexem. Mehr Details kommen später.

**Merksatz:** Tokenart benennt die Sorte; Lexem ist der konkrete Text.

### 4. Welche Zahltexte sind erlaubt? · 1:27

Die Zahlenschreibweise wird mit der gezeigten Regel beschrieben. Null bis neun bedeutet: Wähle eine Ziffer aus diesem Bereich. Das Plus dahinter bedeutet: mindestens einmal, gegebenenfalls öfter. Damit passen sieben, zweiundvierzig und tausend. Ein Minuszeichen vor der Zahl passt nicht dazu. Hier werden nur Ziffern zugelassen.

**Merksatz:** INT besteht aus mindestens einer Ziffer.

### 5. Terminal und Nichtterminal · 1:57

Ein Terminal ist ein Baustein, den wir beim Prüfen direkt als Token wiederfinden, etwa eine öffnende Klammer oder ein Zahlen-Token. Ein Nichtterminal ist ein Name für eine zusammengesetzte Struktur, die wir nach Regeln weiter auflösen. Eform ist ein solches Nichtterminal. Es kann für verschiedene vollständige Ausdrücke stehen.

**Merksatz:** Terminale passen zu Token; Nichtterminale zu Strukturen.

### 6. Drei Möglichkeiten für einen Ausdruck · 2:25

Jetzt siehst du die drei Alternativen. Eine Ausdrucksform kann eine Addition sein, eine Subtraktion oder einfach eine Zahl. Der senkrechte Strich bedeutet oder. Du wählst also eine Möglichkeit aus. Nicht alle Zeilen müssen hintereinander in der Eingabe vorkommen. Jede Alternative ist ein eigener erlaubter Aufbau.

**Merksatz:** Ein Ausdruck wählt genau eine passende Alternative.

### 7. Das Plus hat zwei verschiedene Aufgaben · 2:53

In der Additionsregel erscheinen zwei Pluszeichen mit unterschiedlichen Aufgaben. Das Plus in Anführungszeichen verlangt ein echtes Pluszeichen in der Eingabe. Das Plus direkt hinter eform ist dagegen eine Anweisung in unserer Beschreibung: Wiederhole diese Struktur mindestens einmal. Dieses Wiederholungszeichen wird nicht als zusätzliches Plus in die Eingabe geschrieben.

**Merksatz:** Anführungszeichen unterscheiden Zeichen von Beschreibung.

### 8. Warum mindestens zwei Operanden? · 3:23

Zähle die vorgeschriebenen Ausdrucksformen. Das erste eform liefert genau einen Operanden. Dahinter steht eform plus. Dieser zweite Teil liefert mindestens einen weiteren Operanden. Eins plus mindestens eins ergibt mindestens zwei. Deshalb ist nur eine Zahl nach dem Operator zu wenig. Drei oder vier Zahlen sind dagegen möglich.

**Merksatz:** Ein fester Operand plus mindestens ein weiterer.

### 9. Die Regel mit zwei Zahlen füllen · 3:54

Wir setzen die Additionsregel jetzt konkret um. Die öffnende Klammer und das Plus sind fest vorgegeben. Für das erste eform wählen wir die Zahlenalternative mit eins. Für die Wiederholung wählen wir genau ein weiteres eform, diesmal die Zahl zwei. Danach schließen wir die Klammer. So entsteht Plus, eins, zwei.

**Merksatz:** Jeder Platzhalter wird durch eine erlaubte Form ersetzt.

### 10. Noch eine Zahl hinzufügen · 4:23

Bei drei Zahlen ändern wir nicht die ganze Grammatik. Wir nutzen nur die vorhandene Wiederholung öfter. Das erste eform bleibt die Eins. Eform plus liefert jetzt zwei weitere Ausdrucksformen, nämlich zwei und drei. Die Regel erlaubt das bereits. Genau dafür ist die Wiederholung in der Beschreibung praktisch.

**Merksatz:** Die Wiederholung kann mehrere weitere Operanden liefern.

### 11. Rekursion heißt: dieselbe Regel wieder benutzen · 4:51

Ein eform muss keine einzelne Zahl werden. Es darf wieder die vollständige Additions- oder Subtraktionsregel verwenden. Das nennt man Rekursion: Eine Struktur kann kleinere Strukturen derselben Art enthalten. So entsteht ein Ausdruck im Ausdruck. Die inneren Klammern markieren, wo diese kleinere Einheit anfängt und aufhört.

**Merksatz:** Rekursion erlaubt verschachtelte Ausdrücke.

### 12. Was ist EOF? · 5:20

Die Startregel heißt lint. Sie verlangt einen Ausdruck und danach E O F. Diese Abkürzung steht für Ende der Eingabe. Es handelt sich um eine künstliche Markierung, die unser Werkzeug bereitstellt. Du tippst die Buchstaben nicht selbst ans Programmende. Die Regel verlangt damit: Nach dem Ausdruck darf nichts mehr kommen.

**Merksatz:** Die Startregel verlangt genau einen vollständigen Ausdruck.

### 13. Warum der Rest wichtig ist · 5:48

Betrachte Plus, eins, zwei, und danach noch eine Drei. Die erste Klammergruppe ist für sich korrekt. Wenn der Prüfer dort einfach aufhört, übersieht er die zusätzliche Zahl. Die Forderung nach dem Eingabeende verhindert das. An der Stelle des erwarteten Endes findet er die Drei und meldet einen Syntaxfehler.

**Merksatz:** Ein gültiger Anfang reicht nicht für ein gültiges Programm.

### 14. Wo bleiben Leerzeichen und Kommentare? · 6:16

Leerzeichen helfen uns, die Schreibweise zu lesen. Kommentare erklären sie für Menschen. In unserer Verarbeitung werden beide vor der eigentlichen Grammatikprüfung übersprungen. Die Grammatik arbeitet dann mit den wichtigen Token. Deshalb muss nach einem Kommentar nicht plötzlich ein zusätzlicher Rechenknoten entstehen. Der Kommentar verändert den Recheninhalt nicht.

**Merksatz:** Lesbarkeit im Text erzeugt keine zusätzliche Rechnung.

### 15. Deine Grammatikprüfung · 6:47

Jetzt prüfst du zwei Eingaben. Die erste enthält eine Subtraktion mit drei Zahlen. Die zweite enthält eine Addition mit nur einer Zahl. Welche Eingabe passt zur Regel mit einem eform und mindestens einem weiteren eform? Denke nur an die Form. Du musst noch keinen Zahlenwert berechnen.

**Merksatz:** Zähle vollständige Operanden, nicht bloß Zeichen.

### 16. Auflösung: Regeln statt Bauchgefühl · 7:20

Die Eingabe A ist gültig. Ein erster Operand und zwei weitere erfüllen die Mindestanzahl. Die Eingabe B ist ungültig, weil der zweite Operand fehlt. Du kannst jetzt die Grammatik lesen und Entscheidungen begründen. Im nächsten Video halten wir die erkannte Struktur als Baum fest und vereinfachen sie für die weitere Verarbeitung.

**Merksatz:** Grammatikregeln begründen, warum eine Form erlaubt ist.

## Video-Aufbau

**Einstieg:** Warum brauchen wir eine Grammatik?. Eine Grammatik beschreibt die erlaubte Form.

Danach wird jeder neue Begriff am sichtbaren Beispiel eingeführt. Kapitelmarken beziehen sich auf die tatsächlich gerenderte Videodatei.

### 0:03–0:31 · Einstieg: Warum brauchen wir eine Grammatik?

**Ziel dieses Schritts:** Eine Grammatik beschreibt die erlaubte Form.

**Auf dem Bild:** (+ 1 2) → gültig · (+ 1) → ungültig · Grammatik = genaue Aufbauregeln

### 0:31–0:57 · Erklärungsschritt: Unsere erste Regel

**Ziel dieses Schritts:** Regeln beschreiben die Eingabe; sie sind nicht die Eingabe.

**Auf dem Bild:** Links: Name einer Struktur · ::= bedeutet hier: besteht aus · eform = Ausdrucksform

### 0:57–1:27 · Erklärungsschritt: Token statt einzelner Zeichen

**Ziel dieses Schritts:** Tokenart benennt die Sorte; Lexem ist der konkrete Text.

**Auf dem Bild:** Zeichen: 4 und 2 · Ein Token der Art INT · Lexem: "42"

### 1:27–1:57 · Erklärungsschritt: Welche Zahltexte sind erlaubt?

**Ziel dieses Schritts:** INT besteht aus mindestens einer Ziffer.

**Auf dem Bild:** [0-9] → eine Ziffer · + → mindestens einmal · 42 → zwei passende Ziffern · -5 → enthält ein unerlaubtes Minus

### 1:57–2:25 · Erklärungsschritt: Terminal und Nichtterminal

**Ziel dieses Schritts:** Terminale passen zu Token; Nichtterminale zu Strukturen.

**Auf dem Bild:** Terminal: Klammer, Operator, INT-Token · Nichtterminal: eform · eform wird durch Regeln weiter beschrieben

### 2:25–2:53 · Erklärungsschritt: Drei Möglichkeiten für einen Ausdruck

**Ziel dieses Schritts:** Ein Ausdruck wählt genau eine passende Alternative.

**Auf dem Bild:** | bedeutet: oder · Alternative 1: Addition · Alternative 2: Subtraktion · Alternative 3: Zahl

### 2:53–3:23 · Erklärungsschritt: Das Plus hat zwei verschiedene Aufgaben

**Ziel dieses Schritts:** Anführungszeichen unterscheiden Zeichen von Beschreibung.

**Auf dem Bild:** '+' → echtes Plus im Programm · eform+ → eine oder mehrere Ausdrucksformen

### 3:23–3:54 · Erklärungsschritt: Warum mindestens zwei Operanden?

**Ziel dieses Schritts:** Ein fester Operand plus mindestens ein weiterer.

**Auf dem Bild:** eform → erster Operand · eform+ → mindestens ein weiterer Operand · Insgesamt: mindestens 2 Operanden

### 3:54–4:23 · Erklärungsschritt: Die Regel mit zwei Zahlen füllen

**Ziel dieses Schritts:** Jeder Platzhalter wird durch eine erlaubte Form ersetzt.

**Auf dem Bild:** '(' '+' eform eform+ ')' · Erstes eform → INT mit Lexem 1 · Wiederholung → INT mit Lexem 2 · Fertige Eingabe: (+ 1 2)

### 4:23–4:51 · Erklärungsschritt: Noch eine Zahl hinzufügen

**Ziel dieses Schritts:** Die Wiederholung kann mehrere weitere Operanden liefern.

**Auf dem Bild:** Erster Operand: 1 · Weitere Operanden: 2 und 3 · Ergebnis der Ableitung: (+ 1 2 3)

### 4:51–5:20 · Erklärungsschritt: Rekursion heißt: dieselbe Regel wieder benutzen

**Ziel dieses Schritts:** Rekursion erlaubt verschachtelte Ausdrücke.

**Auf dem Bild:** (+ 1 (- 5 2)) · Äußeres eform: Addition · Rechtes eform: vollständige Subtraktion

### 5:20–5:48 · Erklärungsschritt: Was ist EOF?

**Ziel dieses Schritts:** Die Startregel verlangt genau einen vollständigen Ausdruck.

**Auf dem Bild:** lint = Startregel · EOF = Ende der Eingabe · EOF wird nicht selbst eingetippt

### 5:48–6:16 · Erklärungsschritt: Warum der Rest wichtig ist

**Ziel dieses Schritts:** Ein gültiger Anfang reicht nicht für ein gültiges Programm.

**Auf dem Bild:** (+ 1 2) 3 · Erster Ausdruck: korrekt · Erwartet: EOF · Gefunden: weiteres INT-Token

### 6:16–6:47 · Erklärungsschritt: Wo bleiben Leerzeichen und Kommentare?

**Ziel dieses Schritts:** Lesbarkeit im Text erzeugt keine zusätzliche Rechnung.

**Auf dem Bild:** Whitespace wird übersprungen · Kommentare werden übersprungen · Übrig bleiben die wichtigen Token

### 6:47–7:20 · Denkpause: Deine Grammatikprüfung

**Ziel dieses Schritts:** Zähle vollständige Operanden, nicht bloß Zeichen.

**Auf dem Bild:** A: (- 9 2 1) · B: (+ 4) · Welche Eingabe passt zur Grammatik?

**Denkzeit:** 5 Sekunden. Die anschließende Szene zeigt und erklärt die Lösung.

### 7:20–7:49 · Abschluss: Auflösung: Regeln statt Bauchgefühl

**Ziel dieses Schritts:** Grammatikregeln begründen, warum eine Form erlaubt ist.

**Auf dem Bild:** A: 3 Operanden → gültig · B: 1 Operand → ungültig · Nächster Schritt: Struktur als Baum

## Individuelle visuelle Umsetzung

**Thema dieses Videos:** Konkrete Grammatik sicher lesen

Digitale Lerntafel mit warmem Hintergrund `#F5F3EC` und dunkler Schrift `#192C32`. Petrol markiert den aktuellen Verarbeitungsschritt, Orange den aktiven Operanden und Violett Struktur oder Ergebnis. Kurzer Aufbau, danach ein ruhiges Bild zum Verstehen. Der dunkle Untertitelbereich bleibt vom eigentlichen Beispiel getrennt.

Die folgenden Darstellungen sind auf die tatsächlichen Beispiele jeder Szene abgestimmt.

### Szene 1: Warum brauchen wir eine Grammatik?

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- (+ 1 2) → gültig
- (+ 1) → ungültig
- Grammatik = genaue Aufbauregeln

**Ruhender Merksatz:** Eine Grammatik beschreibt die erlaubte Form.

### Szene 2: Unsere erste Regel

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Links: Name einer Struktur
- ::= bedeutet hier: besteht aus
- eform = Ausdrucksform

**Code-Ausschnitt:**

```text
eform ::= INT
```

**Ruhender Merksatz:** Regeln beschreiben die Eingabe; sie sind nicht die Eingabe.

### Szene 3: Token statt einzelner Zeichen

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- Zeichen: 4 und 2
- Ein Token der Art INT
- Lexem: "42"

**Ruhender Merksatz:** Tokenart benennt die Sorte; Lexem ist der konkrete Text.

### Szene 4: Welche Zahltexte sind erlaubt?

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- [0-9] → eine Ziffer
- + → mindestens einmal
- 42 → zwei passende Ziffern
- -5 → enthält ein unerlaubtes Minus

**Code-Ausschnitt:**

```text
INT ::= [0-9]+
```

**Ruhender Merksatz:** INT besteht aus mindestens einer Ziffer.

### Szene 5: Terminal und Nichtterminal

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Terminal: Klammer, Operator, INT-Token
- Nichtterminal: eform
- eform wird durch Regeln weiter beschrieben

**Ruhender Merksatz:** Terminale passen zu Token; Nichtterminale zu Strukturen.

### Szene 6: Drei Möglichkeiten für einen Ausdruck

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- | bedeutet: oder
- Alternative 1: Addition
- Alternative 2: Subtraktion
- Alternative 3: Zahl

**Code-Ausschnitt:**

```text
eform ::= '(' '+' eform eform+ ')'
        | '(' '-' eform eform+ ')'
        | INT
```

**Ruhender Merksatz:** Ein Ausdruck wählt genau eine passende Alternative.

### Szene 7: Das Plus hat zwei verschiedene Aufgaben

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- '+' → echtes Plus im Programm
- eform+ → eine oder mehrere Ausdrucksformen

**Code-Ausschnitt:**

```text
'(' '+' eform eform+ ')'
```

**Ruhender Merksatz:** Anführungszeichen unterscheiden Zeichen von Beschreibung.

### Szene 8: Warum mindestens zwei Operanden?

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- eform → erster Operand
- eform+ → mindestens ein weiterer Operand
- Insgesamt: mindestens 2 Operanden

**Ruhender Merksatz:** Ein fester Operand plus mindestens ein weiterer.

### Szene 9: Die Regel mit zwei Zahlen füllen

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- '(' '+' eform eform+ ')'
- Erstes eform → INT mit Lexem 1
- Wiederholung → INT mit Lexem 2
- Fertige Eingabe: (+ 1 2)

**Ruhender Merksatz:** Jeder Platzhalter wird durch eine erlaubte Form ersetzt.

### Szene 10: Noch eine Zahl hinzufügen

Große Rechenzeichen und, wo passend, getrennte Token-Kästchen. Das im Skript ausgewählte Zeichen orange markieren und die Leserichtung eindeutig beibehalten.

**Sichtbare Inhalte:**

- Erster Operand: 1
- Weitere Operanden: 2 und 3
- Ergebnis der Ableitung: (+ 1 2 3)

**Token-Reihe:** `(` · `+` · `1` · `2` · `3` · `)`

**Aktive Markierung:** `3` an Position 5.

**Ruhender Merksatz:** Die Wiederholung kann mehrere weitere Operanden liefern.

### Szene 11: Rekursion heißt: dieselbe Regel wieder benutzen

Große Rechenzeichen und, wo passend, getrennte Token-Kästchen. Das im Skript ausgewählte Zeichen orange markieren und die Leserichtung eindeutig beibehalten.

**Sichtbare Inhalte:**

- (+ 1 (- 5 2))
- Äußeres eform: Addition
- Rechtes eform: vollständige Subtraktion

**Token-Reihe:** `(` · `+` · `1` · `(` · `-` · `5` · `2` · `)` · `)`

**Aktive Markierung:** `-` an Position 5.

**Ruhender Merksatz:** Rekursion erlaubt verschachtelte Ausdrücke.

### Szene 12: Was ist EOF?

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- lint = Startregel
- EOF = Ende der Eingabe
- EOF wird nicht selbst eingetippt

**Code-Ausschnitt:**

```text
lint ::= eform EOF
```

**Ruhender Merksatz:** Die Startregel verlangt genau einen vollständigen Ausdruck.

### Szene 13: Warum der Rest wichtig ist

Große Rechenzeichen und, wo passend, getrennte Token-Kästchen. Das im Skript ausgewählte Zeichen orange markieren und die Leserichtung eindeutig beibehalten.

**Sichtbare Inhalte:**

- (+ 1 2) 3
- Erster Ausdruck: korrekt
- Erwartet: EOF
- Gefunden: weiteres INT-Token

**Token-Reihe:** `(` · `+` · `1` · `2` · `)` · `3` · `EOF`

**Aktive Markierung:** `3` an Position 6.

**Ruhender Merksatz:** Ein gültiger Anfang reicht nicht für ein gültiges Programm.

### Szene 14: Wo bleiben Leerzeichen und Kommentare?

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Whitespace wird übersprungen
- Kommentare werden übersprungen
- Übrig bleiben die wichtigen Token

**Code-Ausschnitt:**

```text
(+ 1 2) ;; eine Addition
Token: (  +  INT  INT  )  EOF
```

**Ruhender Merksatz:** Lesbarkeit im Text erzeugt keine zusätzliche Rechnung.

### Szene 15: Deine Grammatikprüfung

Eine klar abgegrenzte Denkfrage mit ruhigem Bild und sichtbarer Pausenaufforderung. Die Lösung erst in der folgenden Szene zeigen.

**Sichtbare Inhalte:**

- A: (- 9 2 1)
- B: (+ 4)
- Welche Eingabe passt zur Grammatik?

**Ruhender Merksatz:** Zähle vollständige Operanden, nicht bloß Zeichen.

### Szene 16: Auflösung: Regeln statt Bauchgefühl

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- A: 3 Operanden → gültig
- B: 1 Operand → ungültig
- Nächster Schritt: Struktur als Baum

**Ruhender Merksatz:** Grammatikregeln begründen, warum eine Form erlaubt ist.
