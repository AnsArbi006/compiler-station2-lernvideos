window.QUIZ_QUESTIONS = [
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
    ]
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
    "hint": "Die erste Zahl ist der Startwert. Ziehe jede weitere Zahl nacheinander ab."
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
    "source": "homework/sheet03-lint.md"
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
    ]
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
    ]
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
    ]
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
    "code": "case SubExpr(var l, var r) -> {\n    // Dein Code\n}"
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
    "source": "homework/sheet03-lint.md"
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
    "source": "lecture/02-lint/02-grammar.md"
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
    ]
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
    "hint": "Mögliche Arten: LPAREN, RPAREN, PLUS, MINUS, INT, EOF."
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
    ]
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
    "code": "42 ;; Kommentar\n+ 5"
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
    "source": "lecture/02-lint/04-lexer.md"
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
    "source": "homework/sheet03-lint.md"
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
    ]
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
    "source": "lecture/02-lint/05-rdparser.md"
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
    "code": "S → \"(\" \"+\" X \")\" | \"(\" \"-\" X \")\""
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
    ]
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
    "source": "homework/sheet03-lint.md"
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
    "source": "homework/sheet03-lint.md"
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
    "source": "lecture/03-lexpr/01-lexpr.md"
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
    "source": "homework/sheet04-lexpr.md"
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
    "source": "homework/sheet04-lexpr.md"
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
    "source": "homework/sheet04-lexpr.md"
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
    ]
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
    "source": "homework/sheet04-lexpr.md"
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
    ]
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
    ]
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
    "source": "homework/sheet04-lexpr.md"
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
    "code": "foo : (ID '(' ')' '=' '0' | ID | NUM) EOF;\nID : [a-z][a-zA-Z]*;\nNUM : [0-9]+;\nWS : [ \\t\\n]+ -> skip;"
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
    ]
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
    "source": "lecture/03-lexpr/04-antlr-visitor.md"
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
    "source": "homework/sheet04-lexpr.md"
  }
];
