# Vorlesung 3, Video 9 von 9: Visitor-Fallen und die vollständige C-Expr-Pipeline

Termin: **23.11.2026** · Dauer: **8:18** · **16 Kapitel**

## Video-Inhalt

Vollständiger gesprochener Erklärungstext in der Reihenfolge des Videos.

### 1. Wenn der Baum plötzlich fehlt · 0:03

Manchmal erkennt der Parser eine Eingabe, aber unser AST-Builder liefert keinen Baum zurück. Eine häufige Ursache liegt im Standardverhalten der Visitor-Basisklasse. Wir klären heute, was dieses Verhalten macht, wie wir Startregeln und Klammern richtig behandeln und wie die ganze Verarbeitung bis zum berechneten Wert zusammenpasst.

**Merksatz:** Ein erkannter Parse-Tree garantiert noch keinen zurückgegebenen AST.

### 2. Was die Standardmethode macht · 0:29

Wenn wir eine generierte Besuchsmethode nicht überschreiben, ruft sie normalerweise visitChildren auf. Diese Standardstrategie besucht nacheinander alle Kinder des aktuellen Knotens. In der unveränderten ANTLR-Basisklasse ersetzt jedes nächste Kindergebnis das bisherige Ergebnis. Am Ende bleibt daher das Ergebnis des letzten Kindes. Das ist keine automatische Kombination zu einem Rechenbaum.

**Merksatz:** Die Standardkombination behält das letzte Kindergebnis.

### 3. Ein Token liefert standardmäßig null · 1:01

Ein Terminal ist ein Blatt, das direkt für ein Token steht, zum Beispiel eine schließende Klammer oder das Eingabeende. Ein normaler Terminalbesuch liefert im unveränderten Visitor standardmäßig null. Gemeint ist hier ein fehlendes Java-Objekt, nicht die Zahl null. Wenn dieses Ergebnis zuletzt kommt, kann es einen zuvor gebauten AST als Rückgabe verdrängen.

**Merksatz:** Ein fehlendes Objekt ist etwas anderes als der Zahlenwert 0.

### 4. Die Falle in der Startregel · 1:31

Unsere Startregel enthält zuerst eform und danach EOF. Angenommen, der Besuch von eform baut korrekt einen AST. Die Standardstrategie besucht danach trotzdem noch EOF. Dieses Terminal liefert null. Damit wird am Ende null zurückgegeben. Der Fehler liegt dann nicht zwingend in der Addition oder Zahl, sondern darin, welches Kindergebnis die Startmethode zuletzt zurückgibt.

**Merksatz:** EOF ist für die Syntax wichtig, liefert aber keinen AST.

### 5. Die Startmethode gezielt schreiben · 2:05

Wir überschreiben deshalb visitLexpr und besuchen gezielt das Ausdruckskind. Dessen Ergebnis geben wir zurück. Bei unserem Object-Visitor prüft asExpr zusätzlich, ob wirklich ein Ausdrucksknoten entstanden ist. EOF wird dadurch nicht aus der Grammatik entfernt. Der Parser prüft weiterhin das Eingabeende; nur der AST-Builder nimmt es nicht als Ergebnis seiner Übersetzung.

**Merksatz:** Syntaxprüfung und Rückgabewahl sind getrennte Aufgaben.

### 6. Die gleiche Falle bei Klammern · 2:37

Die Klammerregel enthält eine öffnende Klammer, einen Ausdruck und eine schließende Klammer. Der Ausdruck kann einen gültigen AST liefern. Aber das letzte Kind ist die schließende Klammer, deren Standardbesuch wieder null liefert. Wir möchten stattdessen den inneren Ausdruck weitergeben, denn die Klammern sollen die Struktur beeinflussen, aber keinen eigenen Rechenwert erzeugen.

**Merksatz:** Eine schließende Klammer darf den Ausdrucksbaum nicht verdrängen.

### 7. Den inneren Ausdruck durchreichen · 3:06

In der passenden Klammermethode besuchen wir ausdrücklich ctx Punkt expr und geben genau dieses Ergebnis zurück. Ein zusätzlicher Klammerknoten ist in unserem AST nicht nötig. Der innere Baum ist bereits richtig aufgebaut. Wenn er anschließend als Operand einer äußeren Multiplikation verwendet wird, bleibt die gewünschte Gruppierung durch diese Baumstruktur erhalten.

**Merksatz:** Die Klammerregel liefert den Baum ihrer inneren Rechnung.

### 8. Wann das Standardverhalten ausreichen kann · 3:36

Eine reine Durchreichregel mit genau einem Ausdruckskind kann mit dem Standardverhalten auskommen, sofern der Besuch dieses Kindes schon den richtigen AST liefert. Dann ist das einzige Kindergebnis zugleich das letzte. Eine Operationsregel ist anders: Sie muss mehrere Operanden miteinander verbinden. VisitChildren baut aus ihnen nicht automatisch einen AddExpr- oder MulExpr-Knoten.

**Merksatz:** Die richtige Strategie hängt von den Kindern und der gewünschten Rückgabe ab.

### 9. Die erste Hälfte der Verarbeitung · 4:07

Setzen wir nun die gesamte Verarbeitung zusammen. Ausgangspunkt ist unser Programm als Zeichenkette. CharStreams macht daraus eine Zeichenquelle für ANTLR. Der Lexer erkennt Tokens. CommonTokenStream stellt diese Tokens dem Parser bereit. Der Parser verarbeitet dann die gewählte Startregel, die bei einem vollständigen Programm auch EOF enthalten soll.

**Merksatz:** Aus Zeichen wird zunächst eine erkannte Grammatikstruktur.

### 10. Die zweite Hälfte der Verarbeitung · 4:38

Auf dem Parse-Tree rufen wir unseren AST-Builder auf. Seine Besuchsmethoden erzeugen Zahlenknoten und verbinden die passenden Operationen. Das Ergebnis ist ein Expr, unser eigener Ausdrucksbaum. Erst danach bekommt der Interpreter diesen AST. Er wertet die Kinder und Operationen aus und liefert einen Value, beispielsweise einen IntVal mit sieben.

**Merksatz:** Der AST ist die Verbindung zwischen Erkennung und Ausführung.

### 11. Fehler nicht vom Baum verdecken lassen · 5:08

ANTLR kann bei Syntaxfehlern versuchen, weiterzuarbeiten und trotzdem einen Parse-Tree zurückgeben. Ein vorhandener Baum ist deshalb noch kein Beweis für eine gültige Eingabe. Wir müssen die Fehlermeldungen von Lexer und Parser berücksichtigen. Erst wenn die Eingabe als gültig geprüft ist, behandeln wir den daraus gebauten AST als reguläres ausführbares Programm.

**Merksatz:** Ein Parse-Tree allein ist kein Erfolgssignal für gültige Syntax.

### 12. C-Expr auf drei Wegen umsetzen · 5:37

Im Übungsblatt übertragen wir die Ideen auf C Expr mit Infix-Schreibweise. Dafür betrachten wir drei Wege: einen handgeschriebenen rekursiv absteigenden Parser, eine gestufte ANTLR-Grammatik und eine direkt linksrekursive ANTLR-Grammatik. Die beiden ANTLR-Varianten brauchen zu ihren unterschiedlichen Parse-Trees passende Builder. Am Ende dürfen alle denselben AST und damit denselben Interpreter verwenden.

**Merksatz:** Verschiedene Frontends können dieselbe Ausführung verwenden.

### 13. Die Erweiterung praktisch einordnen · 6:10

C Expr verwendet die vertraute Schreibweise und unterstützt auch Zeilenkommentare mit zwei Schrägstrichen. Beim Parser darf man die frühere Implementierung kopieren und passend umbauen, statt alles durch Vererbung zu erzwingen. Der Interpreter erweitert dagegen den C-Int-Interpreter um die neuen Fälle. Wichtig bleibt, dass die vereinbarten AST-Knoten und ihre Bedeutung zusammenpassen.

**Merksatz:** Die Erweiterung muss zur jeweiligen Aufgabe des Bausteins passen.

### 14. Eine letzte Diagnoseübung · 6:41

Eine Startregel lautet expr gefolgt von EOF. Der Besuch von expr liefert bereits einen korrekten AddExpr. Trotzdem erhalten wir nach einem Standardbesuch der ganzen Startregel null. Welches Kind verursacht die letzte Rückgabe? Und welche konkrete Änderung in der Startmethode bewahrt den richtigen AST? Du kennst beide Teile der Lösung bereits.

**Merksatz:** Suche das letzte Kindergebnis und die gewünschte Rückgabe.

### 15. Die Diagnose auflösen · 7:17

Das letzte Kind ist EOF. Sein Standardbesuch liefert null und ersetzt damit das bisherige Ergebnis. Die Startmethode soll deshalb gezielt den Ausdruck besuchen und dessen Ergebnis zurückgeben. Wir lassen EOF in der Grammatik stehen. So prüft der Parser weiterhin die vollständige Eingabe, während der Builder genau den benötigten Ausdrucksbaum liefert.

**Merksatz:** Wir korrigieren die Rückgabe, nicht die Vollständigkeitsprüfung.

### 16. Die ganze Vorlesung überprüfbar machen · 7:47

Wir prüfen Tokens, AST und Werte. Eins plus zwei mal drei ergibt sieben; mit Klammern um eins plus zwei wird es neun. Acht durch vier durch zwei ergibt eins, rechts geklammert vier. Negieren wir die Summe aus eins und zwei und multiplizieren dann mit drei, erhalten wir minus neun. So verbinden wir alle Schritte.

**Merksatz:** Du kannst den gesamten Weg vom Eingabetext bis zum Ergebnis verfolgen.

## Video-Aufbau

**Einstieg:** Wenn der Baum plötzlich fehlt. Ein erkannter Parse-Tree garantiert noch keinen zurückgegebenen AST.

Danach wird jeder neue Begriff am sichtbaren Beispiel eingeführt. Kapitelmarken beziehen sich auf die tatsächlich gerenderte Videodatei.

### 0:03–0:29 · Einstieg: Wenn der Baum plötzlich fehlt

**Ziel dieses Schritts:** Ein erkannter Parse-Tree garantiert noch keinen zurückgegebenen AST.

**Auf dem Bild:** Parser erkennt die Eingabe · Visitor soll einen AST liefern · Trotzdem kommt null zurück?

### 0:29–1:01 · Erklärungsschritt: Was die Standardmethode macht

**Ziel dieses Schritts:** Die Standardkombination behält das letzte Kindergebnis.

**Auf dem Bild:** Kind 1 besuchen → Ergebnis 1 · Kind 2 besuchen → ersetzt Ergebnis 1 · Letztes Kind → bestimmt die Rückgabe

### 1:01–1:31 · Erklärungsschritt: Ein Token liefert standardmäßig null

**Ziel dieses Schritts:** Ein fehlendes Objekt ist etwas anderes als der Zahlenwert 0.

**Auf dem Bild:** Token-Blatt: zum Beispiel ) oder EOF · Standardbesuch → null · null bedeutet hier: kein Ergebnisobjekt

### 1:31–2:05 · Erklärungsschritt: Die Falle in der Startregel

**Ziel dieses Schritts:** EOF ist für die Syntax wichtig, liefert aber keinen AST.

**Auf dem Bild:** lexpr : eform EOF; · eform besuchen → gültiger AST · EOF besuchen → null · Standardrückgabe → null

### 2:05–2:37 · Erklärungsschritt: Die Startmethode gezielt schreiben

**Ziel dieses Schritts:** Syntaxprüfung und Rückgabewahl sind getrennte Aufgaben.

**Auf dem Bild:** Parser prüft weiterhin EOF · Builder gibt gezielt den Ausdrucksbaum zurück · asExpr prüft die erwartete Ergebnisart

### 2:37–3:06 · Erklärungsschritt: Die gleiche Falle bei Klammern

**Ziel dieses Schritts:** Eine schließende Klammer darf den Ausdrucksbaum nicht verdrängen.

**Auf dem Bild:** parens : '(' expr ')'; · Innerer expr → AST · Letztes Token ) → null · Gewünscht: AST des inneren Ausdrucks

### 3:06–3:36 · Erklärungsschritt: Den inneren Ausdruck durchreichen

**Ziel dieses Schritts:** Die Klammerregel liefert den Baum ihrer inneren Rechnung.

**Auf dem Bild:** Nur das innere Ausdruckskind besuchen · Dessen AST unverändert weitergeben · Kein zusätzlicher Klammer-AST-Knoten

### 3:36–4:07 · Erklärungsschritt: Wann das Standardverhalten ausreichen kann

**Ziel dieses Schritts:** Die richtige Strategie hängt von den Kindern und der gewünschten Rückgabe ab.

**Auf dem Bild:** wrapper : expr; → Durchreichen kann reichen · expr + expr → eigenen Knoten bauen · expr EOF → Ergebnis gezielt auswählen

### 4:07–4:38 · Erklärungsschritt: Die erste Hälfte der Verarbeitung

**Ziel dieses Schritts:** Aus Zeichen wird zunächst eine erkannte Grammatikstruktur.

**Auf dem Bild:** String → CharStreams · Lexer → Tokens · CommonTokenStream → Parser · Startregel mit EOF → Parse-Tree

### 4:38–5:08 · Erklärungsschritt: Die zweite Hälfte der Verarbeitung

**Ziel dieses Schritts:** Der AST ist die Verbindung zwischen Erkennung und Ausführung.

**Auf dem Bild:** Parse-Tree → AST-Builder · AST-Builder → Expr · Interpreter.eval(Expr) → Value · Beispielwert: IntVal(7)

### 5:08–5:37 · Erklärungsschritt: Fehler nicht vom Baum verdecken lassen

**Ziel dieses Schritts:** Ein Parse-Tree allein ist kein Erfolgssignal für gültige Syntax.

**Auf dem Bild:** Lexer-Fehler beachten · Parser-Fehler beachten · ANTLR kann trotz Fehlern einen Parse-Tree liefern · Erst danach regulär übersetzen und ausführen

### 5:37–6:10 · Erklärungsschritt: C-Expr auf drei Wegen umsetzen

**Ziel dieses Schritts:** Verschiedene Frontends können dieselbe Ausführung verwenden.

**Auf dem Bild:** Handgeschriebener Parser · ANTLR mit gestufter Grammatik · ANTLR mit direkter Linksrekursion · Gemeinsames Ziel: derselbe AST

### 6:10–6:41 · Erklärungsschritt: Die Erweiterung praktisch einordnen

**Ziel dieses Schritts:** Die Erweiterung muss zur jeweiligen Aufgabe des Bausteins passen.

**Auf dem Bild:** C-Expr: 1 + 2 * 3 · Zeilenkommentar beginnt mit // · Parser: kopieren und passend anpassen ist erlaubt · Interpreter: C-Int-Fälle weiterverwenden

### 6:41–7:17 · Denkpause: Eine letzte Diagnoseübung

**Ziel dieses Schritts:** Suche das letzte Kindergebnis und die gewünschte Rückgabe.

**Auf dem Bild:** start : expr EOF; · visit(expr) liefert einen AddExpr · Gesamtergebnis ist trotzdem null · Welches Kind muss gezielt zurückgegeben werden?

**Denkzeit:** 5 Sekunden. Die anschließende Szene zeigt und erklärt die Lösung.

### 7:17–7:47 · Auflösung: Die Diagnose auflösen

**Ziel dieses Schritts:** Wir korrigieren die Rückgabe, nicht die Vollständigkeitsprüfung.

**Auf dem Bild:** Ursache: EOF liefert zuletzt null · Lösung: Ergebnis von expr zurückgeben · EOF bleibt Teil der Syntaxprüfung

### 7:47–8:15 · Abschluss: Die ganze Vorlesung überprüfbar machen

**Ziel dieses Schritts:** Du kannst den gesamten Weg vom Eingabetext bis zum Ergebnis verfolgen.

**Auf dem Bild:** 1 + 2 * 3 = 7 · (1 + 2) * 3 = 9 · 8 / 4 / 2 = 1 · 8 / (4 / 2) = 4 · 7 − 2 − 1 = 4 · −(1 + 2) * 3 = −9 · Prüfe: Tokens → AST → Wert

## Individuelle visuelle Umsetzung

**Thema dieses Videos:** Visitor-Fallen und die vollständige C-Expr-Pipeline

Digitale Lerntafel mit warmem Hintergrund `#F5F3EC` und dunkler Schrift `#192C32`. Petrol markiert den aktuellen Verarbeitungsschritt, Orange den aktiven Operanden und Violett Struktur oder Ergebnis. Kurzer Aufbau, danach ein ruhiges Bild zum Verstehen. Der dunkle Untertitelbereich bleibt vom eigentlichen Beispiel getrennt.

Die folgenden Darstellungen sind auf die tatsächlichen Beispiele jeder Szene abgestimmt.

### Szene 1: Wenn der Baum plötzlich fehlt

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- Parser erkennt die Eingabe
- Visitor soll einen AST liefern
- Trotzdem kommt null zurück?

**Ruhender Merksatz:** Ein erkannter Parse-Tree garantiert noch keinen zurückgegebenen AST.

### Szene 2: Was die Standardmethode macht

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- Kind 1 besuchen → Ergebnis 1
- Kind 2 besuchen → ersetzt Ergebnis 1
- Letztes Kind → bestimmt die Rückgabe

**Ruhender Merksatz:** Die Standardkombination behält das letzte Kindergebnis.

### Szene 3: Ein Token liefert standardmäßig null

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Token-Blatt: zum Beispiel ) oder EOF
- Standardbesuch → null
- null bedeutet hier: kein Ergebnisobjekt

**Ruhender Merksatz:** Ein fehlendes Objekt ist etwas anderes als der Zahlenwert 0.

### Szene 4: Die Falle in der Startregel

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- lexpr : eform EOF;
- eform besuchen → gültiger AST
- EOF besuchen → null
- Standardrückgabe → null

**Ruhender Merksatz:** EOF ist für die Syntax wichtig, liefert aber keinen AST.

### Szene 5: Die Startmethode gezielt schreiben

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Parser prüft weiterhin EOF
- Builder gibt gezielt den Ausdrucksbaum zurück
- asExpr prüft die erwartete Ergebnisart

**Code-Ausschnitt:**

```text
public Expr visitLexpr(LexprContext ctx) {
  return asExpr(visit(ctx.eform()));
}
```

**Ruhender Merksatz:** Syntaxprüfung und Rückgabewahl sind getrennte Aufgaben.

### Szene 6: Die gleiche Falle bei Klammern

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- parens : '(' expr ')';
- Innerer expr → AST
- Letztes Token ) → null
- Gewünscht: AST des inneren Ausdrucks

**Ruhender Merksatz:** Eine schließende Klammer darf den Ausdrucksbaum nicht verdrängen.

### Szene 7: Den inneren Ausdruck durchreichen

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Nur das innere Ausdruckskind besuchen
- Dessen AST unverändert weitergeben
- Kein zusätzlicher Klammer-AST-Knoten

**Code-Ausschnitt:**

```text
public Expr visitParens(ParensContext ctx) {
  return asExpr(visit(ctx.expr()));
}
```

**Ruhender Merksatz:** Die Klammerregel liefert den Baum ihrer inneren Rechnung.

### Szene 8: Wann das Standardverhalten ausreichen kann

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- wrapper : expr; → Durchreichen kann reichen
- expr + expr → eigenen Knoten bauen
- expr EOF → Ergebnis gezielt auswählen

**Ruhender Merksatz:** Die richtige Strategie hängt von den Kindern und der gewünschten Rückgabe ab.

### Szene 9: Die erste Hälfte der Verarbeitung

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- String → CharStreams
- Lexer → Tokens
- CommonTokenStream → Parser
- Startregel mit EOF → Parse-Tree

**Ruhender Merksatz:** Aus Zeichen wird zunächst eine erkannte Grammatikstruktur.

### Szene 10: Die zweite Hälfte der Verarbeitung

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- Parse-Tree → AST-Builder
- AST-Builder → Expr
- Interpreter.eval(Expr) → Value
- Beispielwert: IntVal(7)

**Ruhender Merksatz:** Der AST ist die Verbindung zwischen Erkennung und Ausführung.

### Szene 11: Fehler nicht vom Baum verdecken lassen

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- Lexer-Fehler beachten
- Parser-Fehler beachten
- ANTLR kann trotz Fehlern einen Parse-Tree liefern
- Erst danach regulär übersetzen und ausführen

**Ruhender Merksatz:** Ein Parse-Tree allein ist kein Erfolgssignal für gültige Syntax.

### Szene 12: C-Expr auf drei Wegen umsetzen

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- Handgeschriebener Parser
- ANTLR mit gestufter Grammatik
- ANTLR mit direkter Linksrekursion
- Gemeinsames Ziel: derselbe AST

**Ruhender Merksatz:** Verschiedene Frontends können dieselbe Ausführung verwenden.

### Szene 13: Die Erweiterung praktisch einordnen

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- C-Expr: 1 + 2 * 3
- Zeilenkommentar beginnt mit //
- Parser: kopieren und passend anpassen ist erlaubt
- Interpreter: C-Int-Fälle weiterverwenden

**Ruhender Merksatz:** Die Erweiterung muss zur jeweiligen Aufgabe des Bausteins passen.

### Szene 14: Eine letzte Diagnoseübung

Eine klar abgegrenzte Denkfrage mit ruhigem Bild und sichtbarer Pausenaufforderung. Die Lösung erst in der folgenden Szene zeigen.

**Sichtbare Inhalte:**

- start : expr EOF;
- visit(expr) liefert einen AddExpr
- Gesamtergebnis ist trotzdem null
- Welches Kind muss gezielt zurückgegeben werden?

**Ruhender Merksatz:** Suche das letzte Kindergebnis und die gewünschte Rückgabe.

### Szene 15: Die Diagnose auflösen

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Ursache: EOF liefert zuletzt null
- Lösung: Ergebnis von expr zurückgeben
- EOF bleibt Teil der Syntaxprüfung

**Code-Ausschnitt:**

```text
public Expr visitStart(StartContext ctx) {
  return asExpr(visit(ctx.expr()));
}
```

**Ruhender Merksatz:** Wir korrigieren die Rückgabe, nicht die Vollständigkeitsprüfung.

### Szene 16: Die ganze Vorlesung überprüfbar machen

Eine kleine, gut lesbare Übersicht mit ausgerichteten Einträgen. Werte Schritt für Schritt zeigen; Erläuterungen außerhalb der Daten lassen.

**Sichtbare Inhalte:**

- 1 + 2 * 3 = 7 · (1 + 2) * 3 = 9
- 8 / 4 / 2 = 1 · 8 / (4 / 2) = 4
- 7 − 2 − 1 = 4
- −(1 + 2) * 3 = −9
- Prüfe: Tokens → AST → Wert

**Ruhender Merksatz:** Du kannst den gesamten Weg vom Eingabetext bis zum Ergebnis verfolgen.
