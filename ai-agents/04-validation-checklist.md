# 04 — Validate a generated model

Use the checks that apply to the engineering question. A parser checks the spelling and structure of a model. Name resolution connects references to declarations. Semantic validation checks the constraints implemented by the tool. Evaluating a calculation or inspecting a physical system answers a separate question.

## Load and check

- [ ] Identify the target specification, tool version and standard library release. Record whether the model uses formal SysML 2.0 or a particular 2.1 revision. Keep implementations and libraries from the same distribution together.
- [ ] Load the full model context. Include sibling projects supplying definitions, libraries with quantity types and units, and packages imported by the example. For an excerpt, identify its enclosing package and any prerequisites.
- [ ] Parse the model and run the tool's diagnostics. Follow the first syntax error to its source before acting on later errors. Recheck after each repair.
- [ ] Resolve names and review semantic diagnostics. If `SI::kg` and many other library names all fail at once, check the library path and project references first. If only one name fails, inspect its spelling, scope, imports and visibility.

For a standalone teaching package, the repository includes a small driver for the Pilot kernel. From the repository root, set `PILOT_JAR` to the installed kernel's all-in-one JAR and `SYSML_LIBRARY` to the matching release's `sysml.library` directory. For cross-project models, configure project references in the editor and build the dependent projects together. [Validation driver](../tools/ValidateModels.java) · [Tagged Eclipse project setup](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/install/eclipse/README.adoc)

```sh
java -cp "$PILOT_JAR" tools/ValidateModels.java "$SYSML_LIBRARY" examples/flashlight.sysml
```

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

Give the tool and version, the library release, the files examined and the actual errors or warnings. If you also evaluated an expression, give the inputs, units and result. Distinguish design evidence such as a computed value from physical test evidence such as an inspection record. If validation was limited to reading the source, describe that review and identify the checks that still need tooling.

For a review of the library cart example, report the proposed rating and the requirement threshold separately. Even after the model loads cleanly, the actual plate rating is still an input for the planned inspection. [Worked inspection plan](01-modeling-guide.md#worked-request--a-library-cart)
