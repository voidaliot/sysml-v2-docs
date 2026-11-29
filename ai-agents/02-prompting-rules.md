# 02 — Authoring rules for modeling assistants

Use these rules when generating or editing textual SysML. Resolve language questions against the specification for the project's target. Treat naming, indentation and file organization as project conventions. [SysML 2.0 language specification](https://www.omg.org/spec/SysML/2.0/Language/PDF) · [SysML 2.1 Beta 2 documents](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/doc)

## Names, visibility and notation

- Use the keyword spelling in the grammar. Quote a model name with single quotes when it contains spaces or collides with a keyword. Double quotes delimit string values.
- Use `::` to qualify a member name, as in `SI::kg`. Use `.` for feature navigation, as in `cart.caster.diameter`. One finds a declaration in a namespace, the other accesses a feature in context.
- Give every import explicit visibility. Use `private import ScalarValues::Integer;` for a local dependency. Use `public import` intentionally when clients should see the imported membership. The grammar also provides `protected` for inherited visibility. See Part 1, §7.5.3. [Formal language specification](https://www.omg.org/spec/SysML/2.0/Language/PDF)
- A declaration such as `part def Caster;` can also use a body, as in `part def Caster { attribute width : ISQ::LengthValue; }`. Other constructs have their own productions. A result expression, for example, can appear at the end of a calculation body. Consult the production for the construct being edited. [Tagged textual grammar](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/bnf/SysML-textual-bnf.kebnf)
- Place `doc /* ... */` in the body of the element it documents. A package can have its own documentation. Use `//` or `//* ... */` for ordinary notes without creating an element in the model. [SysML 2.0 language specification, §§7.4–7.5](https://www.omg.org/spec/SysML/2.0/Language/PDF)

## Types, roles and values

| Construct | Check in the user's model |
|---|---|
| `part def Shelf;` | A definition introduces a type. `part shelves : Shelf [2];` describes the role played by two shelves in context. |
| `part def MobileShelf :> Shelf;` | A definition can specialize another definition. On a usage, `:>` can subset another feature. A redefinition, written `:>>`, specializes an existing feature and replaces it in the specializing context. |
| `part trays : Tray [0..2];` | Bounds describe the permitted number of values. Both `trays : Tray [0..2]` and `trays [0..2] : Tray` are available in the usage grammar. State the bounds when cardinality matters. |
| `port inlet : ~FeedPort;` | Conjugating the port type reverses directed features. Check the payload type and multiplicities at the connected ends. |
| `attribute load : ISQ::MassValue = 5 [SI::kg];` | Resolve the quantity type and unit against the target libraries. Give a literal for a dimensional quantity a compatible unit. Scalar counts and quantity-valued expressions can use their own natural forms. |
| `require constraint { a == b }` | Use `==` to compare values. Use `=` for a feature value, binding or named invocation argument as the relevant production permits. Use `and` and `or` for conditional Boolean evaluation. The library also defines Boolean operators `&` and `\|`. |

Names can resolve through ownership, inheritance, imports and qualification. A declaration may appear later in its file or in a different file of the loaded project. Resolve a library name or check its declaration before generating a substitute type. [Tagged standard libraries](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/sysml.library)

## Behavior and traceability

- Write one succession per pair of actions when using the explicit form, e.g. `first collect then sort;` followed by `first sort then shelve;`. A transfer between action parameters additionally needs the appropriate flow or binding.
- Use `verification def`, `analysis def` and `use case def` for the respective definitions. Keep the case's subject, its objective, and its return value distinct.
- A requirement always has a subject in the model. It may inherit its subject and constraints. Declare a typed subject when an expression needs its features. An informal requirement may capture the obligation in `doc` while its measure is still being agreed.
- For a reference such as `satisfy loadLimit by cart;` or `verify loadLimit;`, resolve `loadLimit` to a requirement **usage**. If a reusable definition exists, declare a usage typed by that definition. In a verification objective, identify the requirement on the case subject. Record measured evidence separately from the relationship. [Worked requirement and verification example](01-modeling-guide.md)

## When targeting 2.1 Beta 2

Check the matching language, library and tool revisions before changing a working 2.0 model. For example, SYSML21-319 adds optional membership visibility to the `AnnotatingMember` production. If a model uses that form, label its target and check support in its parser. SYSML21-300 corrects the subrequirement specialization rule to exclude assumed requirements. Preserve whether an obligation is assumed or required when migrating a requirement hierarchy. [Ballots 1 and 2](https://github.com/Systems-Modeling/SysML-v2-Release/releases/tag/2026-05) · [Ballot 3](https://github.com/Systems-Modeling/SysML-v2-Release/releases/tag/2026-07) · [Cumulative changes against 2.0](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/doc/changes)

## Prompt for an Aliot model review

> Validate the changed model with `sysml-validate`. Report the CLI version, files, exit status, and any diagnostic codes and locations. Export the requested view with `sysml-diagram` and tell me which model element anchors it. Inspect the result and explain what it shows about the engineering question.

Give the agent the model file, its dependencies, the target language edition and the question the diagram should answer. For a multi-file model, supply the project root for name resolution. The checklist includes the exact commands and explains how to interpret their outputs. [Aliot SysML v2](https://aliot.dev/sysml) · [Agent validation and diagram commands](04-validation-checklist.md#run-the-aliot-checks)

## Conventions for examples here

Use meaningful names, usually PascalCase for definitions and lower camel case for usages. A small package makes a snippet easy to load on its own. Multiple top-level packages are legal. Follow the user's layout when extending an existing model. Distinguish complete examples from excerpts with omitted context, and report the checks actually performed. [Common patterns](03-common-patterns.md) · [Validation checklist](04-validation-checklist.md)
