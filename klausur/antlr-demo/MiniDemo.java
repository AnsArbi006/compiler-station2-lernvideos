import org.antlr.v4.runtime.BaseErrorListener;
import org.antlr.v4.runtime.CharStreams;
import org.antlr.v4.runtime.CommonTokenStream;
import org.antlr.v4.runtime.RecognitionException;
import org.antlr.v4.runtime.Recognizer;

public class MiniDemo {
    sealed interface Expr permits IntLiteral, AddExpr {}
    record IntLiteral(int value) implements Expr {}
    record AddExpr(Expr left, Expr right) implements Expr {}

    static class Builder extends MiniBaseVisitor<Expr> {
        @Override
        public Expr visitNum(MiniParser.NumContext ctx) {
            return new IntLiteral(Integer.parseInt(ctx.INT().getText()));
        }

        @Override
        public Expr visitExpr(MiniParser.ExprContext ctx) {
            Expr acc = visit(ctx.atom(0));
            for (int i = 1; i < ctx.atom().size(); i++) {
                acc = new AddExpr(acc, visit(ctx.atom(i)));
            }
            return acc;
        }

        @Override
        public Expr visitGroup(MiniParser.GroupContext ctx) {
            return visit(ctx.expr());
        }

        @Override
        public Expr visitStart(MiniParser.StartContext ctx) {
            return visit(ctx.expr());
        }
    }

    static class SyntaxError extends RuntimeException {
        SyntaxError(String message) {
            super(message);
        }
    }

    static class StopOnError extends BaseErrorListener {
        @Override
        public void syntaxError(Recognizer<?, ?> recognizer, Object symbol, int line,
                                int column, String message, RecognitionException cause) {
            throw new SyntaxError("Zeile " + line + ", Spalte " + (column + 1) + ": " + message);
        }
    }

    static Expr parse(String text) {
        var errors = new StopOnError();
        var lexer = new MiniLexer(CharStreams.fromString(text));
        lexer.removeErrorListeners();
        lexer.addErrorListener(errors);
        var parser = new MiniParser(new CommonTokenStream(lexer));
        parser.removeErrorListeners();
        parser.addErrorListener(errors);
        return new Builder().visit(parser.start());
    }

    static int eval(Expr e) {
        if (e instanceof IntLiteral number) return number.value();
        AddExpr sum = (AddExpr) e;
        return eval(sum.left()) + eval(sum.right());
    }

    static void expectTree(String input, Expr expected) {
        Expr actual = parse(input);
        if (!expected.equals(actual)) {
            throw new AssertionError(input + ": erwartet " + expected + ", erhalten " + actual);
        }
        System.out.println("OK  " + input + " → " + actual + " → " + eval(actual));
    }

    static void runTests() {
        var two = new IntLiteral(2);
        var three = new IntLiteral(3);
        var four = new IntLiteral(4);
        expectTree("2 + 3 + 4", new AddExpr(new AddExpr(two, three), four));
        expectTree("2 + (3 + 4)", new AddExpr(two, new AddExpr(three, four)));
        try {
            parse("2 + 3 4");
            throw new AssertionError("Das zusätzliche Token 4 muss einen Fehler auslösen.");
        } catch (SyntaxError expected) {
            System.out.println("OK  Resttoken erkannt → " + expected.getMessage());
        }
    }

    public static void main(String[] args) {
        if (args.length == 0) {
            runTests();
            return;
        }
        Expr tree = parse(String.join(" ", args));
        System.out.println("AST: " + tree);
        System.out.println("Wert: " + eval(tree));
    }
}
