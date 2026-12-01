# Vorlesung 1, Video 3 von 6: Vom Parse-Tree zum AST

Termin: **09.11.2026** · Dauer: **7:56** · **16 Kapitel**

## Video-Inhalt

Vollständiger gesprochener Erklärungstext in der Reihenfolge des Videos.

### 1. Warum überhaupt ein Baum? · 0:03

Die Eingabe Minus, Klammer Plus, eins, zwei, dann drei, enthält eine Rechnung in einer Rechnung. Eine flache Liste von Zahlen reicht nicht, um diese Beziehungen klar festzuhalten. Deshalb zeichnen wir einen Baum. Er zeigt, welche Operation welche Teile zusammenfasst. Genau diese Struktur muss später auch unser Programm speichern.

**Merksatz:** Ein Baum hält fest, welche Teile zusammengehören.

### 2. Wurzel, Kinder und Blätter · 0:33

Ein Baum besteht aus Knoten und Verbindungen. Der oberste Knoten heißt Wurzel. Die direkt darunter verbundenen Knoten heißen seine Kinder. Ein Knoten ohne weitere Kinder heißt Blatt. Unser Minus steht oben. Die Addition ist sein linkes Kind, die Drei sein rechtes. Die Eins und die Zwei liegen unter dem Plus.

**Merksatz:** Die Wurzel beschreibt den gesamten Ausdruck.

### 3. Der genaue Grammatikbaum · 1:01

Wenn wir die Anwendung der Grammatikregeln festhalten, entsteht ein konkreter Syntaxbaum. Man nennt ihn auch Parse Tree. Darin stehen die Regelbegriffe und die tatsächlichen Token. Er dokumentiert also sehr genau, wie der Eingabetext zur Grammatik passt. Auch Klammern und die Markierung für das Eingabeende gehören zu dieser konkreten Sicht.

**Merksatz:** Der Parse-Tree erklärt den Aufbau nach der Grammatik.

### 4. Ein kleiner Parse-Tree · 1:31

Damit das Bild übersichtlich bleibt, sehen wir zunächst nur die Addition eins plus zwei. Die Ausdrucksregel hat die Kinder öffnende Klammer, Plus, erster Ausdruck, zweiter Ausdruck und schließende Klammer. Die beiden kleinen Ausdrücke stehen hier jeweils für eine Zahl. Der Baum enthält damit auch Teile, die selbst nichts ausrechnen.

**Merksatz:** Der konkrete Baum bewahrt die Schreibweise.

### 5. Was brauchen wir zum Rechnen? · 1:58

Für die Berechnung brauchen wir die Addition und ihre beiden Operanden. Die Klammern müssen dann keine eigenen Knoten mehr sein. Ihre wichtigste Information, nämlich die Gruppierung, steckt bereits in den Verbindungen. Auch Hilfsnamen aus der Grammatik können wegfallen. Wir behalten die wesentliche Struktur und lassen unnötige Schreibdetails weg.

**Merksatz:** Die Gruppierung bleibt in den Kanten erhalten.

### 6. AST bedeutet abstrakter Syntaxbaum · 2:27

Dieser vereinfachte Baum heißt abstrakter Syntaxbaum. Die englische Abkürzung lautet A S T. Abstrakt bedeutet hier: Wir konzentrieren uns auf die wesentliche Struktur. Bei unserem Beispiel bleibt außen die Subtraktion. Links hängt die Addition mit eins und zwei. Rechts hängt die Drei. Die Bedeutung der Klammerung geht dabei nicht verloren.

**Merksatz:** Der AST speichert die wesentliche Ausdrucksstruktur.

### 7. Drei Sorten von Knoten · 2:56

Wir brauchen in Ell Int drei Knotensorten. Int Literal steht für eine direkt angegebene ganze Zahl. Add Expression steht für eine Addition. Sub Expression steht für eine Subtraktion. Die englischen Namen siehst du im Code abgekürzt. Ein Zahlenknoten speichert eine Zahl. Die beiden Operationsknoten speichern jeweils zwei Kinder.

**Merksatz:** Drei Knotensorten reichen für diese Sprachstufe.

### 8. Ein gemeinsamer Typ für alle Ausdrücke · 3:26

Die drei Sorten gehören alle zur Gruppe der Ausdrücke. Dafür verwenden wir in Java den gemeinsamen Typ Expression, im Code kurz Expr. Ein Interface beschreibt hier diese gemeinsame Zugehörigkeit. Es legt fest: Ein Zahlenknoten ist ein Ausdruck, und auch ein Additions- oder Subtraktionsknoten ist ein Ausdruck. Wir können sie einheitlich behandeln.

**Merksatz:** Expr fasst die möglichen Ausdrucksknoten zusammen.

### 9. Was ist ein Record? · 3:57

Ein Record ist eine kurze Java Schreibweise für einen Datenträger. Wir nennen die Daten, die gespeichert werden sollen, direkt in der Deklaration. Java liefert dazu unter anderem den passenden Konstruktor und Zugriffsmethoden. Für unseren Zahlenknoten brauchen wir nur ein Feld mit dem Namen value. Darin liegt die gespeicherte ganze Zahl.

**Merksatz:** Der Record beschreibt, welche Daten der Knoten trägt.

### 10. Ein Objekt tatsächlich erzeugen · 4:27

Die Record Deklaration ist der Bauplan. Mit new erzeugen wir einen konkreten Knoten nach diesem Bauplan. Wenn wir new Int Literal mit der Zahl eins aufrufen, entsteht ein Zahlenknoten, der eins speichert. Er steht anschließend im Syntaxbaum. Das ist noch nicht die Ausführung einer Rechnung, sondern das Anlegen ihrer Beschreibung.

**Merksatz:** Ein erzeugter AST-Knoten ist ein Stück Programmbeschreibung.

### 11. Warum haben Kinder den Typ Expr? · 4:54

Im Additionsrecord heißen die beiden Datenfelder left und right, also links und rechts. Beide haben den Typ Expr. Deshalb darf dort eine Zahl stehen, aber ebenso eine ganze weitere Addition oder Subtraktion. Genau dadurch kann der Baum verschachtelt wachsen. Die gleiche Knotendefinition funktioniert also auch für deutlich größere Ausdrücke.

**Merksatz:** Expr als Kindtyp erlaubt vollständige Teilbäume.

### 12. Den Baum von unten aufbauen · 5:24

Wir legen zuerst die drei Zahlenknoten an. Danach verbinden wir eins und zwei mit einem Additionsknoten. Diese vollständige Addition wird anschließend das linke Kind einer neuen Subtraktion. Rechts kommt die Drei hin. Achte darauf: Wir verbinden Beschreibungen zu einer größeren Beschreibung. Dabei wird die Summe noch nicht ausgerechnet.

**Merksatz:** Von den Blättern zur Wurzel entsteht der vollständige AST.

### 13. Struktur ist noch kein Ergebnis · 5:53

Der fertige Baum sagt: Addiere eins und zwei, und ziehe danach drei ab. Er ist aber noch nicht der Ergebniswert null. Das Ausrechnen übernimmt später der Interpreter. Diese Trennung ist hilfreich, weil wir einen Baum vorher anschauen, prüfen oder verändern können, ohne seine Beschreibung schon durch das Ergebnis zu ersetzen.

**Merksatz:** Ein AST beschreibt eine Rechnung; er ist nicht ihr Ergebnis.

### 14. Die abstrakte Grammatik lesen · 6:21

Auch die möglichen Baumformen lassen sich als Regeln zusammenfassen. Ein Ausdruck ist entweder ein Zahlenknoten, eine Addition mit zwei Ausdrücken oder eine Subtraktion mit zwei Ausdrücken. Diese Regel beschreibt unsere Datenstruktur. Sie fordert keine geschriebenen Klammerzeichen. Die konkrete Grammatik und diese abstrakte Grammatik beantworten deshalb unterschiedliche Fragen.

**Merksatz:** Die abstrakte Grammatik beschreibt die Baumformen.

### 15. Welcher Knoten gehört ganz nach oben? · 6:52

Zeichne im Kopf den Baum für Plus, eins, Klammer Minus, fünf, zwei. Welche Operation steht an der Wurzel? Welcher der beiden Operanden ist wieder ein zusammengesetzter Ausdruck? Du musst noch kein Java schreiben. Suche zuerst nur die äußere Operation und danach ihre beiden vollständigen Teile.

**Merksatz:** Beginne mit der äußersten Operation.

### 16. Auflösung: Die äußere Operation bleibt oben · 7:24

Die Wurzel ist die Addition. Links steht der Zahlenknoten eins. Rechts steht eine Subtraktion mit fünf und zwei als Kindern. Die innere Operation wird nicht zur Wurzel, nur weil sie zuerst ausgerechnet werden muss. Der Baum zeigt Zugehörigkeit. Die Reihenfolge der Auswertung lernen wir anschließend am Interpreter kennen.

**Merksatz:** Äußere Operation oben; innere Operation als Teilbaum.

## Video-Aufbau

**Einstieg:** Warum überhaupt ein Baum?. Ein Baum hält fest, welche Teile zusammengehören.

Danach wird jeder neue Begriff am sichtbaren Beispiel eingeführt. Kapitelmarken beziehen sich auf die tatsächlich gerenderte Videodatei.

### 0:03–0:33 · Einstieg: Warum überhaupt ein Baum?

**Ziel dieses Schritts:** Ein Baum hält fest, welche Teile zusammengehören.

**Auf dem Bild:** (- (+ 1 2) 3) · Außen: Subtraktion · Linker Teil: Addition · Rechter Teil: Zahl 3

### 0:33–1:01 · Erklärungsschritt: Wurzel, Kinder und Blätter

**Ziel dieses Schritts:** Die Wurzel beschreibt den gesamten Ausdruck.

**Auf dem Bild:** Wurzel: äußeres Minus · Kinder: Addition und Zahl 3 · Blätter: Zahlen 1, 2 und 3

### 1:01–1:31 · Erklärungsschritt: Der genaue Grammatikbaum

**Ziel dieses Schritts:** Der Parse-Tree erklärt den Aufbau nach der Grammatik.

**Auf dem Bild:** Parse-Tree = konkreter Syntaxbaum · Enthält Regeln wie lint und eform · Enthält Token: Klammern, Operatoren, Zahlen · Zeigt die genaue Grammatikstruktur

### 1:31–1:58 · Erklärungsschritt: Ein kleiner Parse-Tree

**Ziel dieses Schritts:** Der konkrete Baum bewahrt die Schreibweise.

**Auf dem Bild:** Ausschnitt für (+ 1 2) · eform(1) und eform(2): je ein Zahlen-Ausdruck · Klammern sind eigene Token

### 1:58–2:27 · Erklärungsschritt: Was brauchen wir zum Rechnen?

**Ziel dieses Schritts:** Die Gruppierung bleibt in den Kanten erhalten.

**Auf dem Bild:** Behalten: Operationen · Behalten: Zahlen und ihre Beziehungen · Weglassen: Klammer-Token · Weglassen: Grammatik-Hilfsnamen und EOF

### 2:27–2:56 · Erklärungsschritt: AST bedeutet abstrakter Syntaxbaum

**Ziel dieses Schritts:** Der AST speichert die wesentliche Ausdrucksstruktur.

**Auf dem Bild:** AST = abstrakter Syntaxbaum · Keine eigenen Klammerknoten · Gruppierung bleibt unverändert

### 2:56–3:26 · Erklärungsschritt: Drei Sorten von Knoten

**Ziel dieses Schritts:** Drei Knotensorten reichen für diese Sprachstufe.

**Auf dem Bild:** IntLiteral: eine Zahl · AddExpr: Addition mit zwei Kindern · SubExpr: Subtraktion mit zwei Kindern

### 3:26–3:57 · Erklärungsschritt: Ein gemeinsamer Typ für alle Ausdrücke

**Ziel dieses Schritts:** Expr fasst die möglichen Ausdrucksknoten zusammen.

**Auf dem Bild:** Expr = gemeinsamer Ausdruckstyp · Alle drei Knotensorten gehören dazu

### 3:57–4:27 · Erklärungsschritt: Was ist ein Record?

**Ziel dieses Schritts:** Der Record beschreibt, welche Daten der Knoten trägt.

**Auf dem Bild:** Record = kompakter Datenträger · value speichert die Zahl · implements Expr: gehört zu den Ausdrücken

### 4:27–4:54 · Erklärungsschritt: Ein Objekt tatsächlich erzeugen

**Ziel dieses Schritts:** Ein erzeugter AST-Knoten ist ein Stück Programmbeschreibung.

**Auf dem Bild:** Deklaration: Bauplan für Zahlenknoten · new: konkreten Knoten erzeugen · Gespeicherte Zahl: 1

### 4:54–5:24 · Erklärungsschritt: Warum haben Kinder den Typ Expr?

**Ziel dieses Schritts:** Expr als Kindtyp erlaubt vollständige Teilbäume.

**Auf dem Bild:** left: linker Ausdruck · right: rechter Ausdruck · Ein Kind darf selbst wieder Kinder haben

### 5:24–5:53 · Erklärungsschritt: Den Baum von unten aufbauen

**Ziel dieses Schritts:** Von den Blättern zur Wurzel entsteht der vollständige AST.

**Auf dem Bild:** Erst die Zahlenknoten · Dann die Addition · Dann die äußere Subtraktion

### 5:53–6:21 · Erklärungsschritt: Struktur ist noch kein Ergebnis

**Ziel dieses Schritts:** Ein AST beschreibt eine Rechnung; er ist nicht ihr Ergebnis.

**Auf dem Bild:** AST: SubExpr mit einem AddExpr als linkem Kind · Beschreibung: (1 + 2) − 3 · Ergebnis nach Auswertung: 0

### 6:21–6:52 · Erklärungsschritt: Die abstrakte Grammatik lesen

**Ziel dieses Schritts:** Die abstrakte Grammatik beschreibt die Baumformen.

**Auf dem Bild:** Konkrete Grammatik: Wie sieht die Eingabe aus? · Abstrakte Grammatik: Wie sieht der AST aus?

### 6:52–7:24 · Denkpause: Welcher Knoten gehört ganz nach oben?

**Ziel dieses Schritts:** Beginne mit der äußersten Operation.

**Auf dem Bild:** (+ 1 (- 5 2)) · Was ist die Wurzel? · Welche Kinder hat die Wurzel?

**Denkzeit:** 5 Sekunden. Die anschließende Szene zeigt und erklärt die Lösung.

### 7:24–7:53 · Abschluss: Auflösung: Die äußere Operation bleibt oben

**Ziel dieses Schritts:** Äußere Operation oben; innere Operation als Teilbaum.

**Auf dem Bild:** Wurzel: AddExpr · Links: IntLiteral(1) · Rechts: vollständige SubExpr

## Individuelle visuelle Umsetzung

**Thema dieses Videos:** Vom Parse-Tree zum AST

Digitale Lerntafel mit warmem Hintergrund `#F5F3EC` und dunkler Schrift `#192C32`. Petrol markiert den aktuellen Verarbeitungsschritt, Orange den aktiven Operanden und Violett Struktur oder Ergebnis. Kurzer Aufbau, danach ein ruhiges Bild zum Verstehen. Der dunkle Untertitelbereich bleibt vom eigentlichen Beispiel getrennt.

Die folgenden Darstellungen sind auf die tatsächlichen Beispiele jeder Szene abgestimmt.

### Szene 1: Warum überhaupt ein Baum?

Große Rechenzeichen und, wo passend, getrennte Token-Kästchen. Das im Skript ausgewählte Zeichen orange markieren und die Leserichtung eindeutig beibehalten.

**Sichtbare Inhalte:**

- (- (+ 1 2) 3)
- Außen: Subtraktion
- Linker Teil: Addition
- Rechter Teil: Zahl 3

**Ruhender Merksatz:** Ein Baum hält fest, welche Teile zusammengehören.

### Szene 2: Wurzel, Kinder und Blätter

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- Wurzel: äußeres Minus
- Kinder: Addition und Zahl 3
- Blätter: Zahlen 1, 2 und 3

**Baumstruktur:**

```text
−
├─ +
│  ├─ 1
│  └─ 2
└─ 3
```

**Ruhender Merksatz:** Die Wurzel beschreibt den gesamten Ausdruck.

### Szene 3: Der genaue Grammatikbaum

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- Parse-Tree = konkreter Syntaxbaum
- Enthält Regeln wie lint und eform
- Enthält Token: Klammern, Operatoren, Zahlen
- Zeigt die genaue Grammatikstruktur

**Ruhender Merksatz:** Der Parse-Tree erklärt den Aufbau nach der Grammatik.

### Szene 4: Ein kleiner Parse-Tree

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- Ausschnitt für (+ 1 2)
- eform(1) und eform(2): je ein Zahlen-Ausdruck
- Klammern sind eigene Token

**Baumstruktur:**

```text
eform
├─ (
├─ +
├─ eform
│  └─ INT:1
├─ eform
│  └─ INT:2
└─ )
```

**Ruhender Merksatz:** Der konkrete Baum bewahrt die Schreibweise.

### Szene 5: Was brauchen wir zum Rechnen?

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Behalten: Operationen
- Behalten: Zahlen und ihre Beziehungen
- Weglassen: Klammer-Token
- Weglassen: Grammatik-Hilfsnamen und EOF

**Ruhender Merksatz:** Die Gruppierung bleibt in den Kanten erhalten.

### Szene 6: AST bedeutet abstrakter Syntaxbaum

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- AST = abstrakter Syntaxbaum
- Keine eigenen Klammerknoten
- Gruppierung bleibt unverändert

**Baumstruktur:**

```text
SubExpr
├─ AddExpr
│  ├─ IntLiteral(1)
│  └─ IntLiteral(2)
└─ IntLiteral(3)
```

**Ruhender Merksatz:** Der AST speichert die wesentliche Ausdrucksstruktur.

### Szene 7: Drei Sorten von Knoten

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- IntLiteral: eine Zahl
- AddExpr: Addition mit zwei Kindern
- SubExpr: Subtraktion mit zwei Kindern

**Ruhender Merksatz:** Drei Knotensorten reichen für diese Sprachstufe.

### Szene 8: Ein gemeinsamer Typ für alle Ausdrücke

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Expr = gemeinsamer Ausdruckstyp
- Alle drei Knotensorten gehören dazu

**Code-Ausschnitt:**

```text
interface Expr {}
```

**Ruhender Merksatz:** Expr fasst die möglichen Ausdrucksknoten zusammen.

### Szene 9: Was ist ein Record?

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Record = kompakter Datenträger
- value speichert die Zahl
- implements Expr: gehört zu den Ausdrücken

**Code-Ausschnitt:**

```text
record IntLiteral(int value)
    implements Expr {}
```

**Ruhender Merksatz:** Der Record beschreibt, welche Daten der Knoten trägt.

### Szene 10: Ein Objekt tatsächlich erzeugen

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Deklaration: Bauplan für Zahlenknoten
- new: konkreten Knoten erzeugen
- Gespeicherte Zahl: 1

**Code-Ausschnitt:**

```text
Expr one = new IntLiteral(1);
```

**Ruhender Merksatz:** Ein erzeugter AST-Knoten ist ein Stück Programmbeschreibung.

### Szene 11: Warum haben Kinder den Typ Expr?

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- left: linker Ausdruck
- right: rechter Ausdruck
- Ein Kind darf selbst wieder Kinder haben

**Code-Ausschnitt:**

```text
record AddExpr(Expr left, Expr right)
    implements Expr {}
record SubExpr(Expr left, Expr right)
    implements Expr {}
```

**Ruhender Merksatz:** Expr als Kindtyp erlaubt vollständige Teilbäume.

### Szene 12: Den Baum von unten aufbauen

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Erst die Zahlenknoten
- Dann die Addition
- Dann die äußere Subtraktion

**Code-Ausschnitt:**

```text
Expr one = new IntLiteral(1);
Expr two = new IntLiteral(2);
Expr three = new IntLiteral(3);
Expr sum = new AddExpr(one, two);
Expr whole = new SubExpr(sum, three);
```

**Ruhender Merksatz:** Von den Blättern zur Wurzel entsteht der vollständige AST.

### Szene 13: Struktur ist noch kein Ergebnis

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- AST: SubExpr mit einem AddExpr als linkem Kind
- Beschreibung: (1 + 2) − 3
- Ergebnis nach Auswertung: 0

**Ruhender Merksatz:** Ein AST beschreibt eine Rechnung; er ist nicht ihr Ergebnis.

### Szene 14: Die abstrakte Grammatik lesen

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Konkrete Grammatik: Wie sieht die Eingabe aus?
- Abstrakte Grammatik: Wie sieht der AST aus?

**Code-Ausschnitt:**

```text
Expr = IntLiteral(Int)
     | AddExpr(Expr, Expr)
     | SubExpr(Expr, Expr)
```

**Ruhender Merksatz:** Die abstrakte Grammatik beschreibt die Baumformen.

### Szene 15: Welcher Knoten gehört ganz nach oben?

Eine klar abgegrenzte Denkfrage mit ruhigem Bild und sichtbarer Pausenaufforderung. Die Lösung erst in der folgenden Szene zeigen.

**Sichtbare Inhalte:**

- (+ 1 (- 5 2))
- Was ist die Wurzel?
- Welche Kinder hat die Wurzel?

**Ruhender Merksatz:** Beginne mit der äußersten Operation.

### Szene 16: Auflösung: Die äußere Operation bleibt oben

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- Wurzel: AddExpr
- Links: IntLiteral(1)
- Rechts: vollständige SubExpr

**Baumstruktur:**

```text
AddExpr
├─ IntLiteral(1)
└─ SubExpr
   ├─ IntLiteral(5)
   └─ IntLiteral(2)
```

**Ruhender Merksatz:** Äußere Operation oben; innere Operation als Teilbaum.
