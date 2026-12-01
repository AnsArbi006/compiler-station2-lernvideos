const abschlussFragen = [
  {
    id: 1,
    topic: "Sprachstufen",
    film: 1,
    prompt: "Was ist jeweils die kleinste Sprachstufe aus dem Kurs, die den Ausdruck genau in dieser Schreibweise erlaubt?",
    code: "A   (- 13 4)\nB   13 * 4",
    options: ["A in C-Int, B in C-Expr", "A in L-Int, B in C-Int", "A in L-Int, B in C-Expr", "A in L-Expr, B in L-Expr"],
    correct: 2,
    explanations: [
      "Bei A steht das Minus direkt nach der öffnenden Klammer vor beiden Zahlen. In C-Int würde dieselbe Rechnung 13 - 4 heißen. Für B passt C-Expr.",
      "A passt zu L-Int. Bei B stimmt die C-Schreibweise, doch die Int-Stufe kennt als Rechenzeichen nur Plus und Minus. Für den Stern brauchst du C-Expr.",
      "A schreibt den Operator vor die beiden Operanden. Das ist Lispy, und für Subtraktion genügt L-Int. B schreibt den Stern zwischen die Zahlen. Diese Infix-Schreibweise mit Multiplikation gehört zu C-Expr.",
      "L-Expr könnte A lesen, aber dafür reicht bereits L-Int. Für B verlangt Lispy die Schreibweise (* 13 4). Der gegebene Text gehört zu C-Expr."
    ],
    takeaway: "Die Position des Operators verrät die Schreibweise. Die erlaubten Operationen bestimmen die benötigte Sprachstufe."
  },
  {
    id: 2,
    topic: "Gültige Syntax",
    film: 1,
    prompt: "Für diese Aufgabe gilt ein Ausschnitt aus L-Int ohne Vorzeichenminus. Welche Eingabe kann die folgende Grammatik als ganzes Programm lesen? Das + direkt hinter e bedeutet „mindestens eine Wiederholung“.",
    code: "start ::= e EOF\ne     ::= INT | '(' '+' e e+ ')' | '(' '-' e e+ ')'",
    options: ["(- (+ 2 3) 4 1)", "(+ 7)", "(- 8 3) 1", "(7 + 2)"],
    correct: 0,
    explanations: [
      "Innen hat die Addition die zwei Operanden 2 und 3. Außen zählt die ganze Klammer (+ 2 3) als ein Operand. Zusammen mit 4 und 1 hat das Minus drei Operanden. Nach der letzten Klammer endet die Eingabe.",
      "Die 7 erfüllt das erste e. Für e+ fehlt mindestens ein weiterer Ausdruck. Beim Lesen der schließenden Klammer erwartet der Parser also noch einen Operanden.",
      "Die Subtraktion allein wäre gültig. Danach verlangt start das Eingabeende EOF. Die übrige 1 ist ein weiteres INT und verletzt genau diese Bedingung.",
      "Nach der öffnenden Klammer erlauben beide Klammeralternativen nur ein Plus oder Minus. Hier kommt die 7 zuerst. Lispy schreibt diese Addition als (+ 7 2)."
    ],
    takeaway: "Prüfe vom Startsymbol bis EOF. Ein geklammerter Teilausdruck kann selbst ein Operand sein."
  },
  {
    id: 3,
    topic: "AST und Interpreter",
    film: 1,
    prompt: "Der L-Expr-Interpreter rechnet mit ganzen Zahlen. Welcher Lösungsweg passt zu diesem Programm?",
    code: "(/ (- 11) (+ 2 2))",
    options: ["11 / 4 ergibt 2.", "4 / (0 - 11) ergibt 0.", "(0 - 11) / 4 ergibt -3.", "(0 - 11) / 4 ergibt -2."],
    correct: 3,
    explanations: [
      "(- 11) hat einen Operanden und kehrt sein Vorzeichen um. Im Kurs-AST wird daraus eine Subtraktion mit 0 als linkem Kind. Deshalb kommt im Zähler -11 an.",
      "Der erste Operand der äußeren Division ist der Zähler. Die Addition steht an zweiter Stelle und liefert den Nenner 4. Bei einer Division ändert das Vertauschen der Kinder den Wert.",
      "Du hast die richtigen Kinder und das richtige Vorzeichen. -11 / 4 wäre als Dezimalzahl -2,75. Die Ganzzahldivision schneidet Richtung null ab, also bei -2.",
      "Im Baum wird (- 11) zu 0 - 11. Die Addition im rechten Teilbaum ergibt 4. Die Division erhält links -11 und rechts 4. Von -2,75 bleibt durch das Abschneiden Richtung null der Wert -2."
    ],
    takeaway: "Erst beide Kinder auswerten. Bei Minus und Division die Reihenfolge der Kinder beibehalten."
  },
  {
    id: 4,
    topic: "Lexer und Cursor",
    film: 2,
    prompt: "Der Lexer hat 6 und + bereits ausgegeben. Für das nächste Zahlentoken setzt er start auf 2. Wo steht current nach der Ziffernschleife, und welches Lexem entsteht?",
    code: "Index    0 1 2 3 4 5 6\nZeichen  6 + 2 0 4 - 8\n\nwhile (current < source.length()\n       && Character.isDigit(source.charAt(current))) {\n    current++;\n}",
    options: ["current = 4, Lexem „20“", "current = 5, Lexem „204“", "current = 6, Lexem „204-“", "current = 5, Lexem „6+204“"],
    correct: 1,
    explanations: [
      "Bei Index 4 steht eine 4. Sie ist noch eine Ziffer, also läuft der Schleifenrumpf ein weiteres Mal. Erst am Minus auf Index 5 scheitert die Bedingung.",
      "Die Schleife erhöht current bei der 2, der 0 und der 4. Auf Index 5 schaut sie das Minus nur an. substring(2, 5) liefert die Zeichen der Indizes 2, 3 und 4, also 204. Das Minus bleibt für den nächsten Aufruf stehen.",
      "Das Minus wird beim Prüfen angesehen. Da es keine Ziffer ist, wird der Schleifenrumpf für das Minus überhaupt nicht ausgeführt. current bleibt auf Index 5.",
      "Das wäre substring(0, 5). start wurde für genau dieses Token auf 2 gesetzt. Die schon verarbeiteten Zeichen 6 und + gehören zu den früheren Tokens."
    ],
    takeaway: "current zeigt auf das nächste ungelesene Zeichen. Das Ende von substring(start, current) zählt nicht mit."
  },
  {
    id: 5,
    topic: "Java-Lexer schreiben",
    film: 2,
    prompt: "start steht auf der ersten Ziffer des aktuellen Tokens. current steht auf dem ersten Zeichen nach der Zahl oder am Eingabeende. Welche einzelne Java-Zeile gibt jetzt das fertige Token zurück?",
    code: 'record Token(String art, String lexem) {}\n\n// Ausschnitt aus einer Methode mit Rückgabetyp Token\n// Beispiel: source = "6+204", start = 2, current = 5',
    options: [
      'return new Token("INT", source.substring(0, current));',
      'return new Token("INT", source.substring(start, current));',
      'return new Token(source.substring(start, current), "INT");',
      'return new Token("INT", source.substring(start, current + 1));'
    ],
    correct: 1,
    explanations: [
      "Mit Startindex 0 käme hier das Lexem 6+204 heraus. Beim zweiten Zahlentoken brauchst du seinen eigenen Anfang auf Index 2.",
      "Die record-Zeile definiert den Typ einmal. new Token erzeugt hier ein einzelnes Exemplar. Sein erstes Feld enthält die Art INT, das zweite die gerade gelesene Zeichenfolge 204.",
      "Beide Felder sind Strings, deshalb kann diese Zeile kompilieren. Sie würde aber die Art auf 204 und das Lexem auf INT setzen. Eine spätere Prüfung auf die Art INT würde das Zahlentoken verfehlen.",
      "current steht hier bereits am Ende des Strings. current + 1 wäre Index 6 und damit eine ungültige Endposition. Steht ein Operator hinter einer Zahl, würde diese Variante den Operator mit ins Lexem nehmen."
    ],
    takeaway: "record definiert den Tokentyp einmal. new Token(Art, Lexem) erzeugt für jeden Treffer ein Exemplar."
  },
  {
    id: 6,
    topic: "Kommentare und EOF",
    film: 2,
    prompt: "Der C-Expr-Lexer hat beide Schrägstriche schon verbraucht. Die Datei endet direkt hinter der 3. Dort liefert peek() das Nullzeichen und advance() bleibt stehen. Welche Schleife überspringt den Kommentar und hält am Zeilenumbruch oder am Dateiende an?",
    code: "8 // ignoriert: 17 + 3",
    options: [
      "while (peek() != '\\n') { advance(); }",
      "while (!isAtEnd() || peek() != '\\n') { advance(); }",
      "while (!isAtEnd() && peek() != '\\n') { advance(); }",
      "while (!isAtEnd() && Character.isWhitespace(peek())) { advance(); }"
    ],
    correct: 2,
    explanations: [
      "Ohne abschließenden Zeilenumbruch bleibt die Bedingung wahr. Das Nullzeichen am Dateiende ist kein Zeilenumbruch, und advance() kann dort nicht mehr vorrücken. So bleibt die Schleife hängen.",
      "Bei einem Zeilenumbruch mitten in der Datei bleibt !isAtEnd() wahr. Das Oder reicht dann zum Weiterlaufen und die Schleife überspringt sogar die nächste Codezeile.",
      "Solange ein Zeichen da ist und es kein Zeilenumbruch ist, darf advance() es überspringen. Am Dateiende ist schon der linke Teil falsch. Java prüft peek() dann gar nicht mehr. Übrig bleiben das Token für 8 und EOF.",
      "Diese Schleife nimmt höchstens das Leerzeichen nach den Schrägstrichen mit. Beim i von ignoriert hält sie an. Auch Buchstaben, Ziffern und Operatoren im Kommentar müssen übersprungen werden."
    ],
    takeaway: "Ein Zeilenkommentar endet am Zeilenumbruch oder am Dateiende. Teste beide Fälle."
  },
  {
    id: 7,
    topic: "Linksfaktorisierung",
    film: 3,
    prompt: "Ein vorhersagender Parser sieht am Anfang nur das nächste Token. Welche äquivalente Regel lässt ihn die beiden folgenden Alternativen mit einem Token Lookahead unterscheiden? x steht für einen Operanden.",
    code: "p ::= '(' '+' x x ')' | '(' '*' x x ')'",
    options: [
      "p ::= '(' op x x ')'\nop ::= '+' | '*'",
      "p ::= '(' '+' x x ')' | '(' '*' x x ')' | x",
      "p ::= op '(' x x ')'\nop ::= '+' | '*'",
      "p ::= '(' op x ')'\nop ::= '+' | '*'"
    ],
    correct: 0,
    explanations: [
      "Die öffnende Klammer kommt in beiden ursprünglichen Alternativen zuerst. Der Parser liest sie einmal. Erst bei op entscheidet er anhand des jetzt sichtbaren Plus oder Sterns. Operandenanzahl und Reihenfolge bleiben erhalten.",
      "Die ersten zwei Alternativen konkurrieren weiterhin beim Blick auf die öffnende Klammer. Zudem lässt diese Fassung ein einzelnes x als p zu, das vorher nicht erlaubt war.",
      "Jetzt könnte der Parser den Operator sofort sehen, aber die Eingaben hätten eine andere Reihenfolge. Ursprünglich stand die Klammer vor dem Operator.",
      "Das Herausziehen der Klammer funktioniert. Die neue Regel verlangt jedoch nur einen Operanden. Die ursprüngliche Regel verlangt genau zwei."
    ],
    takeaway: "Bei gemeinsamen Anfangstokens den gemeinsamen Teil einmal lesen und erst danach entscheiden."
  },
  {
    id: 8,
    topic: "Linksrekursion",
    film: 3,
    prompt: "Ein direkter Java-Nachbau der ersten Alternative ruft parseSum() sofort erneut auf. Welche Umsetzung erkennt dieselben Zahlenketten und baut den für Subtraktion gewünschten linksassoziativen Baum?",
    code: "sum ::= sum '-' INT | INT",
    options: [
      "Lies INT und genau ein Paar aus Minus und INT.",
      "Rufe parseSum() auf, bis das aktuelle Token kein INT mehr ist.",
      "Lies INT. Hinter einem Minus wird die ganze restliche sum zum rechten Kind.",
      "Lies INT. Für jedes folgende Minus und INT wird der bisherige Baum zum linken Kind."
    ],
    correct: 3,
    explanations: [
      "Die Grammatik erlaubt die einzelne 9 genauso wie 9 - 3 - 1. Genau ein Paar würde beide Fälle ausschließen.",
      "Alle diese Aufrufe sehen denselben Cursor, solange davor niemand ein Token verbraucht. Deshalb kann der rekursive Aufruf keine spätere Position erreichen.",
      "So landen bei 9 - 3 - 1 die letzten beiden Zahlen gemeinsam rechts. Das ergibt 9 - (3 - 1) = 7. Der gewünschte Baum ergibt (9 - 3) - 1 = 5.",
      "Die erste Zahl ist die Basis. Anschließend wiederholt der Parser das Stück '-' INT beliebig oft. Bei 9 - 3 - 1 wird erst Sub(9, 3) gebaut und dann genau dieser Baum zum linken Kind des zweiten Minus."
    ],
    takeaway: "Linksrekursion im handgeschriebenen Parser durch eine Basis und eine Schleife ersetzen. Den Baum dabei links weiterbauen."
  },
  {
    id: 9,
    topic: "FIRST und FOLLOW",
    film: 3,
    prompt: "parseRest() wählt seine Alternative mit FIRST und FOLLOW. Was soll es bei A und B direkt nach der ersten Zahl tun? ε steht für die leere Folge.",
    code: "start ::= '(' INT rest ')' EOF\nrest  ::= ',' INT rest | ε\n\nA   (2)\nB   (2 7)",
    options: [
      "Bei A und B ε wählen, weil vorne kein Komma steht.",
      "Bei A ε wählen. Bei B einen Syntaxfehler melden.",
      "Bei A die schließende Klammer in parseRest() verbrauchen. Bei B ε wählen.",
      "Bei A einen Syntaxfehler melden. Bei B die 7 als weiteres Listenelement lesen."
    ],
    correct: 1,
    explanations: [
      "Eine fehlende Übereinstimmung mit dem Komma genügt nicht für ε. Nach rest ist hier nur die schließende Klammer erlaubt. Die 7 kann daher keine legale Fortsetzung sein.",
      "FIRST der nichtleeren Alternative enthält das Komma. Für ε prüfst du FOLLOW(rest), hier die schließende Klammer. Bei A kehrt parseRest() ohne Verbrauch zurück. Bei B passt die 7 zu keiner Wahl.",
      "Die schließende Klammer gehört zur Regel start. Würde rest sie mitnehmen, fände start an ihrer Stelle schon EOF. Bei B gehört INT außerdem nicht zu FOLLOW(rest).",
      "Nach der ersten Zahl darf die Liste enden. Für jedes weitere Element verlangt die Regel zuerst ein Komma. A ist deshalb zulässig, B fehlt das Komma."
    ],
    takeaway: "Eine leere Alternative darf zurückkehren, wenn der Lookahead ein erlaubtes Folgetoken ist."
  },
  {
    id: 10,
    topic: "Aufrufe im RD-Parser",
    film: 4,
    prompt: "parseExpr() hat 7 und das Plus verarbeitet und wartet auf seinen rechten Term. parseAtom() hat gerade die 2 gelesen und an parseTerm() zurückgegeben. Was passiert mit dem folgenden Minus?",
    code: "7 + 5 * 2 - 1\n          ↑\n      nächstes Token",
    options: [
      "parseAtom() nimmt das Minus mit und macht aus der gelesenen 2 die Zahl -2.",
      "parseTerm() baut Sub(2, 1) und hängt diesen Baum rechts unter den Stern.",
      "parseTerm() gibt Mul(5, 2) zurück. parseExpr() kann anschließend das Minus lesen.",
      "parseExpr() beginnt die gesamte Eingabe erneut und überspringt dabei das Produkt."
    ],
    correct: 2,
    explanations: [
      "parseAtom() hat seinen Aufruf mit der 2 beendet. Ein Vorzeichenminus stünde am Anfang eines erwarteten Operanden. Hier ist der Operand schon vollständig.",
      "Die Term-Schleife verarbeitet Multiplikation und Division. Würde sie das Minus einbauen, bekämst du die falsche Bindung 5 * (2 - 1).",
      "parseTerm() hat die Kinder 5 und 2 und baut daraus das Produkt. Es sieht das Minus, beendet seine Schleife und lässt den Cursor darauf stehen. Der wartende Aufruf von parseExpr() erhält das Produkt, baut die Addition fertig und kann dann das Minus konsumieren.",
      "Die Aufrufe teilen sich einen Cursor. Bei der Rückgabe setzt parseExpr() an der aktuellen Position fort und hat sowohl die linke 7 als auch den zurückgegebenen Produktbaum zur Verfügung."
    ],
    takeaway: "Eine Methode lässt einen fremden Operator stehen. Ihr Aufrufer erhält den fertigen Teilbaum und denselben Cursor."
  },
  {
    id: 11,
    topic: "Assoziativität in Java",
    film: 4,
    prompt: "match(SLASH) verbraucht genau einen passenden Schrägstrich. Welche Zeile im Schleifenrumpf baut den richtigen AST für 48 / 4 / 3? Div nimmt zuerst das linke und dann das rechte Kind.",
    code: "Expr left = parseAtom();\nwhile (match(SLASH)) {\n    Expr right = parseAtom();\n    // Welche Zeile gehört hierhin?\n}\nreturn left;",
    options: ["left = new Div(left, right);", "left = new Div(right, left);", "left = right;", "left = new Div(left, parseAtom());"],
    correct: 0,
    explanations: [
      "Nach der ersten Runde ist left der Baum Div(48, 4). In der zweiten wird dieser ganze Baum das linke Kind von Div(left, 3). Der Interpreter erhält (48 / 4) / 3 und berechnet 4.",
      "Das vertauscht in jeder Runde Zähler und Nenner. Schon der innere Baum wäre Div(4, 48). Die Reihenfolge der Operanden muss beim Anlegen des Knotens erhalten bleiben.",
      "Damit verschwindet der bisherige Baum nach jedem Durchlauf. Am Ende würde nur die letzte Zahl 3 zurückgegeben. Beide Divisionen gingen verloren.",
      "right enthält den gelesenen Operanden bereits. Nach der ersten 4 steht der Cursor beim nächsten Schrägstrich. Ein weiterer Aufruf von parseAtom() würde dort fälschlich eine Zahl, ein Vorzeichen oder eine Klammer erwarten."
    ],
    takeaway: "Beim Links-Falten ist das linke Kind der ganze bisherige Baum. Der neue Operand wird genau einmal gelesen."
  },
  {
    id: 12,
    topic: "ANTLR-Lexerregeln",
    film: 5,
    prompt: "In dieser kombinierten ANTLR-Grammatik taucht das Literal 'go' in der Parserregel auf. Welche ersten Tokens erzeugt der Lexer für die beiden getrennten Eingaben go und gone?",
    code: "grammar Wort;\nstart : ('go' | NAME) EOF ;\nNAME  : [a-z]+ ;",
    options: [
      "go → NAME, gone → NAME",
      "go → Literal 'go', gone → Literal 'go' und NAME für ne",
      "go → NAME, gone → Literal 'go' und NAME für ne",
      "go → Literal 'go', gone → NAME"
    ],
    correct: 3,
    explanations: [
      "Für gone gewinnt NAME mit vier Zeichen. Bei go können sowohl NAME als auch die implizite Regel für das Literal genau zwei Zeichen lesen. In dieser kombinierten Grammatik hat das implizite Literal bei Gleichstand Vorrang.",
      "Bei gone kann NAME vier Zeichen lesen, das Literal nur zwei. Der längere Treffer gewinnt bereits, bevor eine Priorität bei gleicher Länge eine Rolle spielt.",
      "Bei go gewinnt das Literal den Gleichstand mit NAME. Bei gone gewinnt NAME mit der längeren Zeichenfolge. Dadurch wird gone als ein einziges Token gelesen.",
      "Bei go lesen beide Regeln zwei Zeichen. Das implizite Literal gewinnt den Gleichstand. Bei gone liest NAME alle vier Zeichen und gewinnt über die Länge. Der Parser bekommt in beiden Fällen genau ein Worttoken und EOF."
    ],
    takeaway: "ANTLR wählt zuerst den längsten Treffer. Erst bei gleicher Länge entscheidet die Regelpriorität."
  },
  {
    id: 13,
    topic: "ANTLR-Visitor und AST",
    film: 5,
    prompt: "Für (6) meldet ANTLR keinen Syntaxfehler. visitNum liefert bereits einen Zahlenknoten. visitStart und visitGroup verwenden noch den Standardbesuch, der jeweils das Ergebnis des letzten Kindes liefert. Wie bekommt der Java-Visitor zuverlässig den Zahlenknoten bis nach oben?",
    code: "start : expr EOF ;\nexpr  : INT          #num\n      | '(' expr ')' #group\n      ;",
    options: [
      "In visitGroup und visitStart jeweils return visit(ctx.expr()); schreiben.",
      "Nur visitGroup überschreiben und den inneren Ausdruck zurückgeben.",
      "Nur visitStart überschreiben und den Ausdruck vor EOF zurückgeben.",
      "In visitGroup die schließende Klammer und in visitStart EOF besuchen."
    ],
    correct: 0,
    explanations: [
      "Der Besuch der 6 liefert den Knoten. visitGroup reicht dieses Ergebnis aus seinem inneren Ausdruck weiter. visitStart reicht wiederum das Ergebnis von expr weiter. So bleibt EOF zur Syntaxprüfung erhalten und der Knoten erreicht den Aufrufer.",
      "Die Gruppe würde den Zahlenknoten korrekt liefern. In start besucht der Standardbesuch aber danach EOF. Der Besuch dieses Terminals liefert standardmäßig null und überschreibt damit den Knoten.",
      "start würde genau das zurückgeben, was die Gruppe liefert. Ohne eigenen visitGroup-Aufruf besucht die Gruppe zuletzt die schließende Klammer. Deren Standardergebnis ist null.",
      "Diese beiden Terminale liefern standardmäßig null. Der benötigte Knoten stammt aus dem Kind expr, das den geklammerten Ausdruck beziehungsweise das Programm enthält."
    ],
    takeaway: "Der Parse-Tree enthält auch Klammern und EOF. Der AST-Visitor gibt den fachlich passenden Kindknoten gezielt zurück."
  },
  {
    id: 14,
    topic: "Fehlerphasen",
    film: 6,
    prompt: "Drei getrennte C-Expr-Tests scheitern. Die Startregel verlangt einen Ausdruck und dann EOF. Welche Phase kann den jeweiligen Fehler als erste feststellen?",
    code: "A   5 @ 2\nB   5 + (2) 8\nC   5 / (2 - 2)\n\n@ ist in dieser Sprache kein Token.",
    options: [
      "A im Lexer, B im Interpreter, C im Parser",
      "A im Parser, B im Lexer, C im Interpreter",
      "A im Lexer, B im Parser, C im Interpreter",
      "A im Lexer, B im Parser, C im Lexer"
    ],
    correct: 2,
    explanations: [
      "Bei B kann der Parser die zusätzliche 8 sofort erkennen, sobald er EOF erwartet. In C steht an jeder Stelle ein passendes Token. Erst die Auswertung von 2 - 2 liefert den problematischen Nenner.",
      "Schon der Lexer kennt für @ keine Tokenart. Bei B dagegen kann er die 8 problemlos als INT ausgeben. Die Regel für ein ganzes Programm verbietet dieses zusätzliche INT.",
      "A scheitert beim Einteilen in Tokens am @. B besteht aus bekannten Tokens, aber nach der Klammer erwartet der Parser EOF und findet 8. C ergibt einen gültigen Baum. Erst beim Auswerten des Nenners entsteht 0 und damit die Division durch null.",
      "Für C erkennt der Lexer jedes Zeichen, darunter Ziffern, Minus und Klammern. Um die Null im Nenner zu bekommen, muss jemand den Teilbaum 2 - 2 auswerten. Das macht der Interpreter."
    ],
    takeaway: "Prüfe in Reihenfolge, ob die Zeichen Tokens bilden, ob die Tokens zur Grammatik passen und ob sich der Baum auswerten lässt."
  },
  {
    id: 15,
    topic: "Fehlersuche mit Tests",
    film: 6,
    prompt: "Beide Parser erhalten dieselben Tokens. Der ANTLR-Parse-Tree enthält alle drei Operanden in einer flachen Kette. Erst die zwei ASTs unterscheiden sich. Welche Reparatur samt neuem Test trennt den fehlerhaften vom korrekten Fall?",
    code: "Eingabe      16 - 4 - 2\nRD-AST       Sub(Sub(16, 4), 2) → 10\nANTLR-AST    Sub(16, Sub(4, 2)) → 14",
    options: [
      "Im Lexer Minus anders erkennen. Als neuen Test die Tokenarten von 9 - 3 - 2 prüfen.",
      "Im ANTLR-Visitor die Kette von links falten. Als neuen Test 9 - 3 - 2 mit erwartetem Wert 4 auswerten.",
      "Im Interpreter die Kinder jeder Subtraktion tauschen. Als neuen Test 9 - 3 mit erwartetem Wert 6 auswerten.",
      "Im ANTLR-Visitor die Kette von links falten. Als einzigen neuen Test 9 - 3 mit erwartetem Wert 6 auswerten."
    ],
    correct: 1,
    explanations: [
      "Die Tokens stimmen schon überein. Ein Tokentest bliebe auch mit dem rechts gruppierten AST grün. Du musst an der Stelle prüfen, an der sich die beiden Wege erstmals unterscheiden.",
      "Der ANTLR-Visitor soll erst Sub(16, 4) bauen und diesen Baum zum linken Kind des nächsten Minus machen. Der neue Test unterscheidet die Gruppierungen wirklich. (9 - 3) - 2 ergibt 4, während 9 - (3 - 2) den Wert 8 liefert.",
      "Beide angegebenen Ergebnisse passen bereits zu ihren jeweiligen Bäumen. Ein Tausch im Interpreter würde sogar den einfachen Ausdruck 9 - 3 als 3 - 9 auswerten und auch den RD-Weg beschädigen.",
      "Die Änderung im Visitor trifft die Ursache. Der Test mit nur einem Minus kann die Reparatur aber nicht belegen, weil es bei nur zwei Operanden genau eine Gruppierung gibt. Erst zwei Minuszeichen machen den Unterschied sichtbar."
    ],
    takeaway: "Suche die erste abweichende Zwischenstufe. Ein guter Test lässt die richtige und die falsche Umsetzung verschiedene Ergebnisse liefern."
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = abschlussFragen;
}
