import java.nio.file.Files;
import java.nio.file.Path;
import java.util.regex.Pattern;
import org.omg.sysml.interactive.SysMLInteractive;

/** Validate self-contained models and the complete SysML code blocks in these lessons. */
class ValidateModels {
    private static final Pattern SYSML_BLOCK = Pattern.compile(
            "(?ms)^```sysml[ \\t]*\\R(.*?)^```[ \\t]*\\r?$");

    public static void main(String[] args) throws Exception {
        if (args.length < 2 || !Files.isDirectory(Path.of(args[0], "Systems Library"))) {
            System.err.println("Usage: ValidateModels <sysml.library directory> <model.sysml or lesson.md> ...");
            System.exit(2);
        }
        var pilot = SysMLInteractive.createInstance();
        pilot.loadLibrary(Path.of(args[0]).toAbsolutePath().toString());
        boolean success = true;
        for (int i = 1; i < args.length; i++) {
            Path path = Path.of(args[i]);
            String text = Files.readString(path);
            if (path.toString().endsWith(".md")) {
                var blocks = SYSML_BLOCK.matcher(text);
                while (blocks.find()) {
                    int precedingLines = (int) text.substring(0, blocks.start(1)).lines().count();
                    success &= validate(pilot, path, blocks.group(1), precedingLines);
                }
            } else {
                success &= validate(pilot, path, text, 0);
            }
        }
        System.exit(success ? 0 : 1);
    }

    private static boolean validate(SysMLInteractive pilot, Path path, String text, int precedingLines) {
        String location = precedingLines == 0 ? path.toString() : path + ":" + (precedingLines + 1);
        var result = pilot.process(text, false);
        if (result.getException() != null) {
            System.err.println(location + ": " + result.formatException());
            return false;
        }
        for (var issue : result.getIssues()) {
            Integer line = issue.getLineNumber();
            String at = line == null ? location : path + ":" + (precedingLines + line);
            System.out.printf("%s: %s: %s%n", at, issue.getSeverity(), issue.getMessage());
        }
        if (result.getIssues().isEmpty()) {
            System.out.println(location + ": clean");
        }
        if (!result.hasErrors()) {
            pilot.removeResource();
        }
        return !result.hasErrors();
    }
}
