window.QUIZ_MODULES = [
  {
    "id": "languages",
    "lecture": 1,
    "title": "Welche Sprache schreibe ich?",
    "subtitle": "Java, Lispy und die Sprachstufen auseinanderhalten.",
    "goal": "Erkläre den Unterschied zwischen der Eingabesprache und dem Programm, das sie verarbeitet.",
    "intro": "L-Int und C-Int beschreiben erlaubte Eingaben. Java ist die Sprache, in der wir Lexer, Parser und Interpreter implementieren. L-Expr und C-Expr erweitern diese Eingabesprachen.",
    "example": "Eingabe: (+ 4 5) in L-Int\nWerkzeug: ein Interpreter in Java\nErgebnis: 9",
    "terms": [
      [
        "Lispy",
        "Schreibweise mit Operator vorne, zum Beispiel (+ 4 5)."
      ],
      [
        "Sprachstufe",
        "Ein festgelegter Sprachumfang, etwa Zahlen, Addition und Subtraktion."
      ],
      [
        "Implementierung",
        "Das Programm, das die Sprache verarbeitet."
      ]
    ],
    "source": "lecture/02-lint/01-lint.md",
    "task": "Blatt 3 · A3.1 und A3.4",
    "video": "1-1"
  },
  {
    "id": "syntax",
    "lecture": 1,
    "title": "Welche Eingaben sind erlaubt?",
    "subtitle": "Grammatik, Wiederholungen und vollständige Eingaben.",
    "goal": "Begründe mit einer Regel, warum eine Eingabe erlaubt oder nicht erlaubt ist.",
    "intro": "Die konkrete Grammatik beschreibt den Aufbau des Quelltexts. Ihre Regeln sind Bauvorschriften: Alternativen erlauben verschiedene Formen, Wiederholungen geben die Anzahl an.",
    "example": "expr ::= INT | '(' '+' expr expr+ ')'\n(+ 4 5) passt. (+ 4) fehlt ein Operand.",
    "terms": [
      [
        "Konkrete Syntax",
        "Regeln für den geschriebenen Quelltext."
      ],
      [
        "expr+",
        "Mindestens ein expr; das + ist hier ein Wiederholungszeichen."
      ],
      [
        "EOF",
        "Markiert das Ende der Eingabe."
      ]
    ],
    "source": "lecture/02-lint/02-grammar.md",
    "task": "Grammatik-Challenges · A3.4, Schritt 2",
    "video": "1-2"
  },
  {
    "id": "trees",
    "lecture": 1,
    "title": "Vom Ausdruck zum Ergebnis",
    "subtitle": "Parse-Tree, AST, Gruppierung und Interpreter.",
    "goal": "Zeichne den passenden AST und erkläre, wie seine Teilbäume ausgewertet werden.",
    "intro": "Der AST hält die für die Auswertung nötige Struktur fest. Der Interpreter folgt dieser Struktur. Bei einer Operation wertet er die Kinder aus und verbindet deren Werte.",
    "example": "(- 10 (+ 3 5))\nSub(10, Add(3, 5))\n10 − 8 = 2",
    "terms": [
      [
        "AST",
        "Abstrakter Syntaxbaum: eine kompakte Darstellung des Programms."
      ],
      [
        "Parse-Tree",
        "Ableitungsbaum mit den Bestandteilen der konkreten Grammatik."
      ],
      [
        "Laufzeitwert",
        "Das Ergebnis der Auswertung, etwa IntVal(2)."
      ]
    ],
    "source": "lecture/02-lint/03-interpreter.md",
    "task": "A3.1 · Grammatik-Challenges",
    "video": "1-3"
  },
  {
    "id": "lexer",
    "lecture": 2,
    "title": "Wie liest der Lexer?",
    "subtitle": "Zeichen, Token, Leseposition und Kommentare.",
    "goal": "Verfolge den Cursor und sage die entstehende Tokenfolge voraus.",
    "intro": "Der Lexer liest Zeichen von links nach rechts. Er fasst passende Zeichen zu einem Token zusammen. start merkt sich den Anfang eines Lexems; current zeigt auf das nächste noch nicht verbrauchte Zeichen.",
    "example": "Text:       4  2  +  3\nPosition:   0  1  2  3\nNach der ersten Zahl: start = 0, current = 2\nsubstring(0, 2) liefert \"42\".",
    "terms": [
      [
        "Tokenart",
        "Die Kategorie, zum Beispiel INT oder PLUS."
      ],
      [
        "Lexem",
        "Der konkrete gelesene Text, zum Beispiel \"42\"."
      ],
      [
        "peek / advance",
        "peek schaut nach; advance liest und geht weiter."
      ]
    ],
    "source": "lecture/02-lint/04-lexer.md",
    "task": "Lexer-Challenges · A3.2 und A3.4",
    "video": "2-2"
  },
  {
    "id": "parser",
    "lecture": 2,
    "title": "Wie wird daraus ein Parser?",
    "subtitle": "LL(1), match, Regeln und rekursiver Abstieg.",
    "goal": "Übersetze eine Regel gedanklich in Methodenaufrufe und Tokenprüfungen.",
    "intro": "Der RD-Parser arbeitet mit Tokens. Eine Regel wird zu einer Methode, eine weitere Regel zu einem Aufruf, ein Terminal zu match. Eine Schleife verarbeitet Wiederholungen.",
    "example": "Regel: r ::= LPAREN s RPAREN\nJava:  match(LPAREN); parseS(); match(RPAREN);",
    "terms": [
      [
        "LL(1)",
        "Links nach rechts lesen, Linksableitung, ein Token Lookahead."
      ],
      [
        "match",
        "Prüft das erwartete Token und verbraucht es; sonst Fehler."
      ],
      [
        "Rekursion",
        "Eine Methode ruft sich direkt oder über andere Methoden erneut auf."
      ]
    ],
    "source": "lecture/02-lint/05-rdparser.md",
    "task": "RD-Parser-Challenges · A3.4",
    "video": "2-4"
  },
  {
    "id": "conflicts",
    "lecture": 2,
    "title": "Warum kommt der Parser nicht weiter?",
    "subtitle": "Linksrekursion und Linksfaktorisierung unterscheiden.",
    "goal": "Erkenne das konkrete Problem und wähle den passenden Umbau.",
    "intro": "Linksrekursion kann beim direkten rekursiven Abstieg einen Selbstaufruf ohne Fortschritt auslösen. Linksfaktorisierung hilft bei Alternativen mit gemeinsamem Anfang: erst diesen Anfang lesen, danach entscheiden.",
    "example": "Linksrekursion: A → A + INT | INT\nUmbau:          A → INT (+ INT)*\n\nGemeinsamer Anfang: S → a b | a c\nFaktorisierung:     S → a R; R → b | c",
    "terms": [
      [
        "Linksrekursion",
        "Eine Regel kann am linken Anfang wieder sich selbst erzeugen."
      ],
      [
        "Linksfaktorisierung",
        "Den gemeinsamen Anfang von Alternativen herausziehen."
      ],
      [
        "ε (Epsilon)",
        "Eine leere Folge: Hier wird nichts mehr gelesen."
      ]
    ],
    "source": "lecture/02-lint/05-rdparser.md",
    "task": "RD-Parser-Challenges · gemeinsamen Anfang ausklammern",
    "video": "2-6"
  },
  {
    "id": "expressions",
    "lecture": 3,
    "title": "Was kommt mit L-Expr dazu?",
    "subtitle": "Multiplikation, Division und unäres Minus.",
    "goal": "Erkläre die Erweiterung von L-Int und wer die Bedeutung einer Operation umsetzt.",
    "intro": "L-Expr ergänzt L-Int um Multiplikation, Division und unäres Minus. Der AST bekommt zusätzliche Operationen. Die Java-Implementierung verwendet ganzzahlige Division mit Abschneiden in Richtung null.",
    "example": "(- 5) wird zu Sub(0, 5).\n(/ 12 3 2) bedeutet (12 / 3) / 2 = 2.",
    "terms": [
      [
        "Unär",
        "Eine Operation mit einem Operanden, etwa das Negieren."
      ],
      [
        "Desugaring",
        "Eine Schreibweise auf vorhandene einfachere Konstrukte abbilden."
      ],
      [
        "Integer-Division",
        "Ganzzahlig teilen; bei Java-int wird der Bruchteil abgeschnitten."
      ]
    ],
    "source": "lecture/03-lexpr/01-lexpr.md",
    "task": "L-Expr-Challenges · A4.1",
    "video": "3-1"
  },
  {
    "id": "precedence",
    "lecture": 3,
    "title": "Welche Operation gehört zusammen?",
    "subtitle": "Vorrang, Assoziativität und gestufte Grammatiken.",
    "goal": "Lege die Gruppierung fest und erkenne sie im Baum und in der Grammatik.",
    "intro": "Vorrang entscheidet zwischen verschieden stark bindenden Operatoren. Assoziativität legt die Gruppierung bei gleichem Vorrang fest. Klammern können eine andere Gruppierung erzwingen.",
    "example": "1 + 2 * 3  →  1 + (2 * 3) = 7\n8 / 4 / 2  →  (8 / 4) / 2 = 1",
    "terms": [
      [
        "Vorrang",
        "Multiplikation bindet zum Beispiel stärker als Addition."
      ],
      [
        "Linksassoziativ",
        "Bei gleichem Vorrang von links gruppieren."
      ],
      [
        "Gestufte Grammatik",
        "expr, term und atom bilden verschiedene Bindungsstärken ab."
      ]
    ],
    "source": "lecture/03-lexpr/02-precedence.md",
    "task": "Vorrang-Challenges · A4.2, Schritte 1–2",
    "video": "3-3"
  },
  {
    "id": "antlr",
    "lecture": 3,
    "title": "Wie beschreibt man Regeln in ANTLR?",
    "subtitle": "Grammatik lesen, Tokenwahl und erzeugter Parser.",
    "goal": "Unterscheide Lexer- und Parserregeln und erkläre, welche Regel greift.",
    "intro": "Eine .g4-Datei beschreibt die Grammatik. ANTLR erzeugt daraus Lexer und Parser. Parserregeln beginnen klein, Lexerregeln groß. Zuerst zählt der längste Lexer-Treffer, bei gleicher Länge die Priorität.",
    "example": "start : expr EOF ;\nexpr  : INT ;\nINT   : [0-9]+ ;",
    "terms": [
      [
        ".g4",
        "Dateiendung einer ANTLR-Grammatik."
      ],
      [
        "Implizites Token",
        "Ein Token für ein Literal aus einer kombinierten Grammatik."
      ],
      [
        "#label",
        "Ein Name für eine Alternative; ermöglicht passende Visitor-Methoden."
      ]
    ],
    "source": "lecture/03-lexpr/03-antlr-grammar.md",
    "task": "ANTLR-Challenges · A4.2 und A4.3",
    "video": "3-5"
  },
  {
    "id": "visitor",
    "lecture": 3,
    "title": "Wie entsteht der AST mit ANTLR?",
    "subtitle": "Parse-Tree, Context und eigene Visitor-Methoden.",
    "goal": "Erkläre, was ANTLR liefert und was der selbst geschriebene AST-Builder ergänzt.",
    "intro": "ANTLR liefert einen Parse-Tree. Unser Visitor besucht seine Teile und baut eigene AST-Knoten. Erst der Interpreter berechnet daraus einen Laufzeitwert.",
    "example": "Parse-Tree → AST-Visitor → AddExpr(4, 5)\nAST → Interpreter → IntVal(9)",
    "terms": [
      [
        "Context",
        "Das Objekt für einen erkannten Regelteil im Parse-Tree."
      ],
      [
        "visit",
        "Einen Teilbaum besuchen und ein Ergebnis zurückgeben."
      ],
      [
        "BaseVisitor",
        "Grundimplementierung; semantisch relevante Regeln brauchen eigene Methoden."
      ]
    ],
    "source": "lecture/03-lexpr/04-antlr-visitor.md",
    "task": "Visitor-Challenges · A4.2, Schritte 5–6",
    "video": "3-8"
  }
];
window.QUIZ_QUESTIONS = [
  {
    "id": "q46",
    "lecture": 1,
    "module": "languages",
    "stage": "understand",
    "kind": "single",
    "title": "Java oder L-Int?",
    "prompt": "Du schreibst einen Interpreter in Java. Er bekommt den Text (+ 4 5). Welche Rolle hat dieser Text?",
    "answer": 1,
    "explain": "(+ 4 5) ist ein Programm in der kleinen Eingabesprache L-Int. Java ist die Sprache, in der das verarbeitende Werkzeug geschrieben wird. Der Interpreter liefert später den Wert 9.",
    "video": "1-1",
    "source": "lecture/02-lint/01-lint.md",
    "topic": "Welche Sprache schreibe ich?",
    "objective": "Erkläre den Unterschied zwischen der Eingabesprache und dem Programm, das sie verarbeitet.",
    "options": [
      "Das ist der Java-Code des Interpreters.",
      "Das ist die L-Int-Eingabe für das Java-Programm.",
      "Das ist bereits der fertige Laufzeitwert."
    ],
    "visual": [
      "Quelltext: (+ 4 5)",
      "Java-Interpreter",
      "Wert: 9"
    ]
  },
  {
    "id": "q47",
    "lecture": 1,
    "module": "languages",
    "stage": "understand",
    "kind": "single",
    "title": "Was schreibt man als Grammatik?",
    "prompt": "Welche Zeile ist eine Regel, die erlaubte Eingaben beschreibt?",
    "answer": 2,
    "explain": "Die Regel expr ::= INT | ... beschreibt zulässige Formen. (+ 4 5) ist dagegen eine konkrete Eingabe. new Token(...) ist Java-Code, der ein Objekt erzeugt.",
    "video": "1-1",
    "source": "lecture/02-lint/01-lint.md",
    "topic": "Welche Sprache schreibe ich?",
    "objective": "Erkläre den Unterschied zwischen der Eingabesprache und dem Programm, das sie verarbeitet.",
    "options": [
      "(+ 4 5)",
      "new Token(\"INT\", \"42\");",
      "expr ::= INT | '(' '+' expr expr+ ')'"
    ]
  },
  {
    "id": "q02",
    "lecture": 1,
    "topic": "Sprachstufen",
    "kind": "single",
    "title": "Lispy und C-Notation",
    "prompt": "Welche Eingaben drücken dieselbe Addition in L-Int und C-Int aus?",
    "answer": 0,
    "explain": "In Lispy steht der Operator direkt nach der öffnenden Klammer: (+ 2 3). In C-Int steht er zwischen den Operanden: 2 + 3.",
    "video": "1-1",
    "source": "homework/sheet03-lint.md",
    "options": [
      "(+ 2 3) und 2 + 3",
      "(2 + 3) und + 2 3",
      "(+ 2 3) und 2 * 3"
    ],
    "module": "languages",
    "stage": "understand",
    "objective": "Erkläre den Unterschied zwischen der Eingabesprache und dem Programm, das sie verarbeitet."
  },
  {
    "id": "q01",
    "lecture": 1,
    "topic": "Sprachstufen",
    "kind": "single",
    "title": "L-Int und L-Expr",
    "prompt": "Welche Aussage beschreibt die Sprachstufen dieses Kurses?",
    "answer": 1,
    "explain": "L-Int hat ganze Zahlen, Addition und Subtraktion. L-Expr erweitert diese Basis um Multiplikation, Division und unäres Minus. L steht hier für die Lispy-Notation.",
    "video": "1-1",
    "source": "lecture/03-lexpr/01-lexpr.md",
    "options": [
      "L-Expr ersetzt alle bisherigen Regeln.",
      "L-Expr erweitert L-Int um weitere Ausdrucksformen.",
      "L-Int und L-Expr sind die Chomsky-Typen 1 und 2."
    ],
    "module": "languages",
    "stage": "understand",
    "objective": "Erkläre den Unterschied zwischen der Eingabesprache und dem Programm, das sie verarbeitet.",
    "level": "Ausblick"
  },
  {
    "id": "q48",
    "lecture": 1,
    "module": "languages",
    "stage": "apply",
    "kind": "single",
    "title": "L oder C, Int oder Expr?",
    "prompt": "Welche Sprachstufe ist die kleinste aus diesen vier, die 2 * (3 + 4) in dieser Schreibweise unterstützt?",
    "answer": 3,
    "explain": "Der Operator steht zwischen den Operanden: C-Notation. Multiplikation erfordert die Erweiterung Expr. Deshalb ist C-Expr die passende Stufe. L-Expr könnte dieselbe Rechnung als (* 2 (+ 3 4)) ausdrücken.",
    "video": "1-1",
    "source": "lecture/02-lint/01-lint.md",
    "topic": "Welche Sprache schreibe ich?",
    "objective": "Erkläre den Unterschied zwischen der Eingabesprache und dem Programm, das sie verarbeitet.",
    "options": [
      "L-Int",
      "C-Int",
      "L-Expr",
      "C-Expr"
    ]
  },
  {
    "id": "q49",
    "lecture": 1,
    "module": "syntax",
    "stage": "understand",
    "kind": "single",
    "title": "Syntax oder Bedeutung?",
    "prompt": "Welche Frage wird durch die konkrete Syntax beantwortet?",
    "answer": 0,
    "explain": "Syntax beschreibt die erlaubte Form. Welche Werte entstehen, ist eine Frage der Semantik. Die Verarbeitungsgeschwindigkeit ist eine Implementierungsfrage.",
    "video": "1-2",
    "source": "lecture/02-lint/02-grammar.md",
    "topic": "Welche Eingaben sind erlaubt?",
    "objective": "Begründe mit einer Regel, warum eine Eingabe erlaubt oder nicht erlaubt ist.",
    "options": [
      "Ist (+ 1 2) eine zulässige Eingabe?",
      "Wie schnell läuft der Interpreter?",
      "Welchen Zahlenwert liefert eine Division?"
    ]
  },
  {
    "id": "q06",
    "lecture": 1,
    "topic": "Syntax",
    "kind": "single",
    "title": "Das Plus in EBNF",
    "prompt": "In eform eform+ bezeichnet das hochgestellte/angehängte + eine Wiederholung. Wie viele eform kommen insgesamt mindestens vor?",
    "answer": 1,
    "explain": "Das erste eform kommt genau einmal vor. eform+ verlangt mindestens ein weiteres. Zusammen sind das mindestens zwei. Das Wiederholungszeichen ist kein Plus-Token der Eingabe.",
    "video": "1-2",
    "source": "lecture/02-lint/02-grammar.md",
    "options": [
      "Eines",
      "Zwei",
      "Beliebig viele, auch null"
    ],
    "module": "syntax",
    "stage": "understand",
    "objective": "Begründe mit einer Regel, warum eine Eingabe erlaubt oder nicht erlaubt ist."
  },
  {
    "id": "q50",
    "lecture": 1,
    "module": "syntax",
    "stage": "apply",
    "kind": "single",
    "title": "Eine Zahl zu wenig",
    "prompt": "Warum ist (+ 1) nach dieser L-Int-Regel ungültig?",
    "answer": 1,
    "explain": "Nach dem Plus muss zunächst ein expr und danach mindestens ein weiteres expr folgen. Die Eingabe liefert aber nur einen Operanden. Die Ziffer 1 ist selbst ein gültiges INT.",
    "video": "1-2",
    "source": "lecture/02-lint/02-grammar.md",
    "topic": "Welche Eingaben sind erlaubt?",
    "objective": "Begründe mit einer Regel, warum eine Eingabe erlaubt oder nicht erlaubt ist.",
    "options": [
      "Die Zahl 1 ist kein INT.",
      "Die Addition benötigt hier mindestens zwei Operanden.",
      "Alle geklammerten Ausdrücke sind verboten."
    ],
    "code": "expr ::= '(' '+' expr expr+ ')' | INT"
  },
  {
    "id": "q05",
    "lecture": 1,
    "topic": "Syntax",
    "kind": "multi",
    "title": "Was erlaubt L-Int?",
    "prompt": "Markiere alle gültigen Eingaben nach der ursprünglichen L-Int-Grammatik. INT enthält nur Ziffern; + und - benötigen mindestens zwei Operanden.",
    "answer": [
      0,
      2
    ],
    "explain": "42 passt zu INT. (+ 1 2 3) enthält mindestens zwei Operanden. (- 5) wird erst mit unärem Minus in L-Expr erlaubt. 1 + 2 ist C-Notation. (* 2 3) gehört zu L-Expr.",
    "video": "1-2",
    "source": "lecture/02-lint/02-grammar.md",
    "options": [
      "42",
      "(- 5)",
      "(+ 1 2 3)",
      "1 + 2",
      "(* 2 3)"
    ],
    "module": "syntax",
    "stage": "apply",
    "objective": "Begründe mit einer Regel, warum eine Eingabe erlaubt oder nicht erlaubt ist."
  },
  {
    "id": "q12",
    "lecture": 1,
    "topic": "Praktische Aufgaben",
    "kind": "practice",
    "title": "Syntax festlegen",
    "prompt": "Definiere in EBNF eine kleine Lispy-Sprache mit Ziffernzahlen und Addition. Jede Addition soll mindestens zwei Ausdrücke haben; Verschachtelung ist erlaubt. Die gesamte Eingabe muss geprüft werden.",
    "answer": "start ::= expr EOF\nexpr  ::= INT | '(' '+' expr expr+ ')'\nINT   ::= [0-9]+",
    "explain": "Prüfe: INT ist der Basisfall; Addition hat Klammern und mindestens zwei expr; rekursive expr erlauben Verschachtelung; EOF verhindert unbeachteten Rest. Whitespace wird separat im Lexer übersprungen.",
    "video": "1-2",
    "source": "lecture/02-lint/02-grammar.md",
    "module": "syntax",
    "stage": "write",
    "objective": "Begründe mit einer Regel, warum eine Eingabe erlaubt oder nicht erlaubt ist.",
    "checklist": [
      "INT ist der Basisfall",
      "Addition hat Klammern und mindestens zwei expr",
      "rekursive expr erlauben Verschachtelung",
      "EOF verhindert unbeachteten Rest. Whitespace wird separat im Lexer übersprungen"
    ]
  },
  {
    "id": "q51",
    "lecture": 1,
    "module": "trees",
    "stage": "understand",
    "kind": "single",
    "title": "Wer rechnet wirklich?",
    "prompt": "Wer berechnet in unserer Pipeline den Wert eines AddExpr-Knotens?",
    "answer": 2,
    "explain": "Der Lexer erkennt Token. Der Parser bzw. AST-Builder erzeugt die Baumstruktur. Erst der Interpreter wertet die Kinder des AddExpr aus und addiert deren Werte.",
    "video": "1-3",
    "source": "lecture/02-lint/03-interpreter.md",
    "topic": "Vom Ausdruck zum Ergebnis",
    "objective": "Zeichne den passenden AST und erkläre, wie seine Teilbäume ausgewertet werden.",
    "options": [
      "Der Lexer",
      "Die Grammatikdatei",
      "Der Interpreter"
    ]
  },
  {
    "id": "q07",
    "lecture": 1,
    "topic": "AST und Werte",
    "kind": "single",
    "title": "Warum fehlen Klammern im AST?",
    "prompt": "Ein AST für (1 + 2) * 3 enthält oft keine eigenen Klammerknoten. Warum geht das?",
    "answer": 2,
    "explain": "Die Baumform hält fest, dass 1 + 2 ein gemeinsamer Teilbaum ist. Er ist das linke Kind der Multiplikation. Die Klammerzeichen selbst braucht der Interpreter deshalb nicht mehr.",
    "video": "1-3",
    "source": "lecture/02-lint/02-grammar.md",
    "options": [
      "Der Lexer darf alle Klammern löschen.",
      "Klammern beeinflussen das Ergebnis nie.",
      "Die Gruppierung steckt bereits in der Baumstruktur."
    ],
    "module": "trees",
    "stage": "understand",
    "objective": "Zeichne den passenden AST und erkläre, wie seine Teilbäume ausgewertet werden."
  },
  {
    "id": "q08",
    "lecture": 1,
    "topic": "AST und Werte",
    "kind": "single",
    "title": "Ausdruck oder Ergebnis?",
    "prompt": "Was ist der Unterschied zwischen IntLiteral(42) und IntVal(42)?",
    "answer": 0,
    "explain": "IntLiteral ist ein AST-Knoten und beschreibt ein Stück Programm. IntVal ist ein Laufzeitwert, den der Interpreter bei der Auswertung liefert. Beide enthalten hier 42, haben aber unterschiedliche Aufgaben.",
    "video": "1-5",
    "source": "lecture/02-lint/03-interpreter.md",
    "options": [
      "IntLiteral gehört zum AST; IntVal ist ein Laufzeitwert.",
      "Beide sind Token-Arten.",
      "IntVal speichert den unverarbeiteten Quelltext."
    ],
    "module": "trees",
    "stage": "understand",
    "objective": "Zeichne den passenden AST und erkläre, wie seine Teilbäume ausgewertet werden."
  },
  {
    "id": "q03",
    "lecture": 1,
    "topic": "L-Int",
    "kind": "number",
    "title": "Subtraktion mit mehreren Zahlen",
    "prompt": "Welchen Wert hat (- 20 5 3 2)?",
    "answer": "10",
    "explain": "Beginne mit 20. Dann 20 − 5 = 15, danach 15 − 3 = 12 und zuletzt 12 − 2 = 10. Die Operanden werden von links nach rechts zusammengefasst.",
    "video": "1-4",
    "source": "homework/sheet03-lint.md",
    "hint": "Die erste Zahl ist der Startwert. Ziehe jede weitere Zahl nacheinander ab.",
    "module": "trees",
    "stage": "apply",
    "objective": "Zeichne den passenden AST und erkläre, wie seine Teilbäume ausgewertet werden."
  },
  {
    "id": "q04",
    "lecture": 1,
    "topic": "L-Int",
    "kind": "number",
    "title": "Verschachtelter Ausdruck",
    "prompt": "Welchen Wert hat (- 10 (+ 3 5))?",
    "answer": "2",
    "explain": "Zuerst brauchst du den Wert des rechten Teilbaums: 3 + 5 = 8. Dann rechnet der äußere Sub-Knoten 10 − 8 = 2.",
    "video": "1-6",
    "source": "homework/sheet03-lint.md",
    "module": "trees",
    "stage": "apply",
    "objective": "Zeichne den passenden AST und erkläre, wie seine Teilbäume ausgewertet werden."
  },
  {
    "id": "q09",
    "lecture": 1,
    "topic": "AST und Werte",
    "kind": "single",
    "title": "Welcher Baum passt?",
    "prompt": "Welcher AST beschreibt (- 7 2 1) mit Linksassoziativität?",
    "answer": 1,
    "explain": "Der bisherige Baum steht immer links: erst Sub(7, 2), danach Sub(dieser Baum, 1). Das bedeutet (7 − 2) − 1 = 4.",
    "video": "1-4",
    "source": "lecture/02-lint/02-grammar.md",
    "options": [
      "Sub(7, Sub(2, 1))",
      "Sub(Sub(7, 2), 1)",
      "Add(Sub(7, 2), 1)"
    ],
    "module": "trees",
    "stage": "apply",
    "objective": "Zeichne den passenden AST und erkläre, wie seine Teilbäume ausgewertet werden."
  },
  {
    "id": "q10",
    "lecture": 1,
    "topic": "Praktische Aufgaben",
    "kind": "practice",
    "title": "SubExpr implementieren",
    "prompt": "Ergänze die Auswertung einer SubExpr in Java. Werte beide Kinder rekursiv aus und liefere einen IntVal. Nutze eval(...) und asInt(...).",
    "answer": "case SubExpr(var l, var r) -> {\n    int a = asInt(eval(l));\n    int b = asInt(eval(r));\n    yield new IntVal(a - b);\n}",
    "explain": "Prüfe: Beide Kinder werden ausgewertet; die Werte werden als int entnommen; links minus rechts bleibt in dieser Reihenfolge; das Ergebnis wird als IntVal verpackt.",
    "video": "1-6",
    "source": "homework/sheet03-lint.md",
    "code": "case SubExpr(var l, var r) -> {\n    // Dein Code\n}",
    "module": "trees",
    "stage": "write",
    "objective": "Zeichne den passenden AST und erkläre, wie seine Teilbäume ausgewertet werden.",
    "checklist": [
      "Beide Kinder werden ausgewertet",
      "die Werte werden als int entnommen",
      "links minus rechts bleibt in dieser Reihenfolge",
      "das Ergebnis wird als IntVal verpackt"
    ]
  },
  {
    "id": "q11",
    "lecture": 1,
    "topic": "Praktische Aufgaben",
    "kind": "practice",
    "title": "Einen AST zeichnen",
    "prompt": "Zeichne den AST für (- 10 (+ 3 5)) und erkläre die Reihenfolge der Auswertung.",
    "answer": "Sub\n├─ IntLiteral(10)\n└─ Add\n   ├─ IntLiteral(3)\n   └─ IntLiteral(5)\n\nAdd liefert 8. Sub liefert 10 - 8 = 2.",
    "explain": "Prüfe: Sub steht an der Wurzel, 10 links und der vollständige Add-Baum rechts. Das Ergebnis ist 2.",
    "video": "1-3",
    "source": "homework/sheet03-lint.md",
    "module": "trees",
    "stage": "write",
    "objective": "Zeichne den passenden AST und erkläre, wie seine Teilbäume ausgewertet werden.",
    "checklist": [
      "Sub steht an der Wurzel, 10 links und der vollständige Add-Baum rechts. Das Ergebnis ist 2"
    ]
  },
  {
    "id": "q13",
    "lecture": 2,
    "topic": "Lexer",
    "kind": "single",
    "title": "Aufgabe des Lexers",
    "prompt": "Was liefert der Lexer an den Parser?",
    "answer": 1,
    "explain": "Der Lexer bündelt Zeichen zu Token wie INT(\"42\"), PLUS und LPAREN. Der Parser prüft anschließend, ob die Token in einer zulässigen Struktur angeordnet sind.",
    "video": "2-1",
    "source": "lecture/02-lint/04-lexer.md",
    "options": [
      "Den fertigen Rechenwert",
      "Eine Folge von Token",
      "Schon immer einen vollständigen AST"
    ],
    "module": "lexer",
    "stage": "understand",
    "objective": "Verfolge den Cursor und sage die entstehende Tokenfolge voraus."
  },
  {
    "id": "q14",
    "lecture": 2,
    "topic": "Lexer",
    "kind": "single",
    "title": "Token, Lexem, Pattern",
    "prompt": "Bei INT(\"123\") ist welches Wort das Lexem?",
    "answer": 0,
    "explain": "Das Lexem ist der konkret gelesene Text \"123\". INT ist die Tokenart. [0-9]+ ist ein mögliches Pattern für solche Lexeme.",
    "video": "2-1",
    "source": "lecture/02-lint/04-lexer.md",
    "options": [
      "123",
      "INT",
      "[0-9]+"
    ],
    "module": "lexer",
    "stage": "understand",
    "objective": "Verfolge den Cursor und sage die entstehende Tokenfolge voraus."
  },
  {
    "id": "q16",
    "lecture": 2,
    "topic": "Lexer",
    "kind": "single",
    "title": "peek oder advance?",
    "prompt": "Welche Methode schaut auf das aktuelle Zeichen, ohne den Cursor zu verschieben?",
    "answer": 0,
    "explain": "peek() liest nur nach. advance() liefert das Zeichen und verschiebt den Cursor. Wenn eine Leseschleife nur peek() aufruft, kann sie auf demselben Zeichen stehen bleiben.",
    "video": "2-2",
    "source": "lecture/02-lint/04-lexer.md",
    "options": [
      "peek()",
      "advance()",
      "eval()"
    ],
    "module": "lexer",
    "stage": "understand",
    "objective": "Verfolge den Cursor und sage die entstehende Tokenfolge voraus."
  },
  {
    "id": "q54",
    "lecture": 2,
    "module": "lexer",
    "stage": "understand",
    "kind": "single",
    "title": "Was hält die Schleife an?",
    "prompt": "current zeigt auf +. Die Prüfung current < source.length() ist true und isDigit(...) ist false. Was passiert?",
    "answer": 0,
    "explain": "Bei UND (&&) müssen beide Bedingungen wahr sein. true && false ergibt false. Der Schleifenrumpf wird nicht noch einmal ausgeführt; das Plus bleibt für das nächste Token stehen.",
    "video": "2-2",
    "source": "lecture/02-lint/04-lexer.md",
    "topic": "Wie liest der Lexer?",
    "objective": "Verfolge den Cursor und sage die entstehende Tokenfolge voraus.",
    "options": [
      "Die Schleife endet vor dem Plus.",
      "Die Schleife überspringt das Plus automatisch.",
      "Die Schleife springt zum Textanfang."
    ]
  },
  {
    "id": "q57",
    "lecture": 2,
    "module": "lexer",
    "stage": "understand",
    "kind": "single",
    "title": "Warum vorausblicken?",
    "prompt": "Ein Lexer soll = und == unterscheiden. Was muss er nach dem ersten = berücksichtigen?",
    "answer": 1,
    "explain": "Ein weiteres = macht den längeren Operator == vollständig. Read-Ahead schaut auf das folgende Zeichen, bevor der Lexer entscheidet, ob ein oder zwei Zeichen zu diesem Token gehören.",
    "video": "2-2",
    "source": "lecture/02-lint/04-lexer.md",
    "topic": "Wie liest der Lexer?",
    "objective": "Verfolge den Cursor und sage die entstehende Tokenfolge voraus.",
    "options": [
      "Den schon fertigen AST",
      "Ob direkt danach ein weiteres = folgt",
      "Den Wert einer Variablen namens current"
    ]
  },
  {
    "id": "q52",
    "lecture": 2,
    "module": "lexer",
    "stage": "apply",
    "kind": "number",
    "title": "Wo stoppt current?",
    "prompt": "Die Zahlenschleife startet bei current = 0 in \"123+4\". Sie erhöht current für jede Ziffer. Auf welcher Position steht current danach?",
    "answer": "3",
    "explain": "Die Ziffern stehen an Position 0, 1 und 2. Nach der dritten Erhöhung ist current = 3. Dort steht das Plus. Die nächste Prüfung ist false, deshalb wird current nicht weiter erhöht.",
    "video": "2-2",
    "source": "lecture/02-lint/04-lexer.md",
    "topic": "Wie liest der Lexer?",
    "objective": "Verfolge den Cursor und sage die entstehende Tokenfolge voraus.",
    "visual": [
      "0: 1",
      "1: 2",
      "2: 3",
      "3: +",
      "4: 4"
    ]
  },
  {
    "id": "q53",
    "lecture": 2,
    "module": "lexer",
    "stage": "apply",
    "kind": "short",
    "title": "Woher kommt das Lexem?",
    "prompt": "source ist \"7+89\", start ist 2 und current ist 4. Welchen Text liefert source.substring(start, current)?",
    "answer": "89",
    "explain": "substring nimmt die Positionen 2 und 3. Die Endposition 4 gehört nicht mehr dazu. So erhältst du \"89\"; der ursprüngliche String und current bleiben unverändert.",
    "video": "2-2",
    "source": "lecture/02-lint/04-lexer.md",
    "topic": "Wie liest der Lexer?",
    "objective": "Verfolge den Cursor und sage die entstehende Tokenfolge voraus.",
    "code": "String lexeme = source.substring(start, current);"
  },
  {
    "id": "q55",
    "lecture": 2,
    "module": "lexer",
    "stage": "apply",
    "kind": "single",
    "title": "Minus als Token",
    "prompt": "INT ist im Kurs als [0-9]+ definiert. Welche Tokenarten entstehen aus -12?",
    "answer": 2,
    "explain": "Das Minus gehört nicht zum Pattern [0-9]+. Der Lexer liefert MINUS und danach INT mit Lexem \"12\". Ob diese Tokenfolge als Ausdruck erlaubt ist, entscheidet die jeweilige Grammatik; unäres Minus gehört erst zur Expr-Erweiterung.",
    "video": "2-2",
    "source": "lecture/02-lint/04-lexer.md",
    "topic": "Wie liest der Lexer?",
    "objective": "Verfolge den Cursor und sage die entstehende Tokenfolge voraus.",
    "options": [
      "Ein INT mit Lexem \"-12\"",
      "Nur ein MINUS",
      "MINUS, INT, EOF"
    ]
  },
  {
    "id": "q56",
    "lecture": 2,
    "module": "lexer",
    "stage": "apply",
    "kind": "single",
    "title": "Lexerfehler oder Parserfehler?",
    "prompt": "Der Lexer kennt Zahlen und +. Die Eingabe lautet 12 @ 3. Wo entsteht der Fehler bei @?",
    "answer": 0,
    "explain": "Das Zeichen @ lässt sich keiner erlaubten Tokenart zuordnen. Das ist ein lexikalischer Fehler. Bei 12 + dagegen wären alle Zeichen lexikalisch bekannt; erst der Parser würde den fehlenden Operanden beanstanden.",
    "video": "2-2",
    "source": "lecture/02-lint/04-lexer.md",
    "topic": "Wie liest der Lexer?",
    "objective": "Verfolge den Cursor und sage die entstehende Tokenfolge voraus.",
    "options": [
      "Im Lexer",
      "Erst bei der Berechnung des Werts",
      "Nur im AST-Visitor"
    ]
  },
  {
    "id": "q15",
    "lecture": 2,
    "topic": "Lexer",
    "kind": "short",
    "title": "Tokenfolge aufschreiben",
    "prompt": "Tokenisiere (+ 42 3). Schreibe nur die Arten, getrennt durch Leerzeichen, einschließlich EOF.",
    "answer": "LPAREN PLUS INT INT RPAREN EOF",
    "explain": "Die Klammern und das Plus werden jeweils ein Token. 42 ist eine zusammenhängende Zahl und damit ein INT, nicht zwei. Leerzeichen werden übersprungen; EOF markiert das Ende.",
    "video": "2-1",
    "source": "lecture/02-lint/04-lexer.md",
    "hint": "Mögliche Arten: LPAREN, RPAREN, PLUS, MINUS, INT, EOF.",
    "module": "lexer",
    "stage": "apply",
    "objective": "Verfolge den Cursor und sage die entstehende Tokenfolge voraus."
  },
  {
    "id": "q17",
    "lecture": 2,
    "topic": "Lexer",
    "kind": "short",
    "title": "Kommentare und Whitespace",
    "prompt": "In Lispy beginnen Kommentare mit ;;. Welche Tokenarten bleiben für diese Eingabe? Trenne sie durch Leerzeichen.",
    "answer": "INT PLUS INT EOF",
    "explain": "Der Zeilenkommentar einschließlich ;; wird bis zum Zeilenende übersprungen. Nach dem Zeilenwechsel geht es mit + und 5 weiter. Der Lexer liefert diese Token, auch wenn der Parser diese Infixfolge für L-Int später ablehnt.",
    "video": "2-3",
    "source": "homework/sheet03-lint.md",
    "code": "42 ;; Kommentar\n+ 5",
    "module": "lexer",
    "stage": "apply",
    "objective": "Verfolge den Cursor und sage die entstehende Tokenfolge voraus."
  },
  {
    "id": "q18",
    "lecture": 2,
    "topic": "Praktische Aufgaben",
    "kind": "practice",
    "title": "Zahlen im Lexer lesen",
    "prompt": "Ergänze eine Leseschleife, die alle aufeinanderfolgenden Ziffern zu einem Lexem sammelt. current zeigt anfangs auf die erste Ziffer.",
    "answer": "StringBuilder text = new StringBuilder();\nwhile (!isAtEnd() && Character.isDigit(peek())) {\n    text.append(advance());\n}\nreturn new Token(TokenKind.INT, text.toString());",
    "explain": "Prüfe: peek prüft die nächste Ziffer; advance verbraucht sie; alle Ziffern landen in einem Token; die Schleife endet am ersten anderen Zeichen oder am Eingabeende.",
    "video": "2-2",
    "source": "lecture/02-lint/04-lexer.md",
    "module": "lexer",
    "stage": "write",
    "objective": "Verfolge den Cursor und sage die entstehende Tokenfolge voraus.",
    "checklist": [
      "peek prüft die nächste Ziffer",
      "advance verbraucht sie",
      "alle Ziffern landen in einem Token",
      "die Schleife endet am ersten anderen Zeichen oder am Eingabeende"
    ]
  },
  {
    "id": "q19",
    "lecture": 2,
    "topic": "Praktische Aufgaben",
    "kind": "practice",
    "title": "skipIrrelevant schreiben",
    "prompt": "Skizziere skipIrrelevant() für Whitespace und Lispy-Zeilenkommentare ab ;;. Ein Kommentar darf auch direkt am Dateiende enden. peek(1) schaut ein Zeichen voraus.",
    "answer": "boolean skipped = false;\nwhile (!isAtEnd()) {\n    if (Character.isWhitespace(peek())) {\n        advance();\n        skipped = true;\n    } else if (peek() == ';' && peek(1) == ';') {\n        while (!isAtEnd() && peek() != '\\n') advance();\n        skipped = true;\n    } else {\n        break;\n    }\n}\nreturn skipped;",
    "explain": "Prüfe: Whitespace und Kommentare können abwechselnd auftreten; die äußere Schleife prüft weiter; der Kommentar stoppt auch bei EOF; ein einzelnes Semikolon wird nicht als ;; behandelt. Es wird nur übersprungen, was irrelevant ist.",
    "video": "2-3",
    "source": "homework/sheet03-lint.md",
    "module": "lexer",
    "stage": "write",
    "objective": "Verfolge den Cursor und sage die entstehende Tokenfolge voraus.",
    "checklist": [
      "Whitespace und Kommentare können abwechselnd auftreten",
      "die äußere Schleife prüft weiter",
      "der Kommentar stoppt auch bei EOF",
      "ein einzelnes Semikolon wird nicht als",
      "behandelt. Es wird nur übersprungen, was irrelevant ist"
    ]
  },
  {
    "id": "q21",
    "lecture": 2,
    "topic": "RD-Parser",
    "kind": "single",
    "title": "Was bedeutet LL(1)?",
    "prompt": "Was wird bei der vorhersagenden Auswahl einer Regelalternative betrachtet?",
    "answer": 2,
    "explain": "Ein Lookahead-Token ist das nächste noch nicht verbrauchte Token. Eine geeignete LL(1)-Grammatik erlaubt damit eine eindeutige Auswahl. Die Eins zählt Token, nicht Zeichen oder Methoden.",
    "video": "2-4",
    "source": "lecture/02-lint/05-rdparser.md",
    "options": [
      "Genau ein Zeichen des Quelltexts",
      "Immer der ganze verbleibende Quelltext",
      "Ein nächstes Token"
    ],
    "module": "parser",
    "stage": "understand",
    "objective": "Übersetze eine Regel gedanklich in Methodenaufrufe und Tokenprüfungen."
  },
  {
    "id": "q20",
    "lecture": 2,
    "topic": "RD-Parser",
    "kind": "single",
    "title": "Eine Regel wird zu Java",
    "prompt": "Wie setzt ein Recursive-Descent-Parser r → LPAREN s RPAREN um?",
    "answer": 1,
    "explain": "Terminale prüfst und verbrauchst du mit match. Das Nichtterminal s wird durch den Aufruf parseS umgesetzt. So folgt die Methode genau der Reihenfolge der Regel.",
    "video": "2-4",
    "source": "lecture/02-lint/05-rdparser.md",
    "options": [
      "parseR(); parseR();",
      "match(LPAREN); parseS(); match(RPAREN);",
      "eval(LPAREN + RPAREN);"
    ],
    "module": "parser",
    "stage": "apply",
    "objective": "Übersetze eine Regel gedanklich in Methodenaufrufe und Tokenprüfungen."
  },
  {
    "id": "q58",
    "lecture": 2,
    "module": "parser",
    "stage": "understand",
    "kind": "single",
    "title": "Optional oder wiederholt?",
    "prompt": "Wie setzt man einen optionalen Teil T? in einem vorhersagenden RD-Parser typischerweise um?",
    "answer": 2,
    "explain": "Optional heißt: einmal oder gar nicht. Eine if-Abfrage prüft, ob der Teil anhand des Lookaheads beginnt. Für T* nutzt man dagegen typischerweise eine Schleife.",
    "video": "2-4",
    "source": "lecture/02-lint/05-rdparser.md",
    "topic": "Wie wird daraus ein Parser?",
    "objective": "Übersetze eine Regel gedanklich in Methodenaufrufe und Tokenprüfungen.",
    "options": [
      "Immer genau zwei Aufrufe",
      "Eine endlose Schleife",
      "Eine if-Abfrage mit passendem Lookahead"
    ]
  },
  {
    "id": "q22",
    "lecture": 2,
    "topic": "RD-Parser",
    "kind": "single",
    "title": "Warum EOF prüfen?",
    "prompt": "Ein Parser erkennt bei 42 99 zuerst den Ausdruck 42. Warum muss er danach EOF erwarten?",
    "answer": 0,
    "explain": "Ohne EOF-Prüfung könnte der Parser einen gültigen Anfang akzeptieren und 99 ignorieren. Eine vollständige Eingabe soll genau den von der Startregel verlangten Inhalt besitzen.",
    "video": "2-7",
    "source": "homework/sheet03-lint.md",
    "options": [
      "Damit unerlaubter Rest nicht stillschweigend übrig bleibt.",
      "Damit 42 und 99 automatisch addiert werden.",
      "Damit der Lexer die Zahl 42 erkennt."
    ],
    "module": "parser",
    "stage": "apply",
    "objective": "Übersetze eine Regel gedanklich in Methodenaufrufe und Tokenprüfungen."
  },
  {
    "id": "q29",
    "lecture": 2,
    "topic": "Praktische Aufgaben",
    "kind": "practice",
    "title": "C-Int als RD-Parser",
    "prompt": "Vervollständige parseExpr für expr ::= atom ((PLUS | MINUS) atom)*. parseAtom() liefert einen AST. Baue linksassoziativ.",
    "answer": "Expr result = parseAtom();\nwhile (check(PLUS) || check(MINUS)) {\n    Token op = advance();\n    Expr right = parseAtom();\n    result = op.kind() == PLUS\n        ? new AddExpr(result, right)\n        : new SubExpr(result, right);\n}\nreturn result;",
    "explain": "Prüfe: Ein atom startet den Baum; Operator und rechter Operand werden in jeder Runde gelesen; result ist immer das linke Kind. Für 7 - 2 - 1 entsteht Sub(Sub(7,2),1). Die Hilfsmethoden entsprechen hier einem üblichen Parser-Gerüst.",
    "video": "2-8",
    "source": "homework/sheet03-lint.md",
    "module": "parser",
    "stage": "write",
    "objective": "Übersetze eine Regel gedanklich in Methodenaufrufe und Tokenprüfungen.",
    "checklist": [
      "Ein atom startet den Baum",
      "Operator und rechter Operand werden in jeder Runde gelesen",
      "result ist immer das linke Kind. Für 7 - 2 - 1 entsteht Sub(Sub(7,2),1). Die Hilfsmethoden entsprechen hier einem üblichen Parser-Gerüst"
    ]
  },
  {
    "id": "q30",
    "lecture": 2,
    "topic": "Praktische Aufgaben",
    "kind": "practice",
    "title": "Fehler gezielt testen",
    "prompt": "Nenne je einen Test für: zusätzliche Token, fehlende Klammer, unbekanntes Zeichen und vertauschte Minus-Operanden in C-Int.",
    "answer": "42 99       → Parserfehler wegen Rest\n(1 + 2      → Parserfehler wegen fehlender )\n1 @ 2       → Lexerfehler bei @\n7 - 2 → 5; 2 - 7 → -5",
    "explain": "Prüfe die Fehler an der richtigen Stelle: unbekannte Zeichen im Lexer, falsche Tokenstruktur im Parser. Zwei Subtraktionen mit getauschten Zahlen decken eine vertauschte Operandenauswertung auf.",
    "video": "2-7",
    "source": "homework/sheet03-lint.md",
    "module": "parser",
    "stage": "write",
    "objective": "Übersetze eine Regel gedanklich in Methodenaufrufe und Tokenprüfungen.",
    "checklist": [
      "Prüfe die Fehler an der richtigen Stelle: unbekannte Zeichen im Lexer, falsche Tokenstruktur im Parser. Zwei Subtraktionen mit getauschten Zahlen decken eine vertauschte Operandenauswertung auf"
    ]
  },
  {
    "id": "q24",
    "lecture": 2,
    "topic": "Linksrekursion",
    "kind": "single",
    "title": "Warum hängt der Parser?",
    "prompt": "parseA() ruft beim Umsetzen von A → A \"+\" INT sofort wieder parseA() auf. Was passiert mit dem Token-Cursor?",
    "answer": 0,
    "explain": "Vor dem erneuten Aufruf wurde kein Token verbraucht. Jeder Aufruf wartet auf den nächsten. Der Aufrufstapel wächst; schließlich kann ein StackOverflowError auftreten.",
    "video": "2-6",
    "source": "lecture/02-lint/05-rdparser.md",
    "options": [
      "Er bleibt an derselben Stelle.",
      "Er überspringt automatisch das Plus.",
      "Er wandert pro Aufruf zur nächsten Zahl."
    ],
    "module": "conflicts",
    "stage": "understand",
    "objective": "Erkenne das konkrete Problem und wähle den passenden Umbau."
  },
  {
    "id": "q59",
    "lecture": 2,
    "module": "conflicts",
    "stage": "understand",
    "kind": "single",
    "title": "Muss jede Rekursion weg?",
    "prompt": "Warum kann atom → \"(\" expr \")\" beim rekursiven Abstieg sinnvoll sein?",
    "answer": 1,
    "explain": "Vor dem erneuten Parsen des inneren Ausdrucks wird LPAREN konsumiert. Der Parser macht also Fortschritt. Der direkte Selbstaufruf am Anfang einer linksrekursiven Regel hat diesen Fortschritt gerade nicht.",
    "video": "2-6",
    "source": "lecture/02-lint/05-rdparser.md",
    "topic": "Warum kommt der Parser nicht weiter?",
    "objective": "Erkenne das konkrete Problem und wähle den passenden Umbau.",
    "options": [
      "Weil Klammern automatisch alle Fehler verhindern",
      "Weil vor dem rekursiven Aufruf eine Klammer gelesen wird",
      "Weil expr hier niemals rekursiv sein darf"
    ]
  },
  {
    "id": "q23",
    "lecture": 2,
    "topic": "Linksrekursion",
    "kind": "single",
    "title": "Direkte Linksrekursion erkennen",
    "prompt": "Welche Regel ist direkt linksrekursiv?",
    "answer": 1,
    "explain": "In A → A \"+\" INT steht A unmittelbar am linken Anfang der rechten Seite. A → \"(\" A \")\" ist rekursiv, verbraucht beim direkten Abstieg aber zuerst eine Klammer.",
    "video": "2-6",
    "source": "lecture/02-lint/05-rdparser.md",
    "options": [
      "A → \"(\" A \")\" | INT",
      "A → A \"+\" INT | INT",
      "A → INT (\"+\" INT)*"
    ],
    "module": "conflicts",
    "stage": "apply",
    "objective": "Erkenne das konkrete Problem und wähle den passenden Umbau."
  },
  {
    "id": "q26",
    "lecture": 2,
    "topic": "Linksfaktorisierung",
    "kind": "single",
    "title": "Gemeinsamer Anfang",
    "prompt": "S → \"(\" \"+\" X \")\" | \"(\" \"-\" X \")\". Warum reicht das erste Token nicht für die Wahl?",
    "answer": 2,
    "explain": "Beide Alternativen beginnen mit LPAREN. Die öffnende Klammer allein unterscheidet sie nicht. Nach dem gemeinsamen Anfang kann PLUS oder MINUS die Entscheidung ermöglichen.",
    "video": "2-4",
    "source": "lecture/02-lint/05-rdparser.md",
    "options": [
      "Weil X zwingend leer ist.",
      "Weil S sich unmittelbar selbst aufruft.",
      "Weil beide Alternativen mit derselben Klammer beginnen."
    ],
    "module": "conflicts",
    "stage": "apply",
    "objective": "Erkenne das konkrete Problem und wähle den passenden Umbau."
  },
  {
    "id": "q28",
    "lecture": 2,
    "topic": "Linksfaktorisierung",
    "kind": "multi",
    "title": "Zwei verschiedene Umbauten",
    "prompt": "Welche Aussagen stimmen?",
    "answer": [
      0,
      2
    ],
    "explain": "Linksrekursion und gemeinsame Präfixe sind unterschiedliche Hindernisse. Faktorisierung zieht den gemeinsamen Anfang vor. Sie garantiert für beliebige Grammatiken noch kein LL(1); weitere FIRST/FOLLOW-Konflikte können bleiben.",
    "video": "2-6",
    "source": "lecture/02-lint/05-rdparser.md",
    "options": [
      "Linksfaktorisierung kann eine Entscheidung hinter einen gemeinsamen Anfang verschieben.",
      "Jede faktorisierte Grammatik ist automatisch LL(1).",
      "Linksrekursion kann beim direkten rekursiven Abstieg einen Selbstaufruf ohne Tokenverbrauch verursachen.",
      "Linksrekursion ist dasselbe wie Mehrdeutigkeit."
    ],
    "module": "conflicts",
    "stage": "apply",
    "objective": "Erkenne das konkrete Problem und wähle den passenden Umbau."
  },
  {
    "id": "q25",
    "lecture": 2,
    "topic": "Linksrekursion",
    "kind": "practice",
    "title": "Linksrekursion beseitigen",
    "prompt": "Forme A → A \"+\" INT | INT in eine Regel ohne direkte Linksrekursion um. Beschreibe die passende Parser-Schleife.",
    "answer": "A ::= INT ('+' INT)*\n\nErst INT lesen und als result merken.\nSolange PLUS folgt: PLUS lesen, INT lesen,\nresult = Add(result, neueZahl).\n\nAlternativ in BNF:\nA → INT Rest\nRest → \"+\" INT Rest | ε",
    "explain": "Prüfe: Der Start verbraucht eine Zahl. Jede Wiederholung verbraucht Plus und Zahl. ε bedeutet, dass der Rest leer enden darf. Für einen linksassoziativen AST steht der bisherige Baum jeweils links.",
    "video": "2-6",
    "source": "lecture/02-lint/05-rdparser.md",
    "module": "conflicts",
    "stage": "write",
    "objective": "Erkenne das konkrete Problem und wähle den passenden Umbau.",
    "checklist": [
      "Der Start verbraucht eine Zahl. Jede Wiederholung verbraucht Plus und Zahl. ε bedeutet, dass der Rest leer enden darf. Für einen linksassoziativen AST steht der bisherige Baum jeweils links"
    ]
  },
  {
    "id": "q27",
    "lecture": 2,
    "topic": "Linksfaktorisierung",
    "kind": "practice",
    "title": "Regel faktorisieren",
    "prompt": "Ziehe den gemeinsamen Anfang aus der Regel heraus. X ist hier eine bereits definierte Regel.",
    "answer": "S → \"(\" Rest\nRest → \"+\" X \")\" | \"-\" X \")\"",
    "explain": "Prüfe: Die öffnende Klammer wird einmal vor der Auswahl gelesen. Rest kann anhand von + oder - gewählt werden. X und die schließende Klammer bleiben erhalten. Auch S → \"(\" Op X \")\" mit Op → \"+\" | \"-\" ist richtig.",
    "video": "2-4",
    "source": "lecture/02-lint/05-rdparser.md",
    "code": "S → \"(\" \"+\" X \")\" | \"(\" \"-\" X \")\"",
    "module": "conflicts",
    "stage": "write",
    "objective": "Erkenne das konkrete Problem und wähle den passenden Umbau.",
    "checklist": [
      "Die öffnende Klammer wird einmal vor der Auswahl gelesen. Rest kann anhand von + oder - gewählt werden. X und die schließende Klammer bleiben erhalten. Auch S → \"(\" Op X \")\" mit Op → \"+\" | \"-\" ist richtig"
    ]
  },
  {
    "id": "q31",
    "lecture": 3,
    "topic": "L-Expr",
    "kind": "single",
    "title": "Unäres Minus im AST",
    "prompt": "Wie kann (- 5) in L-Expr ohne eigenen Negationsknoten dargestellt werden?",
    "answer": 0,
    "explain": "Negieren heißt 0 − Wert. Sub(IntLiteral(0), IntLiteral(5)) ergibt −5. Die umgekehrte Reihenfolge ergäbe +5. Die 0 ist eine normale Null, kein besonderes Minuszeichen.",
    "video": "3-1",
    "source": "lecture/03-lexpr/01-lexpr.md",
    "options": [
      "Sub(IntLiteral(0), IntLiteral(5))",
      "Sub(IntLiteral(5), IntLiteral(0))",
      "IntLiteral(0)"
    ],
    "module": "expressions",
    "stage": "understand",
    "objective": "Erkläre die Erweiterung von L-Int und wer die Bedeutung einer Operation umsetzt."
  },
  {
    "id": "q60",
    "lecture": 3,
    "module": "expressions",
    "stage": "understand",
    "kind": "single",
    "title": "Wer beachtet Punkt vor Strich?",
    "prompt": "Der Interpreter bekommt bereits Add(1, Mul(2, 3)). Muss er im Quelltext noch nach Vorrangregeln suchen?",
    "answer": 0,
    "explain": "Die Gruppierung steckt schon im AST: Der rechte Teilbaum ist die Multiplikation. Der Interpreter wertet Teilbäume aus. Parser und AST-Builder müssen die Vorrangregeln zuvor richtig abgebildet haben.",
    "video": "3-1",
    "source": "lecture/03-lexpr/01-lexpr.md",
    "topic": "Was kommt mit L-Expr dazu?",
    "objective": "Erkläre die Erweiterung von L-Int und wer die Bedeutung einer Operation umsetzt.",
    "options": [
      "Nein, die Gruppierung steckt bereits im AST.",
      "Ja, er muss den ursprünglichen Text erneut tokenisieren.",
      "Ja, jedes Add muss vor jedem Mul ausgeführt werden."
    ]
  },
  {
    "id": "q32",
    "lecture": 3,
    "topic": "L-Expr",
    "kind": "number",
    "title": "Ganzzahlige Division",
    "prompt": "Welchen Wert ergibt (-7) / 3 mit der Java-int-Semantik des Interpreters?",
    "answer": "-2",
    "explain": "Java schneidet bei ganzzahliger Division in Richtung null ab. −7 / 3 ergibt −2; es wird nicht auf −3 abgerundet.",
    "video": "3-2",
    "source": "lecture/03-lexpr/01-lexpr.md",
    "module": "expressions",
    "stage": "apply",
    "objective": "Erkläre die Erweiterung von L-Int und wer die Bedeutung einer Operation umsetzt."
  },
  {
    "id": "q33",
    "lecture": 3,
    "topic": "L-Expr",
    "kind": "number",
    "title": "Mehrstellige Division",
    "prompt": "Welchen Wert liefert (/ 12 3 2)?",
    "answer": "2",
    "explain": "Die Operanden werden links zusammengefasst: zuerst 12 / 3 = 4, dann 4 / 2 = 2. 12 / (3 / 2) wäre eine andere Gruppierung.",
    "video": "3-2",
    "source": "homework/sheet04-lexpr.md",
    "module": "expressions",
    "stage": "apply",
    "objective": "Erkläre die Erweiterung von L-Int und wer die Bedeutung einer Operation umsetzt."
  },
  {
    "id": "q45",
    "lecture": 3,
    "topic": "Praktische Aufgaben",
    "kind": "practice",
    "title": "Division und Regression testen",
    "prompt": "Skizziere den DivExpr-Fall für den Java-Interpreter. Nenne außerdem drei sinnvolle Tests, darunter Division durch null.",
    "answer": "case DivExpr(var l, var r) -> {\n    int a = asInt(eval(l));\n    int b = asInt(eval(r));\n    yield new IntVal(a / b);\n}\n\nTests: 8 / 3 → 2; (-7) / 3 → -2;\n1 / 0 → ArithmeticException.\nAlte Addition/Subtraktion müssen weiterhin funktionieren.",
    "explain": "Prüfe: Kinder werden ausgewertet, Operandreihenfolge bleibt erhalten, Ergebnis ist IntVal. Java-int-Division durch null wirft bereits eine ArithmeticException; eine eigene Prüfung kann eine verständlichere Sprachfehlermeldung liefern. Vergleiche Division durch null nicht durch Ausführen als gültigen Referenzfall in C++.",
    "video": "3-2",
    "source": "homework/sheet04-lexpr.md",
    "module": "expressions",
    "stage": "write",
    "objective": "Erkläre die Erweiterung von L-Int und wer die Bedeutung einer Operation umsetzt.",
    "checklist": [
      "Kinder werden ausgewertet, Operandreihenfolge bleibt erhalten, Ergebnis ist IntVal. Java-int-Division durch null wirft bereits eine ArithmeticException",
      "eine eigene Prüfung kann eine verständlichere Sprachfehlermeldung liefern. Vergleiche Division durch null nicht durch Ausführen als gültigen Referenzfall in C++"
    ]
  },
  {
    "id": "q36",
    "lecture": 3,
    "topic": "Vorrang",
    "kind": "single",
    "title": "Assoziativität",
    "prompt": "Wie wird 8 / 4 / 2 bei Linksassoziativität gruppiert?",
    "answer": 1,
    "explain": "Bei gleichem Vorrang legt Assoziativität die Gruppierung fest. Linksassoziativ heißt hier (8 / 4) / 2 = 1. Rechts gruppiert wäre 8 / (4 / 2) = 4.",
    "video": "3-3",
    "source": "lecture/03-lexpr/02-precedence.md",
    "options": [
      "8 / (4 / 2)",
      "(8 / 4) / 2",
      "Die Gruppierung ist bei Division egal."
    ],
    "module": "precedence",
    "stage": "understand",
    "objective": "Lege die Gruppierung fest und erkenne sie im Baum und in der Grammatik."
  },
  {
    "id": "q34",
    "lecture": 3,
    "topic": "Vorrang",
    "kind": "number",
    "title": "Punkt vor Strich",
    "prompt": "Welchen Wert hat 1 + 2 * 3 in C-Expr?",
    "answer": "7",
    "explain": "Multiplikation bindet stärker. Der AST ist Add(1, Mul(2,3)); zuerst 2 × 3 = 6, danach 1 + 6 = 7.",
    "video": "3-3",
    "source": "homework/sheet04-lexpr.md",
    "module": "precedence",
    "stage": "apply",
    "objective": "Lege die Gruppierung fest und erkenne sie im Baum und in der Grammatik."
  },
  {
    "id": "q35",
    "lecture": 3,
    "topic": "Vorrang",
    "kind": "number",
    "title": "Klammern ändern die Struktur",
    "prompt": "Welchen Wert hat (1 + 2) * 3?",
    "answer": "9",
    "explain": "Die Klammern machen die Addition zu einem gemeinsamen Teilbaum: Mul(Add(1,2),3). Erst 1 + 2 = 3, dann 3 × 3 = 9.",
    "video": "3-3",
    "source": "homework/sheet04-lexpr.md",
    "module": "precedence",
    "stage": "apply",
    "objective": "Lege die Gruppierung fest und erkenne sie im Baum und in der Grammatik."
  },
  {
    "id": "q61",
    "lecture": 3,
    "module": "precedence",
    "stage": "apply",
    "kind": "single",
    "title": "Unäres Minus zu schwach gebunden",
    "prompt": "atom : '-' expr | INT; lässt das Minus den ganzen folgenden Ausdruck erfassen. Welche Variante bindet es enger?",
    "answer": 2,
    "explain": "Mit '-' atom umfasst das Minus nur den folgenden atom. Ein ganzes expr würde auch schwächer bindende Additionen aufnehmen: -1+2 könnte so zu -(1+2) werden. Klammern dürfen in atom weiterhin ausdrücklich ein expr enthalten.",
    "video": "3-3",
    "source": "lecture/03-lexpr/02-precedence.md",
    "topic": "Welche Operation gehört zusammen?",
    "objective": "Lege die Gruppierung fest und erkenne sie im Baum und in der Grammatik.",
    "options": [
      "atom : expr;",
      "atom : '-' expr expr;",
      "atom : '-' atom | INT | '(' expr ')';"
    ],
    "level": "Vertiefung"
  },
  {
    "id": "q37",
    "lecture": 3,
    "topic": "Vorrang",
    "kind": "practice",
    "title": "Gestufte Grammatik schreiben",
    "prompt": "Schreibe eine C-Expr-Grammatik mit +, -, *, /, unärem Minus, Klammern und INT. Multiplikation/Division sollen stärker binden als Addition/Subtraktion.",
    "answer": "start ::= expr EOF\nexpr  ::= term (('+' | '-') term)*\nterm  ::= atom (('*' | '/') atom)*\natom  ::= '-' atom | '(' expr ')' | INT",
    "explain": "Prüfe: expr ruft term auf, term ruft atom auf. Dadurch wird der stärker bindende Teil zuerst als zusammengehörige Struktur erkannt. Klammern springen zurück zu expr. Beim AST-Bau müssen die binären Wiederholungen jeweils links gefaltet werden.",
    "video": "3-4",
    "source": "homework/sheet04-lexpr.md",
    "module": "precedence",
    "stage": "write",
    "objective": "Lege die Gruppierung fest und erkenne sie im Baum und in der Grammatik.",
    "checklist": [
      "expr ruft term auf, term ruft atom auf. Dadurch wird der stärker bindende Teil zuerst als zusammengehörige Struktur erkannt. Klammern springen zurück zu expr. Beim AST-Bau müssen die binären Wiederholungen jeweils links gefaltet werden"
    ]
  },
  {
    "id": "q38",
    "lecture": 3,
    "topic": "ANTLR",
    "kind": "single",
    "title": "Parser- und Lexerregeln",
    "prompt": "Welche ANTLR-Zeile ist eine Lexerregel?",
    "answer": 2,
    "explain": "Lexerregeln beginnen in ANTLR mit einem Großbuchstaben, Parserregeln mit einem Kleinbuchstaben. INT beschreibt hier eine oder mehrere Ziffern.",
    "video": "3-5",
    "source": "lecture/03-lexpr/03-antlr-grammar.md",
    "options": [
      "expr : INT EOF ;",
      "atom : INT ;",
      "INT : [0-9]+ ;"
    ],
    "module": "antlr",
    "stage": "understand",
    "objective": "Unterscheide Lexer- und Parserregeln und erkläre, welche Regel greift."
  },
  {
    "id": "q62",
    "lecture": 3,
    "module": "antlr",
    "stage": "understand",
    "kind": "single",
    "title": "Wozu dient #addExpr?",
    "prompt": "Was bewirkt ein Label wie #addExpr an einer Parseralternative?",
    "answer": 1,
    "explain": "Das Label benennt die Alternative. ANTLR erzeugt dazu einen eigenen Context und passende Visitor-/Listener-Einstiegspunkte. Die Addition selbst muss dein AST-Builder oder Interpreter umsetzen.",
    "video": "3-5",
    "source": "lecture/03-lexpr/03-antlr-grammar.md",
    "topic": "Wie beschreibt man Regeln in ANTLR?",
    "objective": "Unterscheide Lexer- und Parserregeln und erkläre, welche Regel greift.",
    "options": [
      "Es berechnet sofort die Summe.",
      "Es macht die Alternative im erzeugten Visitor gezielt ansprechbar.",
      "Es definiert ein Lexer-Token ADD."
    ]
  },
  {
    "id": "q41",
    "lecture": 3,
    "topic": "ANTLR",
    "kind": "single",
    "title": "Linksrekursion in ANTLR4",
    "prompt": "Welche Aussage ist korrekt?",
    "answer": 0,
    "explain": "ANTLR4 unterstützt bestimmte direkt linksrekursive Ausdrucksregeln und transformiert sie intern. Daraus folgt nicht, dass jede Form von direkter oder indirekter Linksrekursion unterstützt wird. Bei direkt linksrekursiven binären Alternativen beeinflusst ihre Reihenfolge den Vorrang.",
    "video": "3-7",
    "source": "lecture/03-lexpr/03-antlr-grammar.md",
    "options": [
      "ANTLR4 kann bestimmte direkt linksrekursive Ausdrucksregeln umformen.",
      "ANTLR4 verbietet jede direkt linksrekursive Ausdrucksregel.",
      "ANTLR4 akzeptiert grundsätzlich jede indirekte Linksrekursion."
    ],
    "module": "antlr",
    "stage": "understand",
    "objective": "Unterscheide Lexer- und Parserregeln und erkläre, welche Regel greift.",
    "level": "Vertiefung"
  },
  {
    "id": "q39",
    "lecture": 3,
    "topic": "ANTLR",
    "kind": "single",
    "title": "Längster Treffer",
    "prompt": "Gegeben sind IF : 'if'; und ID : [a-z]+; in dieser Reihenfolge. Was wird aus ifx?",
    "answer": 1,
    "explain": "ID kann alle drei Zeichen ifx erkennen. IF passt nur auf zwei. Der längere Treffer gewinnt vor der Regelreihenfolge. Für genau if gewinnen bei gleicher Länge die frühere IF-Regel und damit das Schlüsselwort.",
    "video": "3-6",
    "source": "lecture/03-lexpr/03-antlr-grammar.md",
    "options": [
      "IF gefolgt von ID(\"x\")",
      "Ein ID-Token mit Lexem ifx",
      "Immer ein Lexerfehler"
    ],
    "module": "antlr",
    "stage": "apply",
    "objective": "Unterscheide Lexer- und Parserregeln und erkläre, welche Regel greift."
  },
  {
    "id": "q63",
    "lecture": 3,
    "module": "antlr",
    "stage": "apply",
    "kind": "single",
    "title": "Gleich lange Treffer",
    "prompt": "IF : 'if'; steht vor ID : [a-z]+;. Beide erkennen die vollständige Eingabe if. Welches Token gewinnt?",
    "answer": 0,
    "explain": "Beide Treffer haben Länge 2. Jetzt entscheidet die Reihenfolge der expliziten Regeln: IF steht zuerst. Für ifx wäre ID länger und würde unabhängig davon gewinnen.",
    "video": "3-5",
    "source": "lecture/03-lexpr/03-antlr-grammar.md",
    "topic": "Wie beschreibt man Regeln in ANTLR?",
    "objective": "Unterscheide Lexer- und Parserregeln und erkläre, welche Regel greift.",
    "options": [
      "IF",
      "ID",
      "Zwei Tokens: I und F"
    ]
  },
  {
    "id": "q42",
    "lecture": 3,
    "topic": "ANTLR",
    "kind": "single",
    "title": "Literal-Falle aus Blatt 4",
    "prompt": "Bei dieser kombinierten Grammatik wird 0 als implizites Literal-Token erkannt. Warum scheitert die Eingabe 0 trotzdem im Parser?",
    "answer": 1,
    "explain": "Das implizite Token für das Literal '0' gewinnt beim gleich langen Treffer vor NUM. Als alleinige Eingabe erlaubt foo aber nur ID oder NUM; das Literal '0' ist nur nach ID()= vorgesehen. 10 und 01 sind längere NUM-Treffer.",
    "video": "3-6",
    "source": "homework/sheet04-lexpr.md",
    "options": [
      "Weil [0-9]+ die Ziffer 0 ausschließt.",
      "Weil das Literal-Token weder ID noch NUM ist und allein keine passende Alternative hat.",
      "Weil EOF eine zusätzliche eingetippte Null verlangt."
    ],
    "code": "foo : (ID '(' ')' '=' '0' | ID | NUM) EOF;\nID : [a-z][a-zA-Z]*;\nNUM : [0-9]+;\nWS : [ \\t\\n]+ -> skip;",
    "module": "antlr",
    "stage": "apply",
    "objective": "Unterscheide Lexer- und Parserregeln und erkläre, welche Regel greift.",
    "level": "Vertiefung"
  },
  {
    "id": "q40",
    "lecture": 3,
    "topic": "ANTLR",
    "kind": "practice",
    "title": "ANTLR-Grammatik formulieren",
    "prompt": "Übertrage die gestufte C-Expr-Grammatik nach ANTLR. Ignoriere Whitespace und C-Zeilenkommentare.",
    "answer": "grammar CExpr;\nstart : expr EOF ;\nexpr  : term (('+' | '-') term)* ;\nterm  : atom (('*' | '/') atom)* ;\natom  : '-' atom | '(' expr ')' | INT ;\nINT   : [0-9]+ ;\nWS    : [ \\t\\r\\n]+ -> skip ;\nCOMMENT : '//' ~[\\r\\n]* -> skip ;",
    "explain": "Prüfe: Parserregeln klein, INT/WS/COMMENT groß; Doppelpunkt und Semikolon je Regel; EOF in start; Kommentar darf auch ohne abschließenden Zeilenumbruch enden. Der AST-Builder ist ein eigener weiterer Schritt.",
    "video": "3-5",
    "source": "homework/sheet04-lexpr.md",
    "module": "antlr",
    "stage": "write",
    "objective": "Unterscheide Lexer- und Parserregeln und erkläre, welche Regel greift.",
    "checklist": [
      "Parserregeln klein, INT/WS/COMMENT groß",
      "Doppelpunkt und Semikolon je Regel",
      "EOF in start",
      "Kommentar darf auch ohne abschließenden Zeilenumbruch enden. Der AST-Builder ist ein eigener weiterer Schritt"
    ]
  },
  {
    "id": "q43",
    "lecture": 3,
    "topic": "AST-Visitor",
    "kind": "single",
    "title": "Was baut der Visitor?",
    "prompt": "Welche Pipeline passt zur ANTLR-Variante im Kurs?",
    "answer": 2,
    "explain": "ANTLR liefert zunächst den Parse-Tree. Unser Visitor besucht ihn und erzeugt die eigenen Expr-Knoten. Der Interpreter wertet diesen AST aus und erhält dadurch dieselbe Art von Eingabe wie beim handgeschriebenen Parser.",
    "video": "3-8",
    "source": "lecture/03-lexpr/04-antlr-visitor.md",
    "options": [
      "Quelltext → Interpreter → Token → AST",
      "Quelltext → AST → Lexer → Wert",
      "Quelltext → Token → Parse-Tree → AST-Builder → AST → Interpreter → Wert"
    ],
    "module": "visitor",
    "stage": "understand",
    "objective": "Erkläre, was ANTLR liefert und was der selbst geschriebene AST-Builder ergänzt."
  },
  {
    "id": "q64",
    "lecture": 3,
    "module": "visitor",
    "stage": "understand",
    "kind": "single",
    "title": "Warum reicht der Standardbesuch nicht?",
    "prompt": "Für parens : '(' expr ')' kann der Standard-Visitor am Ende null liefern. Welche eigene Rückgabe ist sinnvoll?",
    "answer": 2,
    "explain": "Der Inhalt der Klammern ist der relevante Ausdruck. visit(ctx.expr()) liefert dessen AST. Der Standardbesuch kann stattdessen das Ergebnis des letzten Kindes, der schließenden Klammer, zurückgeben.",
    "video": "3-8",
    "source": "lecture/03-lexpr/04-antlr-visitor.md",
    "topic": "Wie entsteht der AST mit ANTLR?",
    "objective": "Erkläre, was ANTLR liefert und was der selbst geschriebene AST-Builder ergänzt.",
    "options": [
      "return null;",
      "return new IntLiteral(0);",
      "return visit(ctx.expr());"
    ],
    "level": "Vertiefung"
  },
  {
    "id": "q65",
    "lecture": 3,
    "module": "visitor",
    "stage": "apply",
    "kind": "single",
    "title": "EOF überschreibt das Ergebnis",
    "prompt": "start : expr EOF; soll den AST des Ausdrucks liefern. Welche Rückgabe passt im AST-Builder?",
    "answer": 1,
    "explain": "Besuche gezielt expr und gib seinen AST zurück. EOF gehört zur Vollständigkeitsprüfung des Parsers, trägt aber keinen eigenen Ausdruck zum AST bei. Der Standardbesuch aller Kinder kann beim letzten Terminal null ergeben.",
    "video": "3-8",
    "source": "lecture/03-lexpr/04-antlr-visitor.md",
    "topic": "Wie entsteht der AST mit ANTLR?",
    "objective": "Erkläre, was ANTLR liefert und was der selbst geschriebene AST-Builder ergänzt.",
    "options": [
      "return visit(ctx.EOF());",
      "return visit(ctx.expr());",
      "return ctx.getText();"
    ],
    "level": "Vertiefung"
  },
  {
    "id": "q44",
    "lecture": 3,
    "topic": "Praktische Aufgaben",
    "kind": "practice",
    "title": "Visitor für Addition",
    "prompt": "Gegeben ist die ANTLR-Alternative expr '+' expr #Add. Skizziere visitAdd im AST-Builder. ctx.expr(0) und ctx.expr(1) sind die beiden Teil-Ausdrücke.",
    "answer": "@Override\npublic Expr visitAdd(CExprParser.AddContext ctx) {\n    Expr left = visit(ctx.expr(0));\n    Expr right = visit(ctx.expr(1));\n    return new AddExpr(left, right);\n}",
    "explain": "Prüfe: visit baut beide Kinder rekursiv; der neue Knoten ist AddExpr; es wird noch kein Zahlenwert berechnet. Der konkrete Context-Klassenname hängt vom Grammatiknamen und dem Label ab.",
    "video": "3-8",
    "source": "lecture/03-lexpr/04-antlr-visitor.md",
    "module": "visitor",
    "stage": "write",
    "objective": "Erkläre, was ANTLR liefert und was der selbst geschriebene AST-Builder ergänzt.",
    "checklist": [
      "visit baut beide Kinder rekursiv",
      "der neue Knoten ist AddExpr",
      "es wird noch kein Zahlenwert berechnet. Der konkrete Context-Klassenname hängt vom Grammatiknamen und dem Label ab"
    ]
  }
];
