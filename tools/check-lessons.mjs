import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);
const manifest = require.resolve("sysml-validate/package.json");
const { bin, version } = JSON.parse(readFileSync(manifest, "utf8"));
const cli = join(dirname(manifest), bin["sysml-validate"]);
const scratch = mkdtempSync(join(tmpdir(), "aliot-lessons-"));
const model = join(scratch, "lesson.sysml");
const pages = process.argv.slice(2);
let checked = 0;

try {
    if (pages.length === 0) {
        for (const directory of ["learning", "language", "ai-agents"]) {
            for (const name of readdirSync(directory).sort()) {
                if (name.endsWith(".md")) pages.push(join(directory, name));
            }
        }
    }

    for (const page of pages) {
        const lines = readFileSync(page, "utf8").split(/\r?\n/);
        for (let i = 0; i < lines.length; i++) {
            if (lines[i].trimEnd() !== "```sysml") continue;
            const start = ++i;
            while (i < lines.length && lines[i].trimEnd() !== "```") i++;
            if (i === lines.length) throw new Error(`${page}:${start}: unclosed SysML block`);

            // Each teaching example resolves its own names against Aliot’s bundled library.
            writeFileSync(model, lines.slice(start, i).join("\n") + "\n");
            const run = spawnSync(process.execPath,
                [cli, model, "--strict", "--format", "json", "--no-config"],
                { cwd: scratch, encoding: "utf8" });
            if (run.error) throw run.error;
            if (run.status !== 0 && run.status !== 1) {
                throw new Error(run.stderr || `sysml-validate stopped with status ${run.status}`);
            }
            for (const diagnostic of JSON.parse(run.stdout).diagnostics) {
                const { line, character } = diagnostic.range.start;
                console.error(`${page}:${start + line}:${character}: ${diagnostic.severity} [${diagnostic.code}] ${diagnostic.message}`);
            }
            if (run.status === 1) process.exitCode = 1;
            checked++;
        }
    }

    console.log(`sysml-validate ${version} checked ${checked} embedded models.`);
} finally {
    rmSync(scratch, { recursive: true, force: true });
}
