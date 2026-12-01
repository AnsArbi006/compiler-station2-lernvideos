# Vorlesung 3, Video 7 von 9: Direkte Linksrekursion und Vorrang in ANTLR

Termin: **23.11.2026** · Dauer: **7:46** · **15 Kapitel**

## Video-Inhalt

Vollständiger gesprochener Erklärungstext in der Reihenfolge des Videos.

### 1. Eine zweite Möglichkeit für Vorrang · 0:03

Wir haben Vorrang bereits mit den Stufen expr, term und atom beschrieben. ANTLR vier bietet für geeignete Ausdrucksregeln noch eine andere Möglichkeit: direkte Linksrekursion. Damit können einige Regeln kürzer aussehen. Wir schauen langsam darauf, was dieser Begriff bedeutet und warum die Reihenfolge bestimmter Alternativen hier tatsächlich die Bindungsstärke beeinflusst.

**Merksatz:** Unterschiedliche Grammatiken können dieselbe Bedeutung ausdrücken.

### 2. Linksrekursion am kleinen Beispiel · 0:34

Betrachte eine Regel, die sagt: Ein expr kann aus einem expr, einem Pluszeichen und einem weiteren expr bestehen. Rechts vom Doppelpunkt beginnt sie sofort wieder mit demselben Regelnamen. Das heißt direkte Linksrekursion. Direkt bedeutet: Es liegt keine andere Regel dazwischen. Links bedeutet: Der erneute Aufruf steht am Anfang der Alternative.

**Merksatz:** Die Regel verweist gleich am Anfang wieder auf sich selbst.

### 3. Warum ein einfacher Parser daran scheitert · 1:05

Stell dir einen naiv geschriebenen Parser vor, der diese erste Alternative einfach als Methodenaufrufe übernimmt. ParseExpr ruft sofort wieder parseExpr auf. Dieser Aufruf tut dasselbe. Noch bevor irgendein Eingabezeichen verarbeitet wurde, entstehen weitere Aufrufe. So kommen wir nicht voran. Ein einfacher rekursiv absteigender Parser darf diese Regel deshalb nicht unverändert so ausführen.

**Merksatz:** Selbstaufrufe ohne Fortschritt führen bei dieser direkten Umsetzung ins Problem.

### 4. Was ANTLR anders macht · 1:40

ANTLR vier erkennt geeignete direkt linksrekursive Ausdrucksregeln und formt sie beim Erzeugen des Parsers um. Der erzeugte Code ruft sich deshalb nicht einfach endlos auf dieselbe Weise auf. Dabei kann ANTLR auch Vorrang und Assoziativität berücksichtigen. Das ist eine besondere Fähigkeit dieses Werkzeugs, keine allgemeine Eigenschaft jeder beliebigen Grammatik oder jedes Parsers.

**Merksatz:** ANTLR übernimmt eine passende Umformung der Regel.

### 5. Unser kleiner ANTLR-Ausschnitt · 2:10

Hier sehen wir nur den Parser-Ausschnitt für Zahlen und die vier binären Rechenarten. Die erste rekursive Alternative enthält Mal und Geteilt. Die zweite enthält Plus und Minus. Die letzte erlaubt eine Zahl als Basis. Klammern und unäres Minus lassen wir in diesem kleinen Ausschnitt weg, damit die Vorrangentscheidung klar sichtbar bleibt.

**Merksatz:** Mehrere Operatorgruppen stehen in getrennten Alternativen.

### 6. Die frühere rekursive Alternative bindet stärker · 2:39

Bei dieser ANTLR-Ausdrucksregel hat die frühere linksrekursive Alternative den höheren Vorrang. Deshalb bindet die Gruppe mit Mal und Geteilt stärker als die Gruppe mit Plus und Minus. Die Basisalternative mit INT ist kein zusätzlicher Rechenoperator. Entscheidend ist hier die Reihenfolge der konkurrierenden rekursiven Operatoralternativen.

**Merksatz:** Die Reihenfolge der rekursiven Gruppen bildet den Vorrang ab.

### 7. Zwei plus drei mal vier · 3:07

Die Eingabe zwei plus drei mal vier wird dadurch wie erwartet gruppiert. Drei mal vier gehört zusammen und wird zum rechten Kind der Addition. Beim Auswerten liefert die Multiplikation zwölf, anschließend ergibt zwei plus zwölf vierzehn. Im AST steht also wieder Addition oben und die stärker gebundene Multiplikation tiefer darunter.

**Merksatz:** Die kürzere Grammatik soll denselben richtigen Baum ergeben.

### 8. Gleiche Gruppe bedeutet gleicher Vorrang · 3:35

Mal und Geteilt stehen gemeinsam in einer Alternative. Damit haben sie in diesem Beispiel denselben Vorrang. Für die gezeigten binären Operatoralternativen verwendet ANTLR standardmäßig Linksassoziativität. Acht geteilt durch vier geteilt durch zwei wird daher links gruppiert. Zuerst ergibt acht durch vier zwei, anschließend zwei durch zwei eins.

**Merksatz:** Gemeinsamer Vorrang und Linksassoziativität gehören beide zur Struktur.

### 9. Warum Auslagern hier etwas ändern kann · 4:05

Vielleicht möchten wir alle Operatorzeichen in eine eigene Regel namens operator auslagern. Das sieht aufgeräumt aus. Wenn expr danach aber nur noch eine einzige rekursive Operatoralternative enthält, sieht diese Vorrangtechnik keine getrennten Gruppen mehr. Die verschiedenen Zeichen in der Hilfsregel stellen die vorherigen Vorrangstufen nicht automatisch wieder her.

**Merksatz:** Eine scheinbare Vereinfachung kann die Bedeutung verändern.

### 10. Der sichtbare Unterschied · 4:34

In dieser ausgelagerten Variante liegen die binären Operatoren auf derselben Stufe. Zwei plus drei mal vier wird dann links gruppiert: Zuerst zwei plus drei gleich fünf, danach fünf mal vier gleich zwanzig. Unser gewünschtes Ergebnis wäre vierzehn. Deshalb prüfen wir nach einer Grammatikänderung nicht nur, ob sie erzeugt werden kann, sondern auch ihre Baumstruktur.

**Merksatz:** Erfolgreiche Codeerzeugung beweist noch keinen richtigen Vorrang.

### 11. Indirekte Linksrekursion erkennen · 5:05

Eine andere Falle ist der Umweg über mehrere Regeln. Wenn expr zuerst expM aufruft und expM seinerseits zuerst expr, landen wir vor dem Lesen eines Tokens wieder am Anfang. Das heißt indirekte Linksrekursion. Diese Form unterstützt ANTLR vier nicht. Wir müssen die Regeln umgestalten, beispielsweise zu einer gestuften Grammatik oder einer geeigneten direkten Form.

**Merksatz:** Direkte und indirekte Linksrekursion sind verschieden.

### 12. Welche Alternative muss oben stehen? · 5:38

Wir wollen wieder die übliche Regel Punkt vor Strich. In unserer direkten ANTLR-Ausdrucksregel gibt es eine rekursive Gruppe für Plus und Minus und eine für Mal und Geteilt. Welche Gruppe muss zuerst stehen? Überlege außerdem, was bei zwei plus drei mal vier passieren würde, wenn wir die beiden Gruppen vertauschen.

**Merksatz:** Die frühere rekursive Operatorgruppe bindet stärker.

### 13. Die passende Reihenfolge · 6:10

Die Gruppe mit Mal und Geteilt steht zuerst. Dadurch erhalten wir zwei plus Klammer drei mal vier und damit vierzehn. Bei vertauschter Reihenfolge würde Plus stärker binden. Dann entstünde Klammer zwei plus drei mal vier mit dem Ergebnis zwanzig. Die Position der Alternativen ist hier also Teil der Sprachdefinition und keine bloße Geschmacksfrage.

**Merksatz:** Die Reihenfolge gehört bei dieser ANTLR-Form zur Bedeutung.

### 14. Rechtsassoziativität ausdrücklich angeben · 6:40

Manche andere Sprachen benötigen rechtsassoziative Operatoren. Als separates Beispiel betrachten wir Potenzieren: zwei hoch drei hoch zwei soll dann als zwei hoch Klammer drei hoch zwei verstanden werden. ANTLR kann das mit assoc gleich right an der passenden Alternative beschreiben. Potenzieren ist hier nur ein Anschauungsbeispiel und keine neue Funktion unserer L-Expr-Sprache.

**Merksatz:** Abweichende Assoziativität muss gezielt angegeben werden.

### 15. Welche Variante passt zum eigenen Parser? · 7:10

Die gestufte Grammatik und die passende direkt linksrekursive ANTLR-Grammatik können denselben gewünschten AST liefern. Ihre Parse-Trees sehen jedoch unterschiedlich aus, weil sie unterschiedliche Grammatikregeln abbilden. Deshalb muss der AST-Builder zur jeweiligen Grammatik passen. Als Nächstes schauen wir auf den Visitor: Er hilft uns, aus diesen erkannten Strukturen unsere eigenen Baumknoten zu bauen.

**Merksatz:** Unterschiedliche Parse-Trees können in denselben AST übersetzt werden.

## Video-Aufbau

**Einstieg:** Eine zweite Möglichkeit für Vorrang. Unterschiedliche Grammatiken können dieselbe Bedeutung ausdrücken.

Danach wird jeder neue Begriff am sichtbaren Beispiel eingeführt. Kapitelmarken beziehen sich auf die tatsächlich gerenderte Videodatei.

### 0:03–0:34 · Einstieg: Eine zweite Möglichkeit für Vorrang

**Ziel dieses Schritts:** Unterschiedliche Grammatiken können dieselbe Bedeutung ausdrücken.

**Auf dem Bild:** Gestuft: expr → term → atom · Alternative: direkte Linksrekursion in ANTLR 4 · Ziel bleibt derselbe passende Rechenbaum

### 0:34–1:05 · Erklärungsschritt: Linksrekursion am kleinen Beispiel

**Ziel dieses Schritts:** Die Regel verweist gleich am Anfang wieder auf sich selbst.

**Auf dem Bild:** expr beginnt seine Alternative mit expr · Direkt: kein Umweg über eine andere Regel · Links: erneuter Aufruf ganz vorn

### 1:05–1:40 · Erklärungsschritt: Warum ein einfacher Parser daran scheitert

**Ziel dieses Schritts:** Selbstaufrufe ohne Fortschritt führen bei dieser direkten Umsetzung ins Problem.

**Auf dem Bild:** parseExpr · → parseExpr · → parseExpr · Noch kein Token verbraucht

### 1:40–2:10 · Erklärungsschritt: Was ANTLR anders macht

**Ziel dieses Schritts:** ANTLR übernimmt eine passende Umformung der Regel.

**Auf dem Bild:** Direkt linksrekursive Ausdrucksregel · ANTLR erkennt und transformiert die Regel · Erzeugter Parser verarbeitet die Eingabe

### 2:10–2:39 · Erklärungsschritt: Unser kleiner ANTLR-Ausschnitt

**Ziel dieses Schritts:** Mehrere Operatorgruppen stehen in getrennten Alternativen.

**Auf dem Bild:** Erste rekursive Gruppe: * und / · Zweite rekursive Gruppe: + und − · INT: Ausgangspunkt ohne weiteren Selbstaufruf

### 2:39–3:07 · Erklärungsschritt: Die frühere rekursive Alternative bindet stärker

**Ziel dieses Schritts:** Die Reihenfolge der rekursiven Gruppen bildet den Vorrang ab.

**Auf dem Bild:** Weiter oben: * und / → stärker · Weiter unten: + und − → schwächer · INT ist die Basisalternative

### 3:07–3:35 · Erklärungsschritt: Zwei plus drei mal vier

**Ziel dieses Schritts:** Die kürzere Grammatik soll denselben richtigen Baum ergeben.

**Auf dem Bild:** 2 + (3 * 4) · 3 * 4 = 12 · 2 + 12 = 14

### 3:35–4:05 · Erklärungsschritt: Gleiche Gruppe bedeutet gleicher Vorrang

**Ziel dieses Schritts:** Gemeinsamer Vorrang und Linksassoziativität gehören beide zur Struktur.

**Auf dem Bild:** * und / stehen in derselben Alternative · 8 / 4 / 2 → (8 / 4) / 2 · Ergebnis: 1

### 4:05–4:34 · Erklärungsschritt: Warum Auslagern hier etwas ändern kann

**Ziel dieses Schritts:** Eine scheinbare Vereinfachung kann die Bedeutung verändern.

**Auf dem Bild:** Nur noch eine rekursive Alternative in expr · Keine getrennte Mal- und Plus-Stufe mehr · Die Hilfsregel erzeugt keinen eigenen Operatorvorrang

### 4:34–5:05 · Erklärungsschritt: Der sichtbare Unterschied

**Ziel dieses Schritts:** Erfolgreiche Codeerzeugung beweist noch keinen richtigen Vorrang.

**Auf dem Bild:** Getrennte Gruppen: 2 + (3 * 4) = 14 · Eine Gruppe: (2 + 3) * 4 = 20 · Gleiche Eingabe, andere Grammatikstruktur

### 5:05–5:38 · Erklärungsschritt: Indirekte Linksrekursion erkennen

**Ziel dieses Schritts:** Direkte und indirekte Linksrekursion sind verschieden.

**Auf dem Bild:** expr → expM → expr · Der Selbstbezug läuft über eine andere Regel · ANTLR 4 unterstützt diese indirekte Form nicht

### 5:38–6:10 · Denkpause: Welche Alternative muss oben stehen?

**Ziel dieses Schritts:** Die frühere rekursive Operatorgruppe bindet stärker.

**Auf dem Bild:** Gruppe A: expr (+ | −) expr · Gruppe B: expr (* | /) expr · Welche Gruppe steht zuerst?

**Denkzeit:** 5 Sekunden. Die anschließende Szene zeigt und erklärt die Lösung.

### 6:10–6:40 · Auflösung: Die passende Reihenfolge

**Ziel dieses Schritts:** Die Reihenfolge gehört bei dieser ANTLR-Form zur Bedeutung.

**Auf dem Bild:** Richtig: zuerst * /, danach + − · 2 + (3 * 4) = 14 · Vertauscht: (2 + 3) * 4 = 20

### 6:40–7:10 · Erklärungsschritt: Rechtsassoziativität ausdrücklich angeben

**Ziel dieses Schritts:** Abweichende Assoziativität muss gezielt angegeben werden.

**Auf dem Bild:** Rechtsassoziatives Beispiel: 2 ^ (3 ^ 2) · Die Eigenschaft wird ausdrücklich markiert · Potenzieren gehört nicht zu unserer L-Expr-Stufe

### 7:10–7:43 · Abschluss: Welche Variante passt zum eigenen Parser?

**Ziel dieses Schritts:** Unterschiedliche Parse-Trees können in denselben AST übersetzt werden.

**Auf dem Bild:** Grammatikvariante → ihr eigener Parse-Tree · Passender Visitor → gemeinsamer AST · Derselbe Interpreter kann diesen AST auswerten

## Individuelle visuelle Umsetzung

**Thema dieses Videos:** Direkte Linksrekursion und Vorrang in ANTLR

Digitale Lerntafel mit warmem Hintergrund `#F5F3EC` und dunkler Schrift `#192C32`. Petrol markiert den aktuellen Verarbeitungsschritt, Orange den aktiven Operanden und Violett Struktur oder Ergebnis. Kurzer Aufbau, danach ein ruhiges Bild zum Verstehen. Der dunkle Untertitelbereich bleibt vom eigentlichen Beispiel getrennt.

Die folgenden Darstellungen sind auf die tatsächlichen Beispiele jeder Szene abgestimmt.

### Szene 1: Eine zweite Möglichkeit für Vorrang

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Gestuft: expr → term → atom
- Alternative: direkte Linksrekursion in ANTLR 4
- Ziel bleibt derselbe passende Rechenbaum

**Ruhender Merksatz:** Unterschiedliche Grammatiken können dieselbe Bedeutung ausdrücken.

### Szene 2: Linksrekursion am kleinen Beispiel

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- expr beginnt seine Alternative mit expr
- Direkt: kein Umweg über eine andere Regel
- Links: erneuter Aufruf ganz vorn

**Code-Ausschnitt:**

```text
expr : expr '+' expr
     | INT;
```

**Ruhender Merksatz:** Die Regel verweist gleich am Anfang wieder auf sich selbst.

### Szene 3: Warum ein einfacher Parser daran scheitert

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- parseExpr
- → parseExpr
- → parseExpr
- Noch kein Token verbraucht

**Ruhender Merksatz:** Selbstaufrufe ohne Fortschritt führen bei dieser direkten Umsetzung ins Problem.

### Szene 4: Was ANTLR anders macht

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- Direkt linksrekursive Ausdrucksregel
- ANTLR erkennt und transformiert die Regel
- Erzeugter Parser verarbeitet die Eingabe

**Ruhender Merksatz:** ANTLR übernimmt eine passende Umformung der Regel.

### Szene 5: Unser kleiner ANTLR-Ausschnitt

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Erste rekursive Gruppe: * und /
- Zweite rekursive Gruppe: + und −
- INT: Ausgangspunkt ohne weiteren Selbstaufruf

**Code-Ausschnitt:**

```text
program : expr EOF;
expr : expr ('*' | '/') expr
     | expr ('+' | '-') expr
     | INT;
```

**Ruhender Merksatz:** Mehrere Operatorgruppen stehen in getrennten Alternativen.

### Szene 6: Die frühere rekursive Alternative bindet stärker

Eine kleine, gut lesbare Übersicht mit ausgerichteten Einträgen. Werte Schritt für Schritt zeigen; Erläuterungen außerhalb der Daten lassen.

**Sichtbare Inhalte:**

- Weiter oben: * und / → stärker
- Weiter unten: + und − → schwächer
- INT ist die Basisalternative

**Ruhender Merksatz:** Die Reihenfolge der rekursiven Gruppen bildet den Vorrang ab.

### Szene 7: Zwei plus drei mal vier

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- 2 + (3 * 4)
- 3 * 4 = 12
- 2 + 12 = 14

**Baumstruktur:**

```text
AddExpr
├─ 2
└─ MulExpr
   ├─ 3
   └─ 4
```

**Ruhender Merksatz:** Die kürzere Grammatik soll denselben richtigen Baum ergeben.

### Szene 8: Gleiche Gruppe bedeutet gleicher Vorrang

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- * und / stehen in derselben Alternative
- 8 / 4 / 2 → (8 / 4) / 2
- Ergebnis: 1

**Ruhender Merksatz:** Gemeinsamer Vorrang und Linksassoziativität gehören beide zur Struktur.

### Szene 9: Warum Auslagern hier etwas ändern kann

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Nur noch eine rekursive Alternative in expr
- Keine getrennte Mal- und Plus-Stufe mehr
- Die Hilfsregel erzeugt keinen eigenen Operatorvorrang

**Code-Ausschnitt:**

```text
expr : expr operator expr | INT;
operator : '*' | '/' | '+' | '-';
```

**Ruhender Merksatz:** Eine scheinbare Vereinfachung kann die Bedeutung verändern.

### Szene 10: Der sichtbare Unterschied

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Getrennte Gruppen: 2 + (3 * 4) = 14
- Eine Gruppe: (2 + 3) * 4 = 20
- Gleiche Eingabe, andere Grammatikstruktur

**Ruhender Merksatz:** Erfolgreiche Codeerzeugung beweist noch keinen richtigen Vorrang.

### Szene 11: Indirekte Linksrekursion erkennen

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- expr → expM → expr
- Der Selbstbezug läuft über eine andere Regel
- ANTLR 4 unterstützt diese indirekte Form nicht

**Code-Ausschnitt:**

```text
expr : expM | INT;
expM : expr '*' expr;
```

**Ruhender Merksatz:** Direkte und indirekte Linksrekursion sind verschieden.

### Szene 12: Welche Alternative muss oben stehen?

Eine klar abgegrenzte Denkfrage mit ruhigem Bild und sichtbarer Pausenaufforderung. Die Lösung erst in der folgenden Szene zeigen.

**Sichtbare Inhalte:**

- Gruppe A: expr (+ | −) expr
- Gruppe B: expr (* | /) expr
- Welche Gruppe steht zuerst?

**Ruhender Merksatz:** Die frühere rekursive Operatorgruppe bindet stärker.

### Szene 13: Die passende Reihenfolge

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Richtig: zuerst * /, danach + −
- 2 + (3 * 4) = 14
- Vertauscht: (2 + 3) * 4 = 20

**Ruhender Merksatz:** Die Reihenfolge gehört bei dieser ANTLR-Form zur Bedeutung.

### Szene 14: Rechtsassoziativität ausdrücklich angeben

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Rechtsassoziatives Beispiel: 2 ^ (3 ^ 2)
- Die Eigenschaft wird ausdrücklich markiert
- Potenzieren gehört nicht zu unserer L-Expr-Stufe

**Code-Ausschnitt:**

```text
expr : <assoc=right> expr '^' expr
     | INT;
```

**Ruhender Merksatz:** Abweichende Assoziativität muss gezielt angegeben werden.

### Szene 15: Welche Variante passt zum eigenen Parser?

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- Grammatikvariante → ihr eigener Parse-Tree
- Passender Visitor → gemeinsamer AST
- Derselbe Interpreter kann diesen AST auswerten

**Ruhender Merksatz:** Unterschiedliche Parse-Trees können in denselben AST übersetzt werden.
