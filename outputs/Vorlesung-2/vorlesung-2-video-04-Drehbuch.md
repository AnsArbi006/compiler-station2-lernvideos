# Vorlesung 2, Video 4 von 8: Von Grammatikregeln zu Parsermethoden

Termin: **16.11.2026** · Dauer: **7:19** · **15 Kapitel**

## Video-Inhalt

Vollständiger gesprochener Erklärungstext in der Reihenfolge des Videos.

### 1. Aus Bausteinen wird eine Struktur · 0:03

Der Lexer hat unsere Eingabe in Token zerlegt. Jetzt wollen wir wissen, welche Token zusammengehören. Genau das prüft der Parser. Stell dir vor, die Token sind beschriftete Bausteine. Die Grammatik ist der Bauplan. Der Parser folgt diesem Plan und baut daraus den Ausdrucksbaum für unseren Interpreter.

**Merksatz:** Der Parser erkennt den Aufbau einer Eingabe.

### 2. Grammatik ohne Zauberzeichen · 0:31

Eine Grammatik besteht aus Regeln. Unsere wichtigste Regel heißt eform. Der Name steht hier einfach für einen erlaubten Ausdruck. Ein Ausdruck darf eine ganze Zahl sein oder eine geklammerte Addition oder Subtraktion. Ein solcher Ausdruck kann wiederum andere Ausdrücke enthalten. Deshalb funktionieren auch verschachtelte Rechnungen.

**Merksatz:** Eine Regel beschreibt, welche Formen erlaubt sind.

### 3. Terminal und Nichtterminal · 1:00

Zwei Fachwörter helfen beim Lesen. Ein Terminal ist ein fertiger Baustein wie Plus oder eine öffnende Klammer. Es wird direkt als Token erwartet. Ein Nichtterminal ist dagegen ein Regelname wie eform. Der Parser muss diese Regel weiter bearbeiten, bis er ihre konkreten Token und Unterausdrücke erkannt hat.

**Merksatz:** Token sind fertige Bausteine; Regeln beschreiben ihren Aufbau.

### 4. Eine Regel wird zu einer Methode · 1:28

Bei einem Parser mit rekursivem Abstieg schreiben wir für wichtige Regeln eigene Methoden. Die Regel eform bekommt beispielsweise parseEform. Wenn eine Regel eine andere Regel braucht, ruft ihre Methode die passende andere Methode auf. Rekursiv bedeutet dabei: Bei Verschachtelung kann dieselbe Methode erneut aufgerufen werden, während der äußere Aufruf noch wartet.

**Merksatz:** Regeln werden zu verständlichen Parsermethoden.

### 5. Der Parser hat einen eigenen Cursor · 1:58

Auch der Parser verwendet einen Cursor. Dieser zeigt jetzt aber auf ganze Token, nicht auf einzelne Zeichen. Im Beispiel ist die Zahl zwölf ein einziges Token, obwohl ihr Lexem aus zwei Zeichen besteht. Ein Schritt des Parser-Cursors springt deshalb über die vollständige zwölf hinweg. Der Lexer-Cursor hätte dafür zwei Zeichen bewegt.

**Merksatz:** Der Parser bewegt sich auf der Tokenebene.

### 6. Prüfen und Verbrauchen unterscheiden · 2:26

Peek zeigt das aktuelle Token, ohne weiterzugehen. Check prüft nur seine Art. Advance verbraucht das aktuelle Token und rückt weiter. Match verbindet Prüfung und Verbrauch: Es verlangt eine bestimmte Tokenart und wirft bei einer Abweichung einen Fehler. Diese kleinen Helfer halten die eigentlichen Grammatikmethoden übersichtlich.

**Merksatz:** Ein erwartetes Token darf nicht ungeprüft verschwinden.

### 7. Eine Zahl parsen · 2:55

Beginnen wir mit dem einfachsten Ausdruck: zwölf. ParseAtom verlangt ein I-N-T-Token. Sein Lexem ist noch der Text zwölf. Integer parseInt wandelt diesen Text in einen Java-Zahlenwert um. Daraus entsteht ein IntLiteral-Knoten, also ein Blatt des Ausdrucksbaums. Es wird noch keine größere Rechnung ausgewertet.

**Merksatz:** Der Parser baut einen Zahlenknoten.

### 8. Die passende Alternative wählen · 3:23

ParseEform muss nun entscheiden, welche Form beginnt. Bei einem Zahlentoken nimmt es den Zahlenweg. Bei einer öffnenden Klammer wissen wir zunächst nur: Eine Operation kommt. Um Addition und Subtraktion auseinanderzuhalten, muss die gezeigte Variante noch das direkt folgende Operator-Token ansehen. Die Klammer allein reicht für diese Entscheidung nicht.

**Merksatz:** Gemeinsamer Anfang verlangt zusätzliche Unterscheidung.

### 9. Hier sind es zwei Token Vorausschau · 3:53

Das aktuelle Token ist die öffnende Klammer. Das nächste Token ist das Pluszeichen. Unsere Entscheidung betrachtet damit zwei Token. Das nennen wir Zwei-Token-Lookahead. Diese konkrete Entscheidung arbeitet also nicht mit nur einem Token. Wichtig ist die Einheit: Hier zählt der Parser Token, während der Lexer zuvor einzelne Zeichen vorausgelesen hat.

**Merksatz:** Diese Variante nutzt zwei Token für die Entscheidung.

### 10. Eine andere Struktur ist möglich · 4:23

Wir könnten die gemeinsame öffnende Klammer auch zuerst einmal verbrauchen. Danach steht der Cursor direkt auf dem Operator. Nun genügt an dieser Stelle ein Blick, um Plus und Minus zu unterscheiden. Dieses Herausziehen eines gemeinsamen Anfangs heißt Linksfaktorisierung. Es verändert die Organisation der Entscheidung, nicht die Bedeutung unserer Rechnung.

**Merksatz:** Ein gemeinsamer Anfang kann vor die Auswahl gezogen werden.

### 11. Die Reihenfolge wird zu Aufrufen · 4:52

Eine Additionsregel erwartet zuerst die öffnende Klammer, danach Plus und dann mindestens zwei Ausdrücke. Ganz am Ende muss die schließende Klammer kommen. Diese Reihenfolge erscheint im Code als dieselbe Reihenfolge von Aufrufen. Für feste Token nehmen wir match, für einen Unterausdruck rufen wir parseEform auf.

**Merksatz:** Der Programmablauf folgt der Reihenfolge der Grammatik.

### 12. Das ganze Programm prüfen · 5:18

Die äußere Parse-Methode startet den Token-Cursor bei null und lässt genau einen vollständigen Ausdruck lesen. Danach verlangt sie E O F. Warum? Bei einer fertigen Rechnung mit einer zusätzlichen Zahl dahinter wäre der erste Ausdruck zwar richtig, aber die gesamte Eingabe nicht erlaubt. Die Endprüfung verhindert, dass dieser Rest unbemerkt liegen bleibt.

**Merksatz:** Nach dem vollständigen Ausdruck muss EOF folgen.

### 13. Welcher Cursor bewegt sich? · 5:49

Die Tokenliste enthält öffnende Klammer, Plus, zwölf, drei und schließende Klammer. Der Parser steht auf dem Zahlentoken zwölf und verbraucht genau ein Token. Steht er danach mitten in der zwölf, oder bereits auf der drei? Denke daran, welche Vorarbeit der Lexer schon vollständig erledigt hat.

**Merksatz:** Der Parser verarbeitet fertige Token.

### 14. Die Antwort: ein ganzes Token weiter · 6:20

Der Parser steht danach auf der drei. Die zwölf war bereits ein zusammenhängendes Zahlentoken. Er muss ihre einzelnen Schriftzeichen nicht erneut lesen. Diese klare Trennung ist nützlich: Wenn eine Zahl falsch zerlegt wurde, schauen wir in den Lexer. Wenn ganze Token falsch angeordnet werden, schauen wir in den Parser.

**Merksatz:** Ein Parser-Schritt verbraucht ein vollständiges Token.

### 15. Das Ergebnis ist ein Baum · 6:47

Unser handgeschriebener Parser baut direkt den abstrakten Syntaxbaum, kurz A S T. Abstrakt bedeutet hier: Er behält die wichtige Rechenstruktur und lässt bloße Schreibzeichen wie Klammern weg. Ein zusätzlicher vollständiger Parse Tree ist für diesen Weg nicht nötig. Im nächsten Video verfolgen wir, wie verschachtelte Methodenaufrufe genau diesen Baum zusammensetzen.

**Merksatz:** Der AST hält die bedeutungsvolle Struktur fest.

## Video-Aufbau

**Einstieg:** Aus Bausteinen wird eine Struktur. Der Parser erkennt den Aufbau einer Eingabe.

Danach wird jeder neue Begriff am sichtbaren Beispiel eingeführt. Kapitelmarken beziehen sich auf die tatsächlich gerenderte Videodatei.

### 0:03–0:31 · Einstieg: Aus Bausteinen wird eine Struktur

**Ziel dieses Schritts:** Der Parser erkennt den Aufbau einer Eingabe.

**Auf dem Bild:** Tokenliste → Parser → Ausdrucksbaum · Grammatik = erlaubter Bauplan

### 0:31–1:00 · Erklärungsschritt: Grammatik ohne Zauberzeichen

**Ziel dieses Schritts:** Eine Regel beschreibt, welche Formen erlaubt sind.

**Auf dem Bild:** Ausdruck: eine Zahl · oder: Addition mit Klammern · oder: Subtraktion mit Klammern

### 1:00–1:28 · Erklärungsschritt: Terminal und Nichtterminal

**Ziel dieses Schritts:** Token sind fertige Bausteine; Regeln beschreiben ihren Aufbau.

**Auf dem Bild:** Terminal: PLUS, LPAREN, INT · Nichtterminal: eform, addExpr

### 1:28–1:58 · Erklärungsschritt: Eine Regel wird zu einer Methode

**Ziel dieses Schritts:** Regeln werden zu verständlichen Parsermethoden.

**Auf dem Bild:** eform → parseEform() · atom → parseAtom() · addExpr → parseAddExpr()

### 1:58–2:26 · Erklärungsschritt: Der Parser hat einen eigenen Cursor

**Ziel dieses Schritts:** Der Parser bewegt sich auf der Tokenebene.

**Auf dem Bild:** Lexer: „1“ und „2“ sind zwei Zeichen · Parser: INT „12“ ist ein Token

### 2:26–2:55 · Erklärungsschritt: Prüfen und Verbrauchen unterscheiden

**Ziel dieses Schritts:** Ein erwartetes Token darf nicht ungeprüft verschwinden.

**Auf dem Bild:** peek → aktuelles Token ansehen · check → Art prüfen, Cursor bleibt · advance → ein Token verbrauchen · match → erwartete Art prüfen und verbrauchen

### 2:55–3:23 · Erklärungsschritt: Eine Zahl parsen

**Ziel dieses Schritts:** Der Parser baut einen Zahlenknoten.

**Auf dem Bild:** INT „12“ → Zahlenwert 12 · Zahlenwert → IntLiteral(12)

### 3:23–3:53 · Erklärungsschritt: Die passende Alternative wählen

**Ziel dieses Schritts:** Gemeinsamer Anfang verlangt zusätzliche Unterscheidung.

**Auf dem Bild:** INT → Zahlenweg · LPAREN, PLUS → Additionsweg · LPAREN, MINUS → Subtraktionsweg

### 3:53–4:23 · Erklärungsschritt: Hier sind es zwei Token Vorausschau

**Ziel dieses Schritts:** Diese Variante nutzt zwei Token für die Entscheidung.

**Auf dem Bild:** peek(0): LPAREN · peek(1): PLUS · Entscheidung: parseAddExpr()

### 4:23–4:52 · Erklärungsschritt: Eine andere Struktur ist möglich

**Ziel dieses Schritts:** Ein gemeinsamer Anfang kann vor die Auswahl gezogen werden.

**Auf dem Bild:** vorher: „( +“ oder „( -“ unterscheiden · nach „(“: nur noch „+“ oder „-“ unterscheiden

### 4:52–5:18 · Erklärungsschritt: Die Reihenfolge wird zu Aufrufen

**Ziel dieses Schritts:** Der Programmablauf folgt der Reihenfolge der Grammatik.

**Auf dem Bild:** feste Token → match · Unterausdruck → parseEform

### 5:18–5:49 · Erklärungsschritt: Das ganze Programm prüfen

**Ziel dieses Schritts:** Nach dem vollständigen Ausdruck muss EOF folgen.

**Auf dem Bild:** (+ 1 2) 9 · erster Ausdruck gültig, zusätzliche 9 unerlaubt

### 5:49–6:20 · Denkpause: Welcher Cursor bewegt sich?

**Ziel dieses Schritts:** Der Parser verarbeitet fertige Token.

**Auf dem Bild:** Token: ( | + | 12 | 3 | ) | EOF · Parser steht auf INT „12“ · Ein advance(): Wo steht er danach?

**Denkzeit:** 5 Sekunden. Die anschließende Szene zeigt und erklärt die Lösung.

### 6:20–6:47 · Auflösung: Die Antwort: ein ganzes Token weiter

**Ziel dieses Schritts:** Ein Parser-Schritt verbraucht ein vollständiges Token.

**Auf dem Bild:** vorher: INT „12“ · nach einem Schritt: INT „3“

### 6:47–7:16 · Abschluss: Das Ergebnis ist ein Baum

**Ziel dieses Schritts:** Der AST hält die bedeutungsvolle Struktur fest.

**Auf dem Bild:** (+ 12 3) wird zu Add mit zwei Kindern · Klammern steuern den Aufbau, sind aber keine Kinder.

## Individuelle visuelle Umsetzung

**Thema dieses Videos:** Von Grammatikregeln zu Parsermethoden

Digitale Lerntafel mit warmem Hintergrund `#F5F3EC` und dunkler Schrift `#192C32`. Petrol markiert den aktuellen Verarbeitungsschritt, Orange den aktiven Operanden und Violett Struktur oder Ergebnis. Kurzer Aufbau, danach ein ruhiges Bild zum Verstehen. Der dunkle Untertitelbereich bleibt vom eigentlichen Beispiel getrennt.

Die folgenden Darstellungen sind auf die tatsächlichen Beispiele jeder Szene abgestimmt.

### Szene 1: Aus Bausteinen wird eine Struktur

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- Tokenliste → Parser → Ausdrucksbaum
- Grammatik = erlaubter Bauplan

**Ruhender Merksatz:** Der Parser erkennt den Aufbau einer Eingabe.

### Szene 2: Grammatik ohne Zauberzeichen

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- Ausdruck: eine Zahl
- oder: Addition mit Klammern
- oder: Subtraktion mit Klammern

**Ruhender Merksatz:** Eine Regel beschreibt, welche Formen erlaubt sind.

### Szene 3: Terminal und Nichtterminal

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Terminal: PLUS, LPAREN, INT
- Nichtterminal: eform, addExpr

**Ruhender Merksatz:** Token sind fertige Bausteine; Regeln beschreiben ihren Aufbau.

### Szene 4: Eine Regel wird zu einer Methode

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- eform → parseEform()
- atom → parseAtom()
- addExpr → parseAddExpr()

**Ruhender Merksatz:** Regeln werden zu verständlichen Parsermethoden.

### Szene 5: Der Parser hat einen eigenen Cursor

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Lexer: „1“ und „2“ sind zwei Zeichen
- Parser: INT „12“ ist ein Token

**Token-Reihe:** `(` · `+` · `12` · `3` · `)` · `EOF`

**Aktive Markierung:** `12` an Position 3.

**Ruhender Merksatz:** Der Parser bewegt sich auf der Tokenebene.

### Szene 6: Prüfen und Verbrauchen unterscheiden

Eine kleine, gut lesbare Übersicht mit ausgerichteten Einträgen. Werte Schritt für Schritt zeigen; Erläuterungen außerhalb der Daten lassen.

**Sichtbare Inhalte:**

- peek → aktuelles Token ansehen
- check → Art prüfen, Cursor bleibt
- advance → ein Token verbrauchen
- match → erwartete Art prüfen und verbrauchen

**Ruhender Merksatz:** Ein erwartetes Token darf nicht ungeprüft verschwinden.

### Szene 7: Eine Zahl parsen

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- INT „12“ → Zahlenwert 12
- Zahlenwert → IntLiteral(12)

**Code-Ausschnitt:**

```text
Token number = match(INT);
int value = Integer.parseInt(number.lexeme());
return new IntLiteral(value);
```

**Ruhender Merksatz:** Der Parser baut einen Zahlenknoten.

### Szene 8: Die passende Alternative wählen

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- INT → Zahlenweg
- LPAREN, PLUS → Additionsweg
- LPAREN, MINUS → Subtraktionsweg

**Ruhender Merksatz:** Gemeinsamer Anfang verlangt zusätzliche Unterscheidung.

### Szene 9: Hier sind es zwei Token Vorausschau

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- peek(0): LPAREN
- peek(1): PLUS
- Entscheidung: parseAddExpr()

**Token-Reihe:** `(` · `+` · `12` · `3` · `)` · `EOF`

**Aktive Markierung:** `+` an Position 2.

**Ruhender Merksatz:** Diese Variante nutzt zwei Token für die Entscheidung.

### Szene 10: Eine andere Struktur ist möglich

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- vorher: „( +“ oder „( -“ unterscheiden
- nach „(“: nur noch „+“ oder „-“ unterscheiden

**Ruhender Merksatz:** Ein gemeinsamer Anfang kann vor die Auswahl gezogen werden.

### Szene 11: Die Reihenfolge wird zu Aufrufen

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- feste Token → match
- Unterausdruck → parseEform

**Code-Ausschnitt:**

```text
match(LPAREN);
match(PLUS);
Expr first = parseEform();
Expr second = parseEform();
// weitere Operanden folgen bei Bedarf
match(RPAREN);
```

**Ruhender Merksatz:** Der Programmablauf folgt der Reihenfolge der Grammatik.

### Szene 12: Das ganze Programm prüfen

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- (+ 1 2) 9
- erster Ausdruck gültig, zusätzliche 9 unerlaubt

**Code-Ausschnitt:**

```text
current = 0;
Expr expression = parseEform();
match(EOF);
return expression;
```

**Ruhender Merksatz:** Nach dem vollständigen Ausdruck muss EOF folgen.

### Szene 13: Welcher Cursor bewegt sich?

Eine klar abgegrenzte Denkfrage mit ruhigem Bild und sichtbarer Pausenaufforderung. Die Lösung erst in der folgenden Szene zeigen.

**Sichtbare Inhalte:**

- Token: ( | + | 12 | 3 | ) | EOF
- Parser steht auf INT „12“
- Ein advance(): Wo steht er danach?

**Token-Reihe:** `(` · `+` · `12` · `3` · `)` · `EOF`

**Aktive Markierung:** `12` an Position 3.

**Ruhender Merksatz:** Der Parser verarbeitet fertige Token.

### Szene 14: Die Antwort: ein ganzes Token weiter

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- vorher: INT „12“
- nach einem Schritt: INT „3“

**Token-Reihe:** `(` · `+` · `12` · `3` · `)` · `EOF`

**Aktive Markierung:** `3` an Position 4.

**Ruhender Merksatz:** Ein Parser-Schritt verbraucht ein vollständiges Token.

### Szene 15: Das Ergebnis ist ein Baum

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- (+ 12 3) wird zu Add mit zwei Kindern
- Klammern steuern den Aufbau, sind aber keine Kinder.

**Baumstruktur:**

```text
Add
├─ Int 12
└─ Int 3
```

**Ruhender Merksatz:** Der AST hält die bedeutungsvolle Struktur fest.
