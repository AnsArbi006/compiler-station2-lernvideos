# Vorlesung 2, Video 8 von 8: Transfer: C-Int in Infixnotation

Termin: **16.11.2026** · Dauer: **7:57** · **16 Kapitel**

## Video-Inhalt

Vollständiger gesprochener Erklärungstext in der Reihenfolge des Videos.

### 1. Eine vertrautere Schreibweise · 0:03

Bisher stand der Operator in L-Int vor seinen Operanden. Jetzt wechseln wir zur kleinen Sprache C-Int. Hier stehen Operatoren zwischen den Zahlen, wie du es vom Rechnen kennst. Sieben minus zwei wird als sieben, Minuszeichen, zwei geschrieben. Wir ändern zunächst die Schreibweise, nicht die Mathematik.

**Merksatz:** Infix bedeutet: Der Operator steht zwischen den Operanden.

### 2. C-Int ist bewusst klein · 0:29

C-Int ist eine kleine C-ähnliche Übungssprache, kein vollständiges C plus plus. Unser aktueller Ausschnitt enthält ganze Zahlen, Plus, Minus und Klammern. Unser Java-Programm liest und berechnet diese Sprache. Die Schreibweise erinnert an C, aber der Interpreter muss deshalb nicht selbst in C geschrieben sein.

**Merksatz:** Sprache der Eingabe und Sprache der Umsetzung sind verschieden.

### 3. Gleiche Bedeutung, anderer Text · 0:56

Die L-Int-Rechnung Minus mit der Summe aus eins und zwei als erstem Operand und drei als zweitem Operand wird in C-Int als geklammerte Summe eins plus zwei, danach minus drei geschrieben. Beide Texte meinen erst die Summe und danach die Subtraktion. Beide dürfen deshalb zum gleichen abstrakten Syntaxbaum führen.

**Merksatz:** Unterschiedliche Syntax kann dieselbe Baumstruktur beschreiben.

### 4. Was wir weiterverwenden können · 1:21

Wenn beide Parser denselben Baumtyp erzeugen, kann der Interpreter weiterarbeiten wie bisher. Er muss nicht wissen, ob der ursprüngliche Operator vorn oder in der Mitte stand. Der Baum hält die Bedeutung bereits fest. Lexer und Parser passen wir an die neue Schreibweise an; die Auswertung von Add- und Sub-Knoten bleibt grundsätzlich dieselbe.

**Merksatz:** Ein gemeinsamer AST verbindet verschiedene Schreibweisen.

### 5. Die neue Grammatik lesen · 1:49

Unsere Regel beginnt bei einem Ausdruck. Ein Ausdruck besteht zunächst aus einem Atom. Danach dürfen beliebig oft Plus oder Minus und ein weiteres Atom folgen. Atom ist hier der Name für einen einfachen Bestandteil: entweder eine Zahl oder einen vollständig geklammerten Ausdruck. Der Stern bedeutet wieder: null oder mehr Wiederholungen.

**Merksatz:** Die Regeln passen jetzt zur Infix-Reihenfolge.

### 6. Mit einer einzelnen Zahl anfangen · 2:18

Die Eingabe zweiundvierzig passt bereits zu dieser Grammatik. ParseExpr ruft zuerst parseAtom auf. ParseAtom erkennt ein Zahlentoken und baut einen Zahlenknoten. Danach folgt kein Plus und kein Minus, also läuft die Wiederholung nullmal. Ganz außen erwarten wir E O F. Eine Rechnung muss deshalb nicht zwingend einen Operator enthalten.

**Merksatz:** Null Wiederholungen erlauben einen einzelnen Zahlenwert.

### 7. Die Operator-Schleife · 2:50

Bei sieben minus zwei liest parseExpr zuerst die sieben. Dann erkennt es Minus, verbraucht das Token und liest die zwei als nächstes Atom. Daraus baut es einen Sub-Knoten. Bei einem Plus würde es entsprechend einen Add-Knoten bauen. Der bisherige Baum ist dabei immer das linke Kind, das neu gelesene Atom das rechte.

**Merksatz:** Die Schleife baut Plus und Minus in Leserichtung.

### 8. Mehrere Minuszeichen richtig lesen · 3:18

Für sieben minus zwei minus eins wiederholt sich der gleiche Schritt. Zuerst entsteht der Baum sieben minus zwei. Danach kommt ein neuer Sub-Knoten hinzu, der den bisherigen Baum links und die eins rechts erhält. Wir rechnen also fünf minus eins und bekommen vier. Die Schleife realisiert genau die Linksfaltung, die wir zuvor kennengelernt haben.

**Merksatz:** Plus und Minus werden hier gleichrangig von links verbunden.

### 9. Klammern führen zurück zum Ausdruck · 3:48

Bei Klammer auf, eins plus zwei, Klammer zu erkennt parseAtom keine Zahl, sondern eine öffnende Klammer. Es verbraucht sie und ruft parseExpr für den Inhalt auf. Danach verlangt es die schließende Klammer und gibt den inneren Baum zurück. Die Klammer wird dadurch zur Struktur, nicht zu einem zusätzlichen Rechenoperator.

**Merksatz:** Klammern steuern die Struktur des zurückgegebenen Baums.

### 10. Negative Ergebnisse sind schon möglich · 4:15

Zwei minus sieben ergibt auch in C-Int minus fünf. Trotzdem erlaubt unsere aktuelle Grammatik noch kein vorangestelltes einzelnes Minus vor einer Zahl. Der Text Minus fünf allein wäre deshalb noch nicht gültig. Ein negatives Rechenergebnis ist etwas anderes als eine Grammatikregel für einen einstelligen Minusoperator. Diese Erweiterung könnten wir später gezielt hinzufügen.

**Merksatz:** Negatives Ergebnis und unärer Minusoperator sind verschieden.

### 11. Kommentare bekommen ein anderes Zeichen · 4:47

Auch die Kommentare passen wir an. In C-Int beginnt ein Zeilenkommentar mit zwei Schrägstrichen. Wie zuvor läuft er bis zum Zeilenende oder bis zum Ende der Eingabe. Unser Lexer benötigt dafür Zeichen-Vorausschau. Zwei Semikolons gehören zur bisherigen Lispy-Schreibweise und sind nicht automatisch der Kommentarstart der neuen Sprache.

**Merksatz:** Die gleiche Idee kann andere Startzeichen haben.

### 12. Die Übung bewusst von Hand umsetzen · 5:15

Für diesen Übungsschritt schreiben wir Lexer und Parser selbst. Ein Parsergenerator ist ein Werkzeug, das solchen Code aus Grammatikregeln erzeugen kann. Dieses Werkzeug nehmen wir hier noch nicht. Gerade die eigene Umsetzung zeigt dir, wie Zeichen-Cursor, Token-Cursor, Methodenaufrufe und Baumaufbau tatsächlich zusammenspielen. Die sichtbaren Helfermethoden sind deshalb Teil des Lernziels.

**Merksatz:** Diese Übung trainiert den handgeschriebenen Verarbeitungspfad.

### 13. Passende Tests für die neue Schreibweise · 5:48

Unsere Tests müssen jetzt echten C-Int-Text verwenden. Für Subtraktion testen wir sieben minus zwei mit dem Ergebnis fünf und zwei minus sieben mit dem Ergebnis minus fünf. Dazu kommen eine einzelne Zahl, Klammern und Kommentare. Eine fehlende Schlussklammer oder zusätzliche Zahl soll weiterhin einen Fehler ergeben. Alte Lispy-Klammerformen passen nicht unverändert hierher.

**Merksatz:** Teste die Syntax, die deine neue Sprache tatsächlich definiert.

### 14. Eine letzte kleine Übersetzung · 6:20

Wir übersetzen noch eine Rechnung. In L-Int steht Minus, dann zehn und dann die geklammerte Summe aus drei und fünf. Wie muss der C-Int-Text aussehen, damit dieselbe Baumstruktur entsteht? Achte darauf, dass die Summe gemeinsam der rechte Operand bleibt. Die Klammern sichern hier genau diese Zusammengehörigkeit.

**Merksatz:** Welche Infix-Schreibweise bewahrt die ursprüngliche Struktur?

### 15. Die Klammer erhält die Bedeutung · 6:53

Richtig ist zehn minus Klammer auf, drei plus fünf, Klammer zu. Zuerst ergibt die Summe acht, danach erhalten wir zwei. Ohne die Klammer würde unsere links faltende Regel zunächst zehn minus drei und danach plus fünf bilden. Das ergäbe zwölf. Gleiche Zahlen und Operatoren reichen also nicht; auch die Gruppierung muss stimmen.

**Merksatz:** Beim Übersetzen muss die Baumstruktur erhalten bleiben.

### 16. Interpreter und nativer Vergleich · 7:22

Zum Vergleich kann ein echtes C-plus-plus-Programm die gleiche Infix-Rechnung ausgeben. Ein C-plus-plus-Compiler übersetzt dieses Programm in eine ausführbare Datei. Unser Java-Interpreter geht einen anderen Weg: Er liest C-Int, baut den Baum und berechnet dessen Wert direkt. Damit hast du den Kern dieses Termins erreicht: vom Zeichen über Token und Grammatik bis zur überprüften Auswertung.

**Merksatz:** Die Ausführungswege unterscheiden sich trotz ähnlicher Rechnung.

## Video-Aufbau

**Einstieg:** Eine vertrautere Schreibweise. Infix bedeutet: Der Operator steht zwischen den Operanden.

Danach wird jeder neue Begriff am sichtbaren Beispiel eingeführt. Kapitelmarken beziehen sich auf die tatsächlich gerenderte Videodatei.

### 0:03–0:29 · Einstieg: Eine vertrautere Schreibweise

**Ziel dieses Schritts:** Infix bedeutet: Der Operator steht zwischen den Operanden.

**Auf dem Bild:** L-Int: (- 7 2) · C-Int: 7 - 2

### 0:29–0:56 · Erklärungsschritt: C-Int ist bewusst klein

**Ziel dieses Schritts:** Sprache der Eingabe und Sprache der Umsetzung sind verschieden.

**Auf dem Bild:** Eingabesprache: kleines C-Int · Umsetzung: unser Java-Programm · Ausschnitt: Zahlen, +, -, Klammern

### 0:56–1:21 · Erklärungsschritt: Gleiche Bedeutung, anderer Text

**Ziel dieses Schritts:** Unterschiedliche Syntax kann dieselbe Baumstruktur beschreiben.

**Auf dem Bild:** L-Int: (- (+ 1 2) 3) · C-Int: (1 + 2) - 3 · beide: Sub(Add(1,2),3)

### 1:21–1:49 · Erklärungsschritt: Was wir weiterverwenden können

**Ziel dieses Schritts:** Ein gemeinsamer AST verbindet verschiedene Schreibweisen.

**Auf dem Bild:** L-Int-Text → L-Int-Parser → AST · C-Int-Text → C-Int-Parser → gleicher AST · gemeinsamer AST → gleicher Interpreter

### 1:49–2:18 · Erklärungsschritt: Die neue Grammatik lesen

**Ziel dieses Schritts:** Die Regeln passen jetzt zur Infix-Reihenfolge.

**Auf dem Bild:** expr: zuerst atom, danach Operator-Atom-Paare · atom: Zahl oder geklammerter Ausdruck

### 2:18–2:50 · Erklärungsschritt: Mit einer einzelnen Zahl anfangen

**Ziel dieses Schritts:** Null Wiederholungen erlauben einen einzelnen Zahlenwert.

**Auf dem Bild:** 42 → parseAtom → IntLiteral(42) · keine weiteren Operatoren → fertig

### 2:50–3:18 · Erklärungsschritt: Die Operator-Schleife

**Ziel dieses Schritts:** Die Schleife baut Plus und Minus in Leserichtung.

**Auf dem Bild:** bisheriger Baum links · neues Atom rechts

### 3:18–3:48 · Erklärungsschritt: Mehrere Minuszeichen richtig lesen

**Ziel dieses Schritts:** Plus und Minus werden hier gleichrangig von links verbunden.

**Auf dem Bild:** 7 - 2 - 1 · (7 - 2) - 1 · 5 - 1 = 4

### 3:48–4:15 · Erklärungsschritt: Klammern führen zurück zum Ausdruck

**Ziel dieses Schritts:** Klammern steuern die Struktur des zurückgegebenen Baums.

**Auf dem Bild:** (1 + 2) → inneren Ausdruck vollständig lesen · danach muss die schließende Klammer folgen

### 4:15–4:47 · Erklärungsschritt: Negative Ergebnisse sind schon möglich

**Ziel dieses Schritts:** Negatives Ergebnis und unärer Minusoperator sind verschieden.

**Auf dem Bild:** erlaubt: 2 - 7 → -5 · noch nicht erlaubt: -5 als eigener Ausdruck

### 4:47–5:15 · Erklärungsschritt: Kommentare bekommen ein anderes Zeichen

**Ziel dieses Schritts:** Die gleiche Idee kann andere Startzeichen haben.

**Auf dem Bild:** C-Int-Kommentar: // · L-Int-Kommentar: ;;

### 5:15–5:48 · Erklärungsschritt: Die Übung bewusst von Hand umsetzen

**Ziel dieses Schritts:** Diese Übung trainiert den handgeschriebenen Verarbeitungspfad.

**Auf dem Bild:** Zeichen selbst erkennen · Regeln in eigene Methoden übersetzen · AST selbst zusammensetzen

### 5:48–6:20 · Erklärungsschritt: Passende Tests für die neue Schreibweise

**Ziel dieses Schritts:** Teste die Syntax, die deine neue Sprache tatsächlich definiert.

**Auf dem Bild:** 7 - 2 → 5 · 2 - 7 → -5 · (1 + 2) - 3 → 0 · (1 + 2 → Fehler

### 6:20–6:53 · Denkpause: Eine letzte kleine Übersetzung

**Ziel dieses Schritts:** Welche Infix-Schreibweise bewahrt die ursprüngliche Struktur?

**Auf dem Bild:** L-Int: (- 10 (+ 3 5)) · A: 10 - (3 + 5) · B: 10 - 3 + 5

**Denkzeit:** 5 Sekunden. Die anschließende Szene zeigt und erklärt die Lösung.

### 6:53–7:22 · Auflösung: Die Klammer erhält die Bedeutung

**Ziel dieses Schritts:** Beim Übersetzen muss die Baumstruktur erhalten bleiben.

**Auf dem Bild:** 10 - (3 + 5) = 2 · (10 - 3) + 5 = 12

### 7:22–7:54 · Abschluss: Interpreter und nativer Vergleich

**Ziel dieses Schritts:** Die Ausführungswege unterscheiden sich trotz ähnlicher Rechnung.

**Auf dem Bild:** C-Int: Text → AST → Wert im Java-Interpreter · C++: Programm → Compiler → ausführbare Datei

## Individuelle visuelle Umsetzung

**Thema dieses Videos:** Transfer: C-Int in Infixnotation

Digitale Lerntafel mit warmem Hintergrund `#F5F3EC` und dunkler Schrift `#192C32`. Petrol markiert den aktuellen Verarbeitungsschritt, Orange den aktiven Operanden und Violett Struktur oder Ergebnis. Kurzer Aufbau, danach ein ruhiges Bild zum Verstehen. Der dunkle Untertitelbereich bleibt vom eigentlichen Beispiel getrennt.

Die folgenden Darstellungen sind auf die tatsächlichen Beispiele jeder Szene abgestimmt.

### Szene 1: Eine vertrautere Schreibweise

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- L-Int: (- 7 2)
- C-Int: 7 - 2

**Ruhender Merksatz:** Infix bedeutet: Der Operator steht zwischen den Operanden.

### Szene 2: C-Int ist bewusst klein

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- Eingabesprache: kleines C-Int
- Umsetzung: unser Java-Programm
- Ausschnitt: Zahlen, +, -, Klammern

**Ruhender Merksatz:** Sprache der Eingabe und Sprache der Umsetzung sind verschieden.

### Szene 3: Gleiche Bedeutung, anderer Text

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- L-Int: (- (+ 1 2) 3)
- C-Int: (1 + 2) - 3
- beide: Sub(Add(1,2),3)

**Ruhender Merksatz:** Unterschiedliche Syntax kann dieselbe Baumstruktur beschreiben.

### Szene 4: Was wir weiterverwenden können

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- L-Int-Text → L-Int-Parser → AST
- C-Int-Text → C-Int-Parser → gleicher AST
- gemeinsamer AST → gleicher Interpreter

**Ruhender Merksatz:** Ein gemeinsamer AST verbindet verschiedene Schreibweisen.

### Szene 5: Die neue Grammatik lesen

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- expr: zuerst atom, danach Operator-Atom-Paare
- atom: Zahl oder geklammerter Ausdruck

**Code-Ausschnitt:**

```text
program ::= expr EOF
expr ::= atom (('+' | '-') atom)*
atom ::= INT | '(' expr ')'
INT ::= [0-9]+
```

**Ruhender Merksatz:** Die Regeln passen jetzt zur Infix-Reihenfolge.

### Szene 6: Mit einer einzelnen Zahl anfangen

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- 42 → parseAtom → IntLiteral(42)
- keine weiteren Operatoren → fertig

**Ruhender Merksatz:** Null Wiederholungen erlauben einen einzelnen Zahlenwert.

### Szene 7: Die Operator-Schleife

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- bisheriger Baum links
- neues Atom rechts

**Code-Ausschnitt:**

```text
Expr result = parseAtom();
while (check(PLUS) || check(MINUS)) {
    TokenKind op = advance().kind();
    Expr right = parseAtom();
    result = makeBinary(op, result, right);
}
return result;
```

**Ruhender Merksatz:** Die Schleife baut Plus und Minus in Leserichtung.

### Szene 8: Mehrere Minuszeichen richtig lesen

Große Rechenzeichen und, wo passend, getrennte Token-Kästchen. Das im Skript ausgewählte Zeichen orange markieren und die Leserichtung eindeutig beibehalten.

**Sichtbare Inhalte:**

- 7 - 2 - 1
- (7 - 2) - 1
- 5 - 1 = 4

**Ruhender Merksatz:** Plus und Minus werden hier gleichrangig von links verbunden.

### Szene 9: Klammern führen zurück zum Ausdruck

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- (1 + 2) → inneren Ausdruck vollständig lesen
- danach muss die schließende Klammer folgen

**Code-Ausschnitt:**

```text
match(LPAREN);
Expr inner = parseExpr();
match(RPAREN);
return inner;
```

**Ruhender Merksatz:** Klammern steuern die Struktur des zurückgegebenen Baums.

### Szene 10: Negative Ergebnisse sind schon möglich

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- erlaubt: 2 - 7 → -5
- noch nicht erlaubt: -5 als eigener Ausdruck

**Ruhender Merksatz:** Negatives Ergebnis und unärer Minusoperator sind verschieden.

### Szene 11: Kommentare bekommen ein anderes Zeichen

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- C-Int-Kommentar: //
- L-Int-Kommentar: ;;

**Code-Ausschnitt:**

```text
// einfache Subtraktion
7 - 2
```

**Ruhender Merksatz:** Die gleiche Idee kann andere Startzeichen haben.

### Szene 12: Die Übung bewusst von Hand umsetzen

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- Zeichen selbst erkennen
- Regeln in eigene Methoden übersetzen
- AST selbst zusammensetzen

**Ruhender Merksatz:** Diese Übung trainiert den handgeschriebenen Verarbeitungspfad.

### Szene 13: Passende Tests für die neue Schreibweise

Eine kleine, gut lesbare Übersicht mit ausgerichteten Einträgen. Werte Schritt für Schritt zeigen; Erläuterungen außerhalb der Daten lassen.

**Sichtbare Inhalte:**

- 7 - 2 → 5
- 2 - 7 → -5
- (1 + 2) - 3 → 0
- (1 + 2 → Fehler

**Ruhender Merksatz:** Teste die Syntax, die deine neue Sprache tatsächlich definiert.

### Szene 14: Eine letzte kleine Übersetzung

Eine klar abgegrenzte Denkfrage mit ruhigem Bild und sichtbarer Pausenaufforderung. Die Lösung erst in der folgenden Szene zeigen.

**Sichtbare Inhalte:**

- L-Int: (- 10 (+ 3 5))
- A: 10 - (3 + 5)
- B: 10 - 3 + 5

**Ruhender Merksatz:** Welche Infix-Schreibweise bewahrt die ursprüngliche Struktur?

### Szene 15: Die Klammer erhält die Bedeutung

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- 10 - (3 + 5) = 2
- (10 - 3) + 5 = 12

**Ruhender Merksatz:** Beim Übersetzen muss die Baumstruktur erhalten bleiben.

### Szene 16: Interpreter und nativer Vergleich

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- C-Int: Text → AST → Wert im Java-Interpreter
- C++: Programm → Compiler → ausführbare Datei

**Ruhender Merksatz:** Die Ausführungswege unterscheiden sich trotz ähnlicher Rechnung.
