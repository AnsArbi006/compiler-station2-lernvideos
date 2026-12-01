# Vorlesung 3, Video 1 von 9: L-Expr: Multiplikation, Division und unäres Minus

Termin: **23.11.2026** · Dauer: **6:53** · **14 Kapitel**

## Video-Inhalt

Vollständiger gesprochener Erklärungstext in der Reihenfolge des Videos.

### 1. Unsere kleine Sprache wächst · 0:03

Bisher konnte unsere kleine Sprache L Int mit ganzen Zahlen, Addition und Subtraktion umgehen. Jetzt bekommt sie drei neue Möglichkeiten: malnehmen, teilen und ein Vorzeichen umdrehen. Diese erweiterte Sprache heißt L Expr. Wir lernen zuerst die Schreibweise und bauen danach die passenden Rechenbäume. Du brauchst dafür noch keine neue Java-Technik.

**Merksatz:** Neue Möglichkeiten auf dem bekannten Fundament.

### 2. Erst die vertraute Schreibweise · 0:34

In unserer Lispy-Schreibweise steht die Rechenanweisung vorn in der Klammer. Das Beispiel bedeutet: Addiere zwei und drei. Die Zwei und die Drei heißen Operanden. Das sind einfach die Dinge, mit denen gerechnet wird. Eine Klammer umfasst immer eine vollständige Rechenanweisung, also einen Ausdruck.

**Merksatz:** Operator vorn, Operanden dahinter.

### 3. Multiplikation lesen · 1:01

Für Multiplikation verwenden wir ein Sternchen. Sternchen, zwei, drei innerhalb einer Klammer bedeutet also zwei mal drei. Das Ergebnis ist sechs. Du musst die Schreibweise nicht im Kopf umsortieren können: Markiere zuerst den Operator und dann seine beiden Operanden. So erkennst du Stück für Stück, was gemeint ist.

**Merksatz:** Das Sternchen ist unsere Mal-Anweisung.

### 4. Ein Ausdruck steckt im anderen · 1:29

Jetzt steht rechts keine einzelne Zahl, sondern eine ganze Addition. Bei zwei mal Klammer drei plus vier rechnen wir zuerst die innere Addition. Sie liefert sieben. Danach bleibt außen zwei mal sieben, also vierzehn. Der innere Ausdruck nimmt denselben Platz ein, an dem vorher eine einzelne Zahl stand.

**Merksatz:** Ein Operand darf selbst eine ganze Rechnung sein.

### 5. Der Baum zeigt die Aufgaben · 1:55

Unser AST ist ein Baum, der nur die Bedeutung der Rechnung enthält. Oben steht hier die Multiplikation. Links hängt die Zwei, rechts die Addition mit Drei und Vier. Der englische Klassenname MulExpr steht für Multiplikationsausdruck. Ein solcher Knoten hat zwei Kinder: einen linken und einen rechten Operanden.

**Merksatz:** Die äußere Rechnung steht über ihren Operanden.

### 6. Division kommt dazu · 2:23

Der Schrägstrich ist die Anweisung zum Teilen. Zwölf geteilt durch drei ergibt vier. Auch Division bekommt im AST einen eigenen Knotentyp: DivExpr. Genau wie bei Subtraktion darfst du die Seiten nicht vertauschen. Zwölf geteilt durch drei bedeutet etwas anderes als drei geteilt durch zwölf.

**Merksatz:** Links wird durch rechts geteilt.

### 7. Mehr als zwei Operanden · 2:49

Bei mehreren Operanden arbeiten wir schrittweise von links. Zwölf geteilt durch drei ergibt vier. Dieses Zwischenergebnis teilen wir anschließend durch zwei und erhalten zwei. Wir bilden also keine unabhängigen Zweierpaare. Das bisherige Ergebnis wird immer der linke Operand der nächsten Rechnung. Diese Bauweise heißt Links-Faltung.

**Merksatz:** Das Zwischenergebnis wandert in den nächsten Schritt.

### 8. Minus mit nur einem Operanden · 3:19

Neu ist eine Minus-Anweisung mit genau einem Operanden: Klammer auf, Minus, fünf, Klammer zu. Sie bedeutet: Drehe das Vorzeichen von fünf um. Das Ergebnis ist minus fünf. Unär bedeutet genau ein Operand. Die bekannte Subtraktion mit zwei Operanden heißt dagegen binär. Das sind Namen für die Anzahl der Operanden.

**Merksatz:** Ein Minuszeichen kann zwei unterschiedliche Aufgaben haben.

### 9. Warum steht plötzlich eine Null da? · 3:49

Für den Vorzeichenwechsel brauchen wir keinen zusätzlichen Baumtyp. Wir benutzen die vorhandene Subtraktion: null minus fünf ergibt minus fünf. Die Null steht wirklich links. Fünf minus null wäre dagegen fünf und würde das Vorzeichen nicht ändern. Wir drehen also nicht die Reihenfolge um, sondern ergänzen links eine Null.

**Merksatz:** Vorzeichenwechsel wird als null minus Operand gebaut.

### 10. Desugaring ganz einfach · 4:17

Diese Übersetzung nennt man Desugaring. Das Wort bedeutet hier: Eine bequeme Schreibweise wird in bereits vorhandene Bausteine übersetzt. Außen darfst du ein unäres Minus schreiben. Innen bekommt der Interpreter eine normale Subtraktion. Der Operand kann wiederum ein ganzer Ausdruck sein, etwa drei plus zwei. Dann bleibt dieser Ausdruck vollständig rechts hängen.

**Merksatz:** Bequeme Syntax, bekannte innere Bausteine.

### 11. Schreibweise und Bedeutung trennen · 4:48

Achte auf die Sprache, in der du gerade schreibst. In dieser Lispy-Grammatik schreibst du eine negative Zahl als geklammerte Minus-Anweisung. Eine alleinstehende Zeichenfolge minus drei passt dort nicht als Zahlenliteral. Später verwenden wir C Expr mit einer anderen Schreibweise. Dort ist minus drei ohne diese äußeren Klammern möglich.

**Merksatz:** Gleiche Bedeutung kann verschieden geschrieben werden.

### 12. Eine kleine Denkpause · 5:17

Wir setzen die beiden neuen Ideen zusammen. Links steht zwei. Rechts steht eine Minus-Anweisung mit dem einzigen Operanden drei. Überlege zuerst, welchen Wert die rechte Seite liefert. Erst dann rechnest du die äußere Multiplikation. Wenn du mehr Zeit brauchst, halte das Video kurz an.

**Merksatz:** Erst innen verstehen, dann außen rechnen.

### 13. Die Auflösung Schritt für Schritt · 5:49

Die rechte Seite wird zu null minus drei. Das ist minus drei. Die äußere Rechnung lautet deshalb zwei mal minus drei und ergibt minus sechs. Im Baum steht oben MulExpr. Sein rechtes Kind ist SubExpr mit Null und Drei. Alle Schritte passen zu Bausteinen, die wir gerade kennengelernt haben.

**Merksatz:** Der Baum enthält Multiplikation und gewöhnliche Subtraktion.

### 14. Was aus diesem Video bleiben soll · 6:16

L Expr erweitert die bisherigen Regeln. In den Unterlagen stehen alte und neue Regeln teilweise getrennt; für eine vollständige Grammatik führen wir ihre Alternativen zusammen. Multiplikation und Division bekommen eigene binäre Baumknoten. Unäres Minus wird zu null minus Operand. Als Nächstes bringen wir dem Interpreter bei, die neuen Baumknoten tatsächlich auszurechnen.

**Merksatz:** Schreibweise, Baum und Ausführung bleiben getrennte Aufgaben.

## Video-Aufbau

**Einstieg:** Unsere kleine Sprache wächst. Neue Möglichkeiten auf dem bekannten Fundament.

Danach wird jeder neue Begriff am sichtbaren Beispiel eingeführt. Kapitelmarken beziehen sich auf die tatsächlich gerenderte Videodatei.

### 0:03–0:34 · Einstieg: Unsere kleine Sprache wächst

**Ziel dieses Schritts:** Neue Möglichkeiten auf dem bekannten Fundament.

**Auf dem Bild:** Bisher: Zahlen, + und − · Neu: ×, ÷ und Vorzeichenwechsel · L-Int → L-Expr

### 0:34–1:01 · Erklärungsschritt: Erst die vertraute Schreibweise

**Ziel dieses Schritts:** Operator vorn, Operanden dahinter.

**Auf dem Bild:** (+ 2 3) · Anweisung: addieren · Operanden: 2 und 3

### 1:01–1:29 · Erklärungsschritt: Multiplikation lesen

**Ziel dieses Schritts:** Das Sternchen ist unsere Mal-Anweisung.

**Auf dem Bild:** (* 2 3) · 2 × 3 = 6 · * bedeutet Multiplikation

### 1:29–1:55 · Erklärungsschritt: Ein Ausdruck steckt im anderen

**Ziel dieses Schritts:** Ein Operand darf selbst eine ganze Rechnung sein.

**Auf dem Bild:** (* 2 (+ 3 4)) · (+ 3 4) → 7 · (* 2 7) → 14

### 1:55–2:23 · Erklärungsschritt: Der Baum zeigt die Aufgaben

**Ziel dieses Schritts:** Die äußere Rechnung steht über ihren Operanden.

**Auf dem Bild:** MulExpr: Multiplikation · AddExpr: Addition · IntLiteral: eine geschriebene ganze Zahl

### 2:23–2:49 · Erklärungsschritt: Division kommt dazu

**Ziel dieses Schritts:** Links wird durch rechts geteilt.

**Auf dem Bild:** (/ 12 3) → 12 ÷ 3 → 4 · DivExpr(links, rechts) · Reihenfolge der Operanden bleibt erhalten

### 2:49–3:19 · Erklärungsschritt: Mehr als zwei Operanden

**Ziel dieses Schritts:** Das Zwischenergebnis wandert in den nächsten Schritt.

**Auf dem Bild:** (/ 12 3 2) · 12 ÷ 3 = 4 · 4 ÷ 2 = 2 · AST: Div(Div(12, 3), 2)

### 3:19–3:49 · Erklärungsschritt: Minus mit nur einem Operanden

**Ziel dieses Schritts:** Ein Minuszeichen kann zwei unterschiedliche Aufgaben haben.

**Auf dem Bild:** (- 5) → Vorzeichenwechsel → −5 · (- 8 3) → Subtraktion → 5 · unär: 1 Operand · binär: 2 Operanden

### 3:49–4:17 · Erklärungsschritt: Warum steht plötzlich eine Null da?

**Ziel dieses Schritts:** Vorzeichenwechsel wird als null minus Operand gebaut.

**Auf dem Bild:** (- 5) · SubExpr(IntLiteral(0), IntLiteral(5)) · 0 − 5 = −5

### 4:17–4:48 · Erklärungsschritt: Desugaring ganz einfach

**Ziel dieses Schritts:** Bequeme Syntax, bekannte innere Bausteine.

**Auf dem Bild:** (- (+ 3 2)) · 0 − (3 + 2) = −5 · Kein neuer AST-Typ für unäres Minus nötig

### 4:48–5:17 · Erklärungsschritt: Schreibweise und Bedeutung trennen

**Ziel dieses Schritts:** Gleiche Bedeutung kann verschieden geschrieben werden.

**Auf dem Bild:** Lispy: (- 3) · Lispy: -3 ist hier kein einzelnes INT · C-Expr später: -3

### 5:17–5:49 · Denkpause: Eine kleine Denkpause

**Ziel dieses Schritts:** Erst innen verstehen, dann außen rechnen.

**Auf dem Bild:** (* 2 (- 3)) · Schritt 1: Welchen Wert liefert (- 3)? · Schritt 2: Was ergibt die Multiplikation?

**Denkzeit:** 5 Sekunden. Die anschließende Szene zeigt und erklärt die Lösung.

### 5:49–6:16 · Auflösung: Die Auflösung Schritt für Schritt

**Ziel dieses Schritts:** Der Baum enthält Multiplikation und gewöhnliche Subtraktion.

**Auf dem Bild:** (- 3) → 0 − 3 → −3 · 2 × (−3) = −6 · Ergebnis: −6

### 6:16–6:50 · Abschluss: Was aus diesem Video bleiben soll

**Ziel dieses Schritts:** Schreibweise, Baum und Ausführung bleiben getrennte Aufgaben.

**Auf dem Bild:** Grammatik: alte und neue Alternativen zusammenführen · Neue AST-Knoten: MulExpr und DivExpr · Unäres Minus: SubExpr(0, Operand) · Nächster Schritt: den Interpreter erweitern

## Individuelle visuelle Umsetzung

**Thema dieses Videos:** L-Expr: Multiplikation, Division und unäres Minus

Digitale Lerntafel mit warmem Hintergrund `#F5F3EC` und dunkler Schrift `#192C32`. Petrol markiert den aktuellen Verarbeitungsschritt, Orange den aktiven Operanden und Violett Struktur oder Ergebnis. Kurzer Aufbau, danach ein ruhiges Bild zum Verstehen. Der dunkle Untertitelbereich bleibt vom eigentlichen Beispiel getrennt.

Die folgenden Darstellungen sind auf die tatsächlichen Beispiele jeder Szene abgestimmt.

### Szene 1: Unsere kleine Sprache wächst

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- Bisher: Zahlen, + und −
- Neu: ×, ÷ und Vorzeichenwechsel
- L-Int → L-Expr

**Ruhender Merksatz:** Neue Möglichkeiten auf dem bekannten Fundament.

### Szene 2: Erst die vertraute Schreibweise

Große Rechenzeichen und, wo passend, getrennte Token-Kästchen. Das im Skript ausgewählte Zeichen orange markieren und die Leserichtung eindeutig beibehalten.

**Sichtbare Inhalte:**

- (+ 2 3)
- Anweisung: addieren
- Operanden: 2 und 3

**Token-Reihe:** `(` · `+` · `2` · `3` · `)`

**Aktive Markierung:** `+` an Position 2.

**Ruhender Merksatz:** Operator vorn, Operanden dahinter.

### Szene 3: Multiplikation lesen

Große Rechenzeichen und, wo passend, getrennte Token-Kästchen. Das im Skript ausgewählte Zeichen orange markieren und die Leserichtung eindeutig beibehalten.

**Sichtbare Inhalte:**

- (* 2 3)
- 2 × 3 = 6
- * bedeutet Multiplikation

**Token-Reihe:** `(` · `*` · `2` · `3` · `)`

**Aktive Markierung:** `*` an Position 2.

**Ruhender Merksatz:** Das Sternchen ist unsere Mal-Anweisung.

### Szene 4: Ein Ausdruck steckt im anderen

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- (* 2 (+ 3 4))
- (+ 3 4) → 7
- (* 2 7) → 14

**Ruhender Merksatz:** Ein Operand darf selbst eine ganze Rechnung sein.

### Szene 5: Der Baum zeigt die Aufgaben

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- MulExpr: Multiplikation
- AddExpr: Addition
- IntLiteral: eine geschriebene ganze Zahl

**Baumstruktur:**

```text
MulExpr
├─ 2
└─ AddExpr
   ├─ 3
   └─ 4
```

**Ruhender Merksatz:** Die äußere Rechnung steht über ihren Operanden.

### Szene 6: Division kommt dazu

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- (/ 12 3) → 12 ÷ 3 → 4
- DivExpr(links, rechts)
- Reihenfolge der Operanden bleibt erhalten

**Ruhender Merksatz:** Links wird durch rechts geteilt.

### Szene 7: Mehr als zwei Operanden

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- (/ 12 3 2)
- 12 ÷ 3 = 4
- 4 ÷ 2 = 2
- AST: Div(Div(12, 3), 2)

**Ruhender Merksatz:** Das Zwischenergebnis wandert in den nächsten Schritt.

### Szene 8: Minus mit nur einem Operanden

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- (- 5) → Vorzeichenwechsel → −5
- (- 8 3) → Subtraktion → 5
- unär: 1 Operand · binär: 2 Operanden

**Ruhender Merksatz:** Ein Minuszeichen kann zwei unterschiedliche Aufgaben haben.

### Szene 9: Warum steht plötzlich eine Null da?

Den Ablauf geometrisch in Leserichtung aufbauen. Petrol kennzeichnet den aktuellen Verarbeitungsschritt; fertig erklärte Schritte bleiben zum Vergleich sichtbar.

**Sichtbare Inhalte:**

- (- 5)
- SubExpr(IntLiteral(0), IntLiteral(5))
- 0 − 5 = −5

**Ruhender Merksatz:** Vorzeichenwechsel wird als null minus Operand gebaut.

### Szene 10: Desugaring ganz einfach

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- (- (+ 3 2))
- 0 − (3 + 2) = −5
- Kein neuer AST-Typ für unäres Minus nötig

**Baumstruktur:**

```text
SubExpr
├─ 0
└─ AddExpr
   ├─ 3
   └─ 2
```

**Ruhender Merksatz:** Bequeme Syntax, bekannte innere Bausteine.

### Szene 11: Schreibweise und Bedeutung trennen

Zwei eindeutig beschriftete Ansichten nebeneinander. Gemeinsame Bestandteile an derselben Position halten und den entscheidenden Unterschied hervorheben.

**Sichtbare Inhalte:**

- Lispy: (- 3)
- Lispy: -3 ist hier kein einzelnes INT
- C-Expr später: -3

**Ruhender Merksatz:** Gleiche Bedeutung kann verschieden geschrieben werden.

### Szene 12: Eine kleine Denkpause

Eine klar abgegrenzte Denkfrage mit ruhigem Bild und sichtbarer Pausenaufforderung. Die Lösung erst in der folgenden Szene zeigen.

**Sichtbare Inhalte:**

- (* 2 (- 3))
- Schritt 1: Welchen Wert liefert (- 3)?
- Schritt 2: Was ergibt die Multiplikation?

**Ruhender Merksatz:** Erst innen verstehen, dann außen rechnen.

### Szene 13: Die Auflösung Schritt für Schritt

Den Baum von der Wurzel zu seinen Kindern aufbauen. Links und rechts bleiben räumlich eindeutig; Verbindungen und Knotenfarben machen die Struktur sichtbar.

**Sichtbare Inhalte:**

- (- 3) → 0 − 3 → −3
- 2 × (−3) = −6
- Ergebnis: −6

**Baumstruktur:**

```text
MulExpr
├─ 2
└─ SubExpr
   ├─ 0
   └─ 3
```

**Ruhender Merksatz:** Der Baum enthält Multiplikation und gewöhnliche Subtraktion.

### Szene 14: Was aus diesem Video bleiben soll

Ruhige, klar getrennte Begriffsflächen. Die Punkte werden nacheinander sichtbar; der Merksatz bleibt als Orientierung stehen.

**Sichtbare Inhalte:**

- Grammatik: alte und neue Alternativen zusammenführen
- Neue AST-Knoten: MulExpr und DivExpr
- Unäres Minus: SubExpr(0, Operand)
- Nächster Schritt: den Interpreter erweitern

**Ruhender Merksatz:** Schreibweise, Baum und Ausführung bleiben getrennte Aufgaben.
