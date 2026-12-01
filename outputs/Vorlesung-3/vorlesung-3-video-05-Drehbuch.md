# Vorlesung 3, Video 5 von 9: ANTLR-Grammatiken von Grund auf lesen

Termin: **23.11.2026** · Dauer: **7:17** · **14 Kapitel**

## Video-Inhalt

Vollständiger gesprochener Erklärungstext in der Reihenfolge des Videos.

### 1. Was ist ANTLR überhaupt? · 0:03

Bis jetzt haben wir darüber gesprochen, wie man einen Parser selbst schreiben kann. ANTLR ist ein Werkzeug, das einen großen Teil dieser Arbeit aus einer Grammatik erzeugt. Du beschreibst die Regeln in einer Datei. Daraus entstehen unter anderem ein Lexer und ein Parser. Unsere eigene Entscheidung über die Sprache bleibt dabei weiterhin nötig.

**Merksatz:** ANTLR erzeugt Werkzeuge aus deiner Sprachbeschreibung.

### 2. Lexer und Parser auseinanderhalten · 0:32

Der Lexer erkennt aus Zeichen zunächst kleine Einheiten, die Tokens heißen. Aus einer geschriebenen Zahl wird beispielsweise ein Zahlen-Token. Der Parser untersucht anschließend, wie diese Tokens zusammenpassen. Die Klammer, das Plus und die Zahlen werden so zu einer erkannten Addition. Das Ergebnis dieser Erkennung ist zunächst ein Parse-Tree, noch nicht unser eigener AST.

**Merksatz:** ANTLR liefert die Erkennung; unseren AST bauen wir zusätzlich.

### 3. Eine bewusst kleine Beispielgrammatik · 1:03

Wir beginnen mit einer kleinen Grammatik, die nur Zahlen und Addition kennt. Sie ist ein Lernbeispiel, nicht schon die vollständige L-Expr-Sprache. Die erste Zeile nennt die Grammatik Lispy; dazu gehört eine Datei namens Lispy Punkt g vier. Danach folgen Parser-Regeln mit kleinen Anfangsbuchstaben und Lexer-Regeln mit großen Anfangsbuchstaben.

**Merksatz:** Zunächst ein kleines, vollständig überschaubares Sprachstück.

### 4. Eine Regel Zeile für Zeile · 1:32

Eine Parser-Regel beginnt mit ihrem Namen. Danach steht ein Doppelpunkt. Rechts davon wird beschrieben, was vorkommen darf. Ein Semikolon beendet die Regel in der Grammatikdatei. Dieses Semikolon verlangt noch kein Semikolon in unserer Programmeingabe. Nur wenn wir es zusätzlich als Zeichen in einfachen Anführungszeichen hinschreiben, wäre es ein erwartetes Eingabezeichen.

**Merksatz:** Grammatikzeichen und Eingabezeichen sind zwei Ebenen.

### 5. Die Startregel verlangt alles · 2:04

Die Startregel lexpr erwartet eine eform und anschließend EOF. Eform ist der Name unserer Ausdrucksregel. EOF steht für Ende der Eingabe. Bei einer einzelnen Addition passt das. Wenn dahinter noch eine weitere Zahl folgt, bleibt ein Rest übrig. Genau diesen Rest soll der Parser mit der vollständigen Startregel als Fehler melden.

**Merksatz:** EOF verhindert, dass nur ein passender Anfang akzeptiert wird.

### 6. Die Addition lesen · 2:35

Die erste eform-Alternative erwartet eine öffnende Klammer, ein geschriebenes Pluszeichen, einen Ausdruck, weitere Ausdrücke und eine schließende Klammer. Das einzelne eform ist verpflichtend. Das anschließende eform mit Plus bedeutet mindestens eine weitere Wiederholung. Zusammen sind daher mindestens zwei Operanden nötig. Drei oder vier Operanden sind ebenfalls erlaubt.

**Merksatz:** Das Plus hinter einer Regel bedeutet Wiederholung.

### 7. Zwei unterschiedliche Pluszeichen · 3:07

Hier lohnt sich ein genauer Blick. Das Plus in einfachen Anführungszeichen ist wirklich das Pluszeichen unserer Eingabe. Das Plus direkt hinter dem Regelnamen bedeutet dagegen mindestens eine Wiederholung. Ebenso bedeutet Sternchen außerhalb von Anführungszeichen beliebig oft, auch keinmal. Ein Fragezeichen bedeutet optional, also nullmal oder einmal. Das sind Mengenangaben für Grammatikteile.

**Merksatz:** Anführungszeichen unterscheiden Zeichen von Grammatiknotation.

### 8. Alternativen und Zahlen erkennen · 3:40

Der senkrechte Strich bedeutet oder. Eine eform darf also eine Addition oder ein Zahlen-Token sein. Die Lexer-Regel INT beschreibt eine oder mehrere Ziffern zwischen null und neun. Dadurch kann eine Zahl wie zweiundvierzig als ein zusammenhängendes Token erkannt werden. Eine alleinstehende Klammer wäre dagegen keine vollständige eform.

**Merksatz:** Alternativen beschreiben verschiedene zulässige Formen.

### 9. Leerzeichen überspringen · 4:10

Die WS-Regel erkennt Leerzeichen, Tabulatoren und Zeilenumbrüche. Der Zusatz skip sagt dem Lexer, dass er daraus kein normales Token an den Parser weitergeben soll. So kann unsere Addition mit oder ohne zusätzliche Abstände geschrieben werden. Wir müssen nicht in jeder Parser-Regel erneut erwähnen, wo Leerzeichen erlaubt sind.

**Merksatz:** Abstände werden hier schon beim Lexen behandelt.

### 10. Wofür sind die Labels da? · 4:37

Hinter einer Alternative kann ein Name mit einer Raute stehen. Das ist ein Label, also eine Bezeichnung dieser Variante. AddExpr bezeichnet die Additionsalternative, intLit die Zahlenalternative. ANTLR kann daraus passende Kontextklassen und Visitor-Methoden erzeugen. Das Label ist keine neue Parser-Regel, die wir beliebig an anderer Stelle aufrufen könnten.

**Merksatz:** Labels benennen Varianten für die spätere Verarbeitung.

### 11. Regelname, Variantenname und Elementname · 5:08

Drei Namensarten darfst du auseinanderhalten. Eform ist eine aufrufbare Parser-Regel. Ein Name nach der Raute bezeichnet eine ihrer Alternativen. Ein Name vor einem Gleichheitszeichen kann ein einzelnes Element markieren, etwa den linken Ausdruck. Wenn wir Alternativen einer Regel mit Labels versehen, versehen wir alle ihre Alternativen mit Labels.

**Merksatz:** Namen erleichtern den Zugriff auf erkannte Bestandteile.

### 12. Was ist hier die Mindestanzahl? · 5:38

Betrachte noch einmal den Teil eform, gefolgt von eform mit Plus. Wie viele Operanden braucht die Addition mindestens? Überlege dabei getrennt: Wie viel verlangt das erste eform? Wie viel verlangt die Wiederholung mit Plus? Eine Addition mit nur einem Operanden soll in diesem kleinen Beispiel nicht akzeptiert werden.

**Merksatz:** Zähle die beiden Anforderungen zusammen.

### 13. Die Auflösung und ein häufiger Stolperstein · 6:11

Das erste eform verlangt einen Operanden. Das eform mit Plus verlangt mindestens einen weiteren. Insgesamt brauchen wir also mindestens zwei. Der Ausdruck mit zwei und drei passt. Der Ausdruck mit nur zwei passt nicht. Unäres Minus würde deshalb eine eigene Alternative benötigen, in der nach dem Minus nur ein einziger Ausdruck verlangt wird.

**Merksatz:** Wiederholungszeichen bestimmen die erlaubte Anzahl.

### 14. Was ANTLR noch nicht für uns erledigt · 6:42

Aus der Grammatik kann ANTLR Lexer, Parser und mit entsprechender Generierungsoption Visitor-Klassen erzeugen. Der Parser baut einen Parse-Tree mit Grammatikstruktur. Er berechnet dadurch noch kein Ergebnis und erzeugt auch nicht automatisch unsere AddExpr-Objekte. Dafür schreiben wir einen AST-Builder. Vorher klären wir, wie der Lexer bei konkurrierenden Token-Regeln entscheidet.

**Merksatz:** Erkennen, Baum bauen und auswerten bleiben getrennte Schritte.

## Video-Aufbau

**Einstieg:** Was ist ANTLR überhaupt?. ANTLR erzeugt Werkzeuge aus deiner Sprachbeschreibung.

Danach wird jeder neue Begriff am sichtbaren Beispiel eingeführt. Kapitelmarken beziehen sich auf die tatsächlich gerenderte Videodatei.

### 0:03–0:32 · Einstieg: Was ist ANTLR überhaupt?

**Ziel dieses Schritts:** ANTLR erzeugt Werkzeuge aus deiner Sprachbeschreibung.

**Auf dem Bild:** Grammatikdatei: Regeln der Sprache · ANTLR: Code erzeugen · Lexer und Parser: Eingaben verarbeiten

### 0:32–1:03 · Erklärungsschritt: Lexer und Parser auseinanderhalten

**Ziel dieses Schritts:** ANTLR liefert die Erkennung; unseren AST bauen wir zusätzlich.

**Auf dem Bild:** Zeichen: (+ 2 3) · Lexer → Tokens · Parser → Parse-Tree · Eigener Builder → AST

### 1:03–1:32 · Erklärungsschritt: Eine bewusst kleine Beispielgrammatik

**Ziel dieses Schritts:** Zunächst ein kleines, vollständig überschaubares Sprachstück.

**Auf dem Bild:** Kleiner Anfang: Parser-Regel · Großer Anfang: Lexer-Regel · Dieses Beispiel kennt nur Addition und Zahlen

### 1:32–2:04 · Erklärungsschritt: Eine Regel Zeile für Zeile

**Ziel dieses Schritts:** Grammatikzeichen und Eingabezeichen sind zwei Ebenen.

**Auf dem Bild:** Doppelpunkt: Hier beginnt die Regelbeschreibung · Semikolon: Hier endet die Grammatikregel · ';' wäre dagegen ein Zeichen der Eingabesprache

### 2:04–2:35 · Erklärungsschritt: Die Startregel verlangt alles

**Ziel dieses Schritts:** EOF verhindert, dass nur ein passender Anfang akzeptiert wird.

**Auf dem Bild:** lexpr : eform EOF; · (+ 2 3) → passt · (+ 2 3) 9 → Rest vor EOF

### 2:35–3:07 · Erklärungsschritt: Die Addition lesen

**Ziel dieses Schritts:** Das Plus hinter einer Regel bedeutet Wiederholung.

**Auf dem Bild:** Erstes eform: 1 Pflichtoperand · eform+: mindestens 1 weiterer Operand · Zusammen: mindestens 2 Operanden

### 3:07–3:40 · Erklärungsschritt: Zwei unterschiedliche Pluszeichen

**Ziel dieses Schritts:** Anführungszeichen unterscheiden Zeichen von Grammatiknotation.

**Auf dem Bild:** '+' → geschriebenes Pluszeichen · eform+ → mindestens einmal · eform* → nullmal oder öfter · eform? → nullmal oder einmal

### 3:40–4:10 · Erklärungsschritt: Alternativen und Zahlen erkennen

**Ziel dieses Schritts:** Alternativen beschreiben verschiedene zulässige Formen.

**Auf dem Bild:** eform: Addition ODER INT · INT: eine oder mehrere Ziffern · 42 → ein INT-Token

### 4:10–4:37 · Erklärungsschritt: Leerzeichen überspringen

**Ziel dieses Schritts:** Abstände werden hier schon beim Lexen behandelt.

**Auf dem Bild:** (+ 2 3) · ( +   2   3 ) · WS erkennt Abstände und überspringt sie

### 4:37–5:08 · Erklärungsschritt: Wofür sind die Labels da?

**Ziel dieses Schritts:** Labels benennen Varianten für die spätere Verarbeitung.

**Auf dem Bild:** #addExpr → AddExprContext · #addExpr → visitAddExpr · #intLit → IntLitContext und visitIntLit

### 5:08–5:38 · Erklärungsschritt: Regelname, Variantenname und Elementname

**Ziel dieses Schritts:** Namen erleichtern den Zugriff auf erkannte Bestandteile.

**Auf dem Bild:** eform: Parser-Regel · #addExpr: Name einer Alternative · left=expr: Name eines Elements

### 5:38–6:11 · Denkpause: Was ist hier die Mindestanzahl?

**Ziel dieses Schritts:** Zähle die beiden Anforderungen zusammen.

**Auf dem Bild:** eform eform+ · Erster Teil verlangt: ? · Zweiter Teil verlangt mindestens: ? · Insgesamt mindestens: ?

**Denkzeit:** 5 Sekunden. Die anschließende Szene zeigt und erklärt die Lösung.

### 6:11–6:42 · Auflösung: Die Auflösung und ein häufiger Stolperstein

**Ziel dieses Schritts:** Wiederholungszeichen bestimmen die erlaubte Anzahl.

**Auf dem Bild:** (+ 2 3) → 2 Operanden → erlaubt · (+ 2) → 1 Operand → nicht erlaubt · Unäres Minus: '(' '-' eform ')'

### 6:42–7:14 · Abschluss: Was ANTLR noch nicht für uns erledigt

**Ziel dieses Schritts:** Erkennen, Baum bauen und auswerten bleiben getrennte Schritte.

**Auf dem Bild:** Grammatik → generierte Klassen · Eingabe → Parse-Tree · Eigener AST-Builder → AST · Interpreter → berechneter Wert

## Individuelle visuelle Umsetzung

**Thema dieses Videos:** ANTLR-Grammatiken von Grund auf lesen

Digitale Lerntafel mit warmem Hintergrund `#F5F3EC` und dunkler Schrift `#192C32`. Petrol markiert den aktuellen Verarbeitungsschritt, Orange den aktiven Operanden und Violett Struktur oder Ergebnis. Kurzer Aufbau, danach ein ruhiges Bild zum Verstehen. Der dunkle Untertitelbereich bleibt vom eigentlichen Beispiel getrennt.

Die folgenden Darstellungen sind auf die tatsächlichen Beispiele jeder Szene abgestimmt.

### Szene 1: Was ist ANTLR überhaupt?

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- Grammatikdatei: Regeln der Sprache
- ANTLR: Code erzeugen
- Lexer und Parser: Eingaben verarbeiten

**Ruhender Merksatz:** ANTLR erzeugt Werkzeuge aus deiner Sprachbeschreibung.

### Szene 2: Lexer und Parser auseinanderhalten

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- Zeichen: (+ 2 3)
- Lexer → Tokens
- Parser → Parse-Tree
- Eigener Builder → AST

**Ruhender Merksatz:** ANTLR liefert die Erkennung; unseren AST bauen wir zusätzlich.

### Szene 3: Eine bewusst kleine Beispielgrammatik

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Kleiner Anfang: Parser-Regel
- Großer Anfang: Lexer-Regel
- Dieses Beispiel kennt nur Addition und Zahlen

**Code-Ausschnitt:**

```text
grammar Lispy;
lexpr : eform EOF;
eform : '(' '+' eform eform+ ')' #addExpr
      | INT #intLit;
INT : [0-9]+;
WS : [ \t\r\n]+ -> skip;
```

**Ruhender Merksatz:** Zunächst ein kleines, vollständig überschaubares Sprachstück.

### Szene 4: Eine Regel Zeile für Zeile

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Doppelpunkt: Hier beginnt die Regelbeschreibung
- Semikolon: Hier endet die Grammatikregel
- ';' wäre dagegen ein Zeichen der Eingabesprache

**Code-Ausschnitt:**

```text
lexpr : eform EOF;
// Das Semikolon gehört zur Grammatik.
// Die Eingabe kann einfach (+ 2 3) sein.
```

**Ruhender Merksatz:** Grammatikzeichen und Eingabezeichen sind zwei Ebenen.

### Szene 5: Die Startregel verlangt alles

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- lexpr : eform EOF;
- (+ 2 3) → passt
- (+ 2 3) 9 → Rest vor EOF

**Ruhender Merksatz:** EOF verhindert, dass nur ein passender Anfang akzeptiert wird.

### Szene 6: Die Addition lesen

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Erstes eform: 1 Pflichtoperand
- eform+: mindestens 1 weiterer Operand
- Zusammen: mindestens 2 Operanden

**Code-Ausschnitt:**

```text
eform : '(' '+' eform eform+ ')' #addExpr
      | INT #intLit;
// (+ 2 3)       erlaubt
// (+ 2 3 4)     erlaubt
```

**Ruhender Merksatz:** Das Plus hinter einer Regel bedeutet Wiederholung.

### Szene 7: Zwei unterschiedliche Pluszeichen

Eine kleine, gut lesbare Übersicht mit ausgerichteten Einträgen. Werte Schritt für Schritt zeigen; Erläuterungen außerhalb der Daten lassen.

**Sichtbare Inhalte:**

- '+' → geschriebenes Pluszeichen
- eform+ → mindestens einmal
- eform* → nullmal oder öfter
- eform? → nullmal oder einmal

**Ruhender Merksatz:** Anführungszeichen unterscheiden Zeichen von Grammatiknotation.

### Szene 8: Alternativen und Zahlen erkennen

Große Rechenzeichen und, wo passend, getrennte Token-Kästchen. Das im Skript ausgewählte Zeichen orange markieren und die Leserichtung eindeutig beibehalten.

**Sichtbare Inhalte:**

- eform: Addition ODER INT
- INT: eine oder mehrere Ziffern
- 42 → ein INT-Token

**Token-Reihe:** `42`

**Aktive Markierung:** `42` an Position 1.

**Ruhender Merksatz:** Alternativen beschreiben verschiedene zulässige Formen.

### Szene 9: Leerzeichen überspringen

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- (+ 2 3)
- ( +   2   3 )
- WS erkennt Abstände und überspringt sie

**Ruhender Merksatz:** Abstände werden hier schon beim Lexen behandelt.

### Szene 10: Wofür sind die Labels da?

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- #addExpr → AddExprContext
- #addExpr → visitAddExpr
- #intLit → IntLitContext und visitIntLit

**Ruhender Merksatz:** Labels benennen Varianten für die spätere Verarbeitung.

### Szene 11: Regelname, Variantenname und Elementname

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- eform: Parser-Regel
- #addExpr: Name einer Alternative
- left=expr: Name eines Elements

**Code-Ausschnitt:**

```text
// Schema für ein benanntes Element:
example : left=expr '+' right=expr;
// left und right sind Zugriffsbezeichnungen.
```

**Ruhender Merksatz:** Namen erleichtern den Zugriff auf erkannte Bestandteile.

### Szene 12: Was ist hier die Mindestanzahl?

Eine klar abgegrenzte Denkfrage mit ruhigem Bild und sichtbarer Pausenaufforderung. Die Lösung erst in der folgenden Szene zeigen.

**Sichtbare Inhalte:**

- eform eform+
- Erster Teil verlangt: ?
- Zweiter Teil verlangt mindestens: ?
- Insgesamt mindestens: ?

**Ruhender Merksatz:** Zähle die beiden Anforderungen zusammen.

### Szene 13: Die Auflösung und ein häufiger Stolperstein

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- (+ 2 3) → 2 Operanden → erlaubt
- (+ 2) → 1 Operand → nicht erlaubt
- Unäres Minus: '(' '-' eform ')'

**Ruhender Merksatz:** Wiederholungszeichen bestimmen die erlaubte Anzahl.

### Szene 14: Was ANTLR noch nicht für uns erledigt

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- Grammatik → generierte Klassen
- Eingabe → Parse-Tree
- Eigener AST-Builder → AST
- Interpreter → berechneter Wert

**Ruhender Merksatz:** Erkennen, Baum bauen und auswerten bleiben getrennte Schritte.
