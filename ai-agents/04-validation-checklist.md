# 04 — Validate a generated model and review its diagram

Use the checks that apply to the engineering question. A parser checks the spelling and structure of a model. Name resolution connects references to declarations. Semantic validation checks the constraints implemented by the tool. Evaluating a calculation or inspecting a physical system answers a separate question.

## Load and check

- [ ] Identify the target specification, tool version and standard library release. Record whether the model uses formal SysML 2.0 or a particular 2.1 revision. Keep implementations and libraries from the same distribution together.
- [ ] Load the full model context. Include sibling projects supplying definitions, libraries with quantity types and units, and packages imported by the example. For an excerpt, identify its enclosing package and any prerequisites.
- [ ] Parse the model and run the tool's diagnostics. Follow the first syntax error to its source before acting on later errors. Recheck after each repair.
- [ ] Resolve names and review semantic diagnostics. If `SI::kg` and many other library names all fail at once, check the library path and project references first. If only one name fails, inspect its spelling, scope, imports and visibility.

## Run the Aliot checks

From the repository root, validate the standalone models using Aliot’s CLI and its bundled standard library. The examples below use version `0.59.0` with Node.js 20 or later. The JSON report lists the tool version, checked files, diagnostic counts, and each finding. [Aliot SysML v2](https://aliot.dev/sysml) · [Aliot validation CLI](https://www.npmjs.com/package/sysml-validate)

```sh
npx --yes sysml-validate@0.59.0 examples/ --format json
```

For a model that uses definitions elsewhere in the project, add `--workspace .` when running from the project root. A complete package copied from a Markdown block can be checked as a standalone `.sysml` file. To check the embedded lesson models together, run `npm ci` in this repository, then `node tools/check-lessons.mjs`. [Lesson checker](../tools/check-lessons.mjs)

If the question concerns wiring, export an interconnection view anchored on the owning assembly. This command writes a diagram of the flashlight, including its internal ports and connections. [Flashlight source](../examples/flashlight.sysml) · [Aliot diagram CLI](https://www.npmjs.com/package/sysml-diagram)

```sh
npx --yes sysml-diagram@0.59.0 export --file examples/flashlight.sysml \
    --view iv --anchor FlashlightModel::Flashlight --out flashlight-wiring.svg
```

Open the SVG and trace the two links through the switch. For an action sequence choose `--view afv` and anchor on its action. For modes and transitions choose `--view stv` and anchor on the state definition or usage. An exporter can write a diagram even when it reports model problems, so inspect its exit status and diagnostics as well as the output. Both commands use exit code 0 for success, 1 for a failed check or export, and 2 for an invocation or environment error. Add `--strict` when the task requires warnings to fail the check.

## Review the model's meaning

| Inspect | Question to answer |
|---|---|
| Structure | Does each usage have the intended type, ownership and cardinality? Does a redefinition refine the intended feature? |
| Boundaries | Do the ends of each connection resolve in context? Do conjugation, exchanged items and directions match the design? |
| Behavior | Are entry points, transitions, triggers and succession targets defined? Are order and data transfer both modeled where required? |
| Values | Do parameters and units have the right dimensions? Does the model distinguish an unknown value from zero? Do boundary comparisons match words such as “at least” and “below”? |
| Requirements | Does the text preserve the obligation and its conditions? Does each formal predicate express the intended scope? Can the subject of each satisfaction or verification claim be identified? |
| Cases and evidence | Does the case objective identify what should be established? Where do predicted, measured and required values come from? What would constitute a failing result? |
| Changes of target | Were revised constructs and libraries checked against the issue resolutions for the target release? Can a reader tell which revision each changed example needs? |

## Report the result

Give the CLI version, library used, files examined and actual errors or warnings. For findings, cite the diagnostic code and source location. For a diagram, give the view, qualified anchor and output path, and describe one relationship you checked visually. If you also evaluated an expression, give the inputs, units and result. Distinguish design evidence such as a computed value from physical test evidence such as an inspection record. If validation was limited to reading the source, describe that review and identify the checks that still need tooling.

For a review of the library cart example, report the proposed rating and the requirement threshold separately. Even after the model loads cleanly, the actual plate rating is still an input for the planned inspection. [Worked inspection plan](01-modeling-guide.md#worked-request--a-library-cart)
