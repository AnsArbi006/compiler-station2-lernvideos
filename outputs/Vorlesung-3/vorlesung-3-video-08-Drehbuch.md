# Vorlesung 3, Video 8 von 9: Mit dem ANTLR-Visitor einen AST bauen

Termin: **23.11.2026** · Dauer: **8:14** · **16 Kapitel**

## Video-Inhalt

Vollständiger gesprochener Erklärungstext in der Reihenfolge des Videos.

### 1. Zwei Bäume mit unterschiedlichen Aufgaben · 0:03

ANTLR liefert uns einen Parse-Tree. Dieser Baum zeigt, wie die Eingabe zu den Grammatikregeln passt, einschließlich vieler technischer Zwischenschritte. Unser Interpreter erwartet dagegen einen AST mit Bausteinen wie IntLiteral und AddExpr. Wir brauchen deshalb eine Übersetzung vom einen Baum in den anderen. Diese Übersetzung übernimmt unser AST-Builder.

**Merksatz:** Der Builder übersetzt erkannte Grammatikstruktur in unsere Bedeutungsknoten.

### 2. Ein Besucher mit passenden Werkzeugen · 0:33

Visitor bedeutet Besucher. Stell dir vor, wir besuchen jeden wichtigen Knoten des Parse-Trees und wissen für jede Variante, was wir daraus bauen möchten. Bei einer Zahl bauen wir einen Zahlenknoten. Bei einer Addition besuchen wir erst die Operanden und verbinden deren Ergebnisse. ANTLR kann die passenden Visitor-Schnittstellen und eine Basisklasse dafür erzeugen.

**Merksatz:** Ein Visitor ordnet jeder erkannten Variante eine Verarbeitung zu.

### 3. Labels liefern die passenden Methodennamen · 1:03

Unsere Grammatikvarianten heißen durch ihre Labels intLit und addExpr. Dazu erzeugt ANTLR unter anderem die Methoden visitIntLit und visitAddExpr. Wir schreiben eine eigene Klasse, die von LispyBaseVisitor erbt, und ersetzen die Methoden, in denen wir konkrete AST-Knoten bauen wollen. Ersetzen heißt in Java wieder Überschreiben einer geerbten Methode.

**Merksatz:** Die Grammatiklabels bestimmen, wo unsere Verarbeitung ansetzt.

### 4. Was steckt in ctx? · 1:32

Eine Besuchsmethode bekommt ein Kontextobjekt, oft kurz ctx genannt. Dieses Objekt enthält die erkannten Bestandteile genau dieser Regel oder Alternative. Beim Zahlenkontext können wir das INT-Token abfragen. Beim Additionskontext erhalten wir die erkannten Operanden. Du kannst ctx zunächst als geordnetes Paket mit den Teilen der gerade besuchten Eingabe verstehen.

**Merksatz:** Der Kontext gibt gezielten Zugriff auf die erkannten Bestandteile.

### 5. Eine geschriebene Zahl umwandeln · 2:04

Bei einer Zahl brauchen wir keine weiteren Ausdruckskinder zu besuchen. Wir holen mit getText den gelesenen Text, zum Beispiel zweiundvierzig. Integer Punkt parseInt wandelt diesen Text in eine Java-Zahl um. Danach erzeugen wir einen IntLiteral-Knoten mit dieser Zahl. Wir haben damit einen AST-Baustein gebaut, noch kein Ergebnis des Interpreters.

**Merksatz:** Aus dem Zahlen-Token entsteht ein Blatt unseres AST.

### 6. Eine Addition enthält mehrere Ausdruckskinder · 2:33

Bei der Eingabe Plus, eins, zwei, drei innerhalb einer Klammer enthält der Additionskontext drei eform-Kinder. Der Aufruf ctx Punkt eform liefert deshalb eine Liste. Diese Liste enthält zunächst Parse-Tree-Kontexte, keine fertigen AST-Knoten. Für jedes Kind müssen wir erst unseren Visitor aufrufen und dessen Ergebnis erhalten.

**Merksatz:** Jedes Ausdruckskind wird zuerst selbst in einen AST übersetzt.

### 7. Warum wir visit aufrufen · 3:03

Die allgemeine Methode visit wählt für den tatsächlichen Kindtyp die passende Besuchsmethode. Ein Zahlenkind gelangt zu visitIntLit, eine verschachtelte Addition zu visitAddExpr. Wir müssen das bei jedem Aufruf nicht selbst erraten. Intern unterstützt der Knoten diese Auswahl über accept. Diese automatische Auswahl heißt Dispatch, also Weiterleitung zur passenden Verarbeitung.

**Merksatz:** Visit leitet den Knoten an die passende Methode weiter.

### 8. Auch verschachtelte Rechnungen funktionieren · 3:35

Wenn ein Operand selbst eine Addition ist, ruft visit für diesen Operanden wieder unsere Additionsmethode auf. Diese besucht wiederum ihre eigenen Kinder. So entsteht der AST von innen nach außen. Würden wir stattdessen jedes Kind starr an visitAddExpr schicken, passte das schon für eine einfache Zahl nicht. Der tatsächliche Kindtyp muss entscheiden.

**Merksatz:** Rekursive Besuche verarbeiten auch ganze Teilrechnungen.

### 9. Drei Operanden, aber binäre AST-Knoten · 4:03

Unsere AddExpr-Knoten haben immer genau zwei Kinder. Aus den drei Operanden eins, zwei und drei können wir daher nicht einen Knoten mit drei Kindern machen. Wir beginnen mit dem ersten Operanden. Danach verbinden wir ihn mit dem zweiten zu AddExpr. Diesen bisherigen Baum verbinden wir anschließend mit dem dritten. Das ist die vertraute Links-Faltung.

**Merksatz:** Mehrere Operanden werden durch mehrere binäre Knoten verbunden.

### 10. Die Schleife verständlich lesen · 4:33

Die Variable result hält den bisher gebauten Baum. Zu Beginn ist das der erste übersetzte Operand. In jedem weiteren Schritt nehmen wir den nächsten Operanden dazu und bauen einen neuen AddExpr. Links bleibt der bisherige Baum, rechts kommt der neue Operand hin. Die Grammatik garantiert uns hier bereits mindestens zwei Operanden.

**Merksatz:** Der Baum wächst bei jedem Schritt um einen binären Knoten.

### 11. Derselbe Gedanke in der Kurzschreibweise · 5:01

In den Unterlagen wird diese Verarbeitung teilweise mit Streams und reduce geschrieben. Ein Stream verarbeitet die Elemente einer Folge. Reduce führt sie schrittweise zu einem Ergebnis zusammen. AddExpr mit zwei Doppelpunkten und new bezeichnet dabei den Bau eines AddExpr aus zwei Teilen. Für unser Verständnis reicht zunächst die ausgeschriebene Schleife mit demselben linken Aufbau.

**Merksatz:** Die Kurzschreibweise ersetzt keinen zusätzlichen fachlichen Schritt.

### 12. Welchen Typ liefert ein Visitor zurück? · 5:33

Der Typ in den spitzen Klammern der Visitor-Basisklasse beschreibt den Rückgabetyp ihrer Besuchsmethoden. Wenn unser Builder ausschließlich Ausdrucksknoten liefert, ist Expr eine genaue Wahl. Die Unterlagen verwenden Object, weil spätere Sprachstufen weitere Arten von Ergebnissen benötigen. Object ist allgemeiner; dadurch muss an den passenden Stellen geprüft werden, ob tatsächlich ein Expr zurückkam.

**Merksatz:** Der Rückgabetyp bestimmt, was Besuchsmethoden liefern dürfen.

### 13. Was die Hilfsmethode asExpr tut · 6:06

AsExpr prüft ein allgemeines Ergebnis. Ist es wirklich ein Expr, gibt die Hilfsmethode es als Ausdruck zurück. Andernfalls meldet sie einen Fehler. Damit können wir Ergebnisse eines Object-Visitors gezielt als AST-Ausdrücke verwenden. Eine überschriebene Methode darf außerdem den genaueren Rückgabetyp Expr angeben. Java nennt diese Spezialisierung einen kovarianten Rückgabetyp.

**Merksatz:** AsExpr sichert die erwartete Art des Visitor-Ergebnisses ab.

### 14. Welcher Baum entsteht? · 6:40

Wir üben den Baumaufbau, noch ohne etwas auszurechnen. Die Operanden eins, zwei und drei liegen bereits als AST-Knoten vor. Unser Builder verwendet die beschriebene Links-Faltung. Wo steht die Drei im fertigen Baum? Und welche beiden Zahlen verbindet der innere AddExpr-Knoten? Halte das Video kurz an und zeichne bei Bedarf drei kleine Kreise.

**Merksatz:** Beim Baumaufbau geht es zunächst um Struktur, nicht um den Zahlenwert.

### 15. Der fertige Additionsbaum · 7:16

Der innere AddExpr verbindet eins und zwei. Der äußere AddExpr erhält diesen ganzen Knoten links und die Drei rechts. Erst wenn der Interpreter später diesen Baum auswertet, entsteht sechs. Dasselbe Bauprinzip ist für Subtraktion besonders wichtig, weil ein anders gruppierter Baum dort auch einen anderen Zahlenwert liefern kann.

**Merksatz:** Der Builder baut die Rechnung, der Interpreter führt sie aus.

### 16. Was im nächsten Schritt noch fehlt · 7:44

Wir kennen nun die Verarbeitung von Zahlen und Operationen. Eine Gefahr bleibt: Die erzeugte Basisklasse hat ein Standardverhalten für nicht überschriebene Besuchsmethoden. Dieses baut unsere Operationen nicht selbst zusammen. Im nächsten Video prüfen wir Startregeln und Klammern, bei denen sonst ein leerer Rückgabewert entstehen kann.

**Merksatz:** Ein funktionierender Builder braucht bewusst ausgewählte Rückgaben.

## Video-Aufbau

**Einstieg:** Zwei Bäume mit unterschiedlichen Aufgaben. Der Builder übersetzt erkannte Grammatikstruktur in unsere Bedeutungsknoten.

Danach wird jeder neue Begriff am sichtbaren Beispiel eingeführt. Kapitelmarken beziehen sich auf die tatsächlich gerenderte Videodatei.

### 0:03–0:33 · Einstieg: Zwei Bäume mit unterschiedlichen Aufgaben

**Ziel dieses Schritts:** Der Builder übersetzt erkannte Grammatikstruktur in unsere Bedeutungsknoten.

**Auf dem Bild:** Eingabe: (+ 1 2 3) · ANTLR → Parse-Tree · Unser Builder → AST · Interpreter → Wert

### 0:33–1:03 · Erklärungsschritt: Ein Besucher mit passenden Werkzeugen

**Ziel dieses Schritts:** Ein Visitor ordnet jeder erkannten Variante eine Verarbeitung zu.

**Auf dem Bild:** Zahlenvariante besuchen → IntLiteral bauen · Additionsvariante besuchen → Kinder verbinden · ANTLR erzeugt die passenden Besuchsmethoden

### 1:03–1:32 · Erklärungsschritt: Labels liefern die passenden Methodennamen

**Ziel dieses Schritts:** Die Grammatiklabels bestimmen, wo unsere Verarbeitung ansetzt.

**Auf dem Bild:** #intLit → visitIntLit · #addExpr → visitAddExpr · Eigene Methoden liefern eigene AST-Knoten

### 1:32–2:04 · Erklärungsschritt: Was steckt in ctx?

**Ziel dieses Schritts:** Der Kontext gibt gezielten Zugriff auf die erkannten Bestandteile.

**Auf dem Bild:** ctx: Kontext der gerade erkannten Variante · ctx.INT(): enthaltenes Zahlen-Token · ctx.eform(): enthaltene Ausdruckskinder

### 2:04–2:33 · Erklärungsschritt: Eine geschriebene Zahl umwandeln

**Ziel dieses Schritts:** Aus dem Zahlen-Token entsteht ein Blatt unseres AST.

**Auf dem Bild:** Token-Text: "42" · Java-Zahl: 42 · AST-Knoten: IntLiteral(42)

### 2:33–3:03 · Erklärungsschritt: Eine Addition enthält mehrere Ausdruckskinder

**Ziel dieses Schritts:** Jedes Ausdruckskind wird zuerst selbst in einen AST übersetzt.

**Auf dem Bild:** ctx.eform() → drei Ausdruckskontexte · visit(erstes Kind) → IntLiteral(1) · visit(zweites Kind) → IntLiteral(2) · visit(drittes Kind) → IntLiteral(3)

### 3:03–3:35 · Erklärungsschritt: Warum wir visit aufrufen

**Ziel dieses Schritts:** Visit leitet den Knoten an die passende Methode weiter.

**Auf dem Bild:** visit(kind) · Zahlenkontext → visitIntLit · Additionskontext → visitAddExpr · Intern: kind.accept(this)

### 3:35–4:03 · Erklärungsschritt: Auch verschachtelte Rechnungen funktionieren

**Ziel dieses Schritts:** Rekursive Besuche verarbeiten auch ganze Teilrechnungen.

**Auf dem Bild:** (+ 1 (+ 2 3)) · Rechtes Kind ist selbst eine Addition · visit wählt dort wieder visitAddExpr

### 4:03–4:33 · Erklärungsschritt: Drei Operanden, aber binäre AST-Knoten

**Ziel dieses Schritts:** Mehrere Operanden werden durch mehrere binäre Knoten verbunden.

**Auf dem Bild:** Operanden: [1, 2, 3] · Start: 1 · Dann: Add(1, 2) · Dann: Add(Add(1, 2), 3)

### 4:33–5:01 · Erklärungsschritt: Die Schleife verständlich lesen

**Ziel dieses Schritts:** Der Baum wächst bei jedem Schritt um einen binären Knoten.

**Auf dem Bild:** result: bisher gebauter AST · Links: bisheriger AST · Rechts: nächster Operand

### 5:01–5:33 · Erklärungsschritt: Derselbe Gedanke in der Kurzschreibweise

**Ziel dieses Schritts:** Die Kurzschreibweise ersetzt keinen zusätzlichen fachlichen Schritt.

**Auf dem Bild:** Schleife: result = new AddExpr(result, next) · Unterlagen: reduce(AddExpr::new) · Beide bauen hier den Baum schrittweise von links

### 5:33–6:06 · Erklärungsschritt: Welchen Typ liefert ein Visitor zurück?

**Ziel dieses Schritts:** Der Rückgabetyp bestimmt, was Besuchsmethoden liefern dürfen.

**Auf dem Bild:** BaseVisitor<Expr>: nur Ausdrucksergebnisse · BaseVisitor<Object>: allgemeinere Ergebnisse · Unterlagen: Object für spätere Erweiterungen

### 6:06–6:40 · Erklärungsschritt: Was die Hilfsmethode asExpr tut

**Ziel dieses Schritts:** AsExpr sichert die erwartete Art des Visitor-Ergebnisses ab.

**Auf dem Bild:** Object-Ergebnis prüfen · Expr → als Ausdruck weiterverwenden · Etwas anderes → verständlich scheitern

### 6:40–7:16 · Denkpause: Welcher Baum entsteht?

**Ziel dieses Schritts:** Beim Baumaufbau geht es zunächst um Struktur, nicht um den Zahlenwert.

**Auf dem Bild:** Eingabe: (+ 1 2 3) · Links-Faltung mit binären AddExpr-Knoten · Wo steht die 3? · Welche Kinder hat der innere AddExpr?

**Denkzeit:** 5 Sekunden. Die anschließende Szene zeigt und erklärt die Lösung.

### 7:16–7:44 · Auflösung: Der fertige Additionsbaum

**Ziel dieses Schritts:** Der Builder baut die Rechnung, der Interpreter führt sie aus.

**Auf dem Bild:** Innerer Knoten: Add(1, 2) · Äußerer Knoten: Add(bisheriger Baum, 3) · Erst der Interpreter berechnet 6

### 7:44–8:11 · Abschluss: Was im nächsten Schritt noch fehlt

**Ziel dieses Schritts:** Ein funktionierender Builder braucht bewusst ausgewählte Rückgaben.

**Auf dem Bild:** Zahl → IntLiteral bauen · Operation → Kinder besuchen und verbinden · visit wählt die passende Besuchsmethode · Nächster Schritt: Standardverhalten gezielt prüfen

## Individuelle visuelle Umsetzung

**Thema dieses Videos:** Mit dem ANTLR-Visitor einen AST bauen

Digitale Lerntafel mit warmem Hintergrund `#F5F3EC` und dunkler Schrift `#192C32`. Petrol markiert den aktuellen Verarbeitungsschritt, Orange den aktiven Operanden und Violett Struktur oder Ergebnis. Kurzer Aufbau, danach ein ruhiges Bild zum Verstehen. Der dunkle Untertitelbereich bleibt vom eigentlichen Beispiel getrennt.

Die folgenden Darstellungen sind auf die tatsächlichen Beispiele jeder Szene abgestimmt.

### Szene 1: Zwei Bäume mit unterschiedlichen Aufgaben

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- Eingabe: (+ 1 2 3)
- ANTLR → Parse-Tree
- Unser Builder → AST
- Interpreter → Wert

**Ruhender Merksatz:** Der Builder übersetzt erkannte Grammatikstruktur in unsere Bedeutungsknoten.

### Szene 2: Ein Besucher mit passenden Werkzeugen

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- Zahlenvariante besuchen → IntLiteral bauen
- Additionsvariante besuchen → Kinder verbinden
- ANTLR erzeugt die passenden Besuchsmethoden

**Ruhender Merksatz:** Ein Visitor ordnet jeder erkannten Variante eine Verarbeitung zu.

### Szene 3: Labels liefern die passenden Methodennamen

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- #intLit → visitIntLit
- #addExpr → visitAddExpr
- Eigene Methoden liefern eigene AST-Knoten

**Code-Ausschnitt:**

```text
class AstBuilder
    extends LispyBaseVisitor<Object> {
  // passende visit-Methoden überschreiben
}
```

**Ruhender Merksatz:** Die Grammatiklabels bestimmen, wo unsere Verarbeitung ansetzt.

### Szene 4: Was steckt in ctx?

Eine kleine, gut lesbare Übersicht mit ausgerichteten Einträgen. Werte Schritt für Schritt zeigen; Erläuterungen außerhalb der Daten lassen.

**Sichtbare Inhalte:**

- ctx: Kontext der gerade erkannten Variante
- ctx.INT(): enthaltenes Zahlen-Token
- ctx.eform(): enthaltene Ausdruckskinder

**Ruhender Merksatz:** Der Kontext gibt gezielten Zugriff auf die erkannten Bestandteile.

### Szene 5: Eine geschriebene Zahl umwandeln

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Token-Text: "42"
- Java-Zahl: 42
- AST-Knoten: IntLiteral(42)

**Code-Ausschnitt:**

```text
String text = ctx.INT().getText();
int value = Integer.parseInt(text);
return new IntLiteral(value);
```

**Ruhender Merksatz:** Aus dem Zahlen-Token entsteht ein Blatt unseres AST.

### Szene 6: Eine Addition enthält mehrere Ausdruckskinder

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- ctx.eform() → drei Ausdruckskontexte
- visit(erstes Kind) → IntLiteral(1)
- visit(zweites Kind) → IntLiteral(2)
- visit(drittes Kind) → IntLiteral(3)

**Ruhender Merksatz:** Jedes Ausdruckskind wird zuerst selbst in einen AST übersetzt.

### Szene 7: Warum wir visit aufrufen

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- visit(kind)
- Zahlenkontext → visitIntLit
- Additionskontext → visitAddExpr
- Intern: kind.accept(this)

**Ruhender Merksatz:** Visit leitet den Knoten an die passende Methode weiter.

### Szene 8: Auch verschachtelte Rechnungen funktionieren

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- (+ 1 (+ 2 3))
- Rechtes Kind ist selbst eine Addition
- visit wählt dort wieder visitAddExpr

**Baumstruktur:**

```text
AddExpr
├─ 1
└─ AddExpr
   ├─ 2
   └─ 3
```

**Ruhender Merksatz:** Rekursive Besuche verarbeiten auch ganze Teilrechnungen.

### Szene 9: Drei Operanden, aber binäre AST-Knoten

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- Operanden: [1, 2, 3]
- Start: 1
- Dann: Add(1, 2)
- Dann: Add(Add(1, 2), 3)

**Ruhender Merksatz:** Mehrere Operanden werden durch mehrere binäre Knoten verbunden.

### Szene 10: Die Schleife verständlich lesen

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- result: bisher gebauter AST
- Links: bisheriger AST
- Rechts: nächster Operand

**Code-Ausschnitt:**

```text
Expr result = ops.get(0);
for (int i = 1; i < ops.size(); i++) {
  result = new AddExpr(result, ops.get(i));
}
return result;
```

**Ruhender Merksatz:** Der Baum wächst bei jedem Schritt um einen binären Knoten.

### Szene 11: Derselbe Gedanke in der Kurzschreibweise

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Schleife: result = new AddExpr(result, next)
- Unterlagen: reduce(AddExpr::new)
- Beide bauen hier den Baum schrittweise von links

**Ruhender Merksatz:** Die Kurzschreibweise ersetzt keinen zusätzlichen fachlichen Schritt.

### Szene 12: Welchen Typ liefert ein Visitor zurück?

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- BaseVisitor<Expr>: nur Ausdrucksergebnisse
- BaseVisitor<Object>: allgemeinere Ergebnisse
- Unterlagen: Object für spätere Erweiterungen

**Ruhender Merksatz:** Der Rückgabetyp bestimmt, was Besuchsmethoden liefern dürfen.

### Szene 13: Was die Hilfsmethode asExpr tut

Kurzer, großer Code-Ausschnitt ohne künstlichen Editorrahmen. Zeilen nacheinander ergänzen, ausdrücklich markierte Zeilen hervorheben und die Erklärung vom Code trennen.

**Sichtbare Inhalte:**

- Object-Ergebnis prüfen
- Expr → als Ausdruck weiterverwenden
- Etwas anderes → verständlich scheitern

**Code-Ausschnitt:**

```text
Expr asExpr(Object value) {
  if (value instanceof Expr e) return e;
  throw new IllegalArgumentException(
      "Ausdruck erwartet");
}
```

**Ruhender Merksatz:** AsExpr sichert die erwartete Art des Visitor-Ergebnisses ab.

### Szene 14: Welcher Baum entsteht?

Eine klar abgegrenzte Denkfrage mit ruhigem Bild und sichtbarer Pausenaufforderung. Die Lösung erst in der folgenden Szene zeigen.

**Sichtbare Inhalte:**

- Eingabe: (+ 1 2 3)
- Links-Faltung mit binären AddExpr-Knoten
- Wo steht die 3?
- Welche Kinder hat der innere AddExpr?

**Ruhender Merksatz:** Beim Baumaufbau geht es zunächst um Struktur, nicht um den Zahlenwert.

### Szene 15: Der fertige Additionsbaum

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- Innerer Knoten: Add(1, 2)
- Äußerer Knoten: Add(bisheriger Baum, 3)
- Erst der Interpreter berechnet 6

**Baumstruktur:**

```text
AddExpr
├─ AddExpr
│  ├─ 1
│  └─ 2
└─ 3
```

**Ruhender Merksatz:** Der Builder baut die Rechnung, der Interpreter führt sie aus.

### Szene 16: Was im nächsten Schritt noch fehlt

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- Zahl → IntLiteral bauen
- Operation → Kinder besuchen und verbinden
- visit wählt die passende Besuchsmethode
- Nächster Schritt: Standardverhalten gezielt prüfen

**Ruhender Merksatz:** Ein funktionierender Builder braucht bewusst ausgewählte Rückgaben.
