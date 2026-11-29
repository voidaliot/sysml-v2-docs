# Learn SysML v2

[Read the HTML learning guide](https://voidaliot.github.io/sysml-v2-docs/)

Start with a small system, change it, and use the model to answer an engineering question. This repository includes hands-on lessons for systems engineers, a language reference for tool developers, and authoring guidance for AI assistants.

**Which edition?** As of 29 November 2026, OMG lists **SysML 2.0** as the formal standard. The Systems Modeling Community release `2026-09.1` contains the **SysML 2.1 Beta 2** draft, together with KerML 1.1 Beta 2 and Systems Modeling API and Services 1.1 Beta 2. The core lessons use shared v2 notation. The migration chapter identifies specific beta changes and shows how to inspect their effect on a model. [OMG specification history](https://www.omg.org/spec/SysML/) · [Tagged release](https://github.com/Systems-Modeling/SysML-v2-Release/releases/tag/2026-09.1) · [What changed in 2.1 Beta 2](language/12-sysml-2-1.md)

## Work with Aliot SysML v2

Open a `.sysml` file in **Aliot SysML v2** to navigate definitions, inspect diagnostics, and explore the model as a diagram. The same models can be checked and illustrated from the command line with Aliot’s **`sysml-validate`** and **`sysml-diagram`**. Version 0.59.0 of both CLIs includes the OMG `2026-09.1` library. [Aliot SysML v2](https://aliot.dev/sysml) · [Aliot user guide](https://aliot.dev/sysml/user-guide) · [Aliot 0.59.0 release](https://github.com/voidaliot/sysml-v2-vscext-release/releases/tag/v0.59.0)

With Node.js 20 or later, run these commands from the repository root.

```sh
npm ci
npm run check
npm run diagrams
```

`check` validates both example files and the SysML blocks in the lessons and agent guides. `diagrams` regenerates the two illustrated views from the model files. The lab also gives commands for running each CLI on a single model. [Flashlight wiring](examples/diagrams/flashlight-iv.svg) · [Vehicle assemblies](examples/diagrams/vehicle-mass-iv.svg) · [CLI commands](learning/model-lab.md#reproduce-the-static-checks)

## Learn by doing

| Start here | What you will be able to do |
| --- | --- |
| [1. Model a reading room](learning/first-model.md) | Create a part definition and usage, validate the model, export its diagram and diagnose a misspelled reference. |
| [2. Follow a flashlight requirement](learning/model-lab.md#flashlight--follow-a-requirement-through-the-design) | Trace two connections through a switch, follow a state transition, then decide whether a bulb's rated output meets its requirement. [Model file](examples/flashlight.sysml) |
| [3. Review a vehicle mass budget](learning/model-lab.md#electric-car--predict-measure-and-explain-a-discrepancy) | Compare a calculated budget with an independent scale reading. Change one input and explain why the conclusions can differ. [Model file](examples/vehicle-skeleton.sysml) |
| [4. Explore configurations and individuals](learning/advanced-modeling.md) | Select a variant and track what changes during the life of one identified system. |
| [5. Bring an existing model or client](learning/migration-and-api.md) | Translate a small v1 structure and retrieve elements at a specific repository commit through the Systems Modeling API. |
| [6. Review a model for SysML 2.1](language/12-sysml-2-1.md) | Compare formal and draft sources, inspect changes to messages and assignments, and record which tool and library produced the result. |

## Language reference

| Topic | Chapters |
| --- | --- |
| Reading and writing text | [Language overview and KerML](language/01-overview.md) · [Textual notation](language/02-textual-notation-syntax.md) · [Keywords and operators](language/03-keywords-and-operators.md) |
| Modeling a system | [Definitions, usages and individuals](language/04-definition-vs-usage.md) · [Structure and connections](language/05-structural-modeling.md) · [Actions, states and calculations](language/06-behavioral-modeling.md) |
| Specifying intent and evidence | [Requirements and constraints](language/07-requirements-and-constraints.md) · [Analysis, verification and use cases](language/08-analysis-and-verification.md) |
| Organizing and viewing a model | [Packages, imports, metadata and views](language/09-packages-imports-and-views.md) · [Standard libraries and units](language/10-standard-libraries.md) · [Reading graphical notation](language/11-graphical-notation.md) |
| Looking something up | [Glossary](language/GLOSSARY.md) · [Version and source guide](language/12-sysml-2-1.md) |

## Using an AI assistant

Give the assistant your modeling question, target edition, Aliot CLI and library versions, and any packages it can reuse. The worked library-cart request shows how a brief becomes a model and a verification plan. The rules and checklist cover imports, feature ownership, traceability, units, and how to report what was actually validated.

[Worked modeling guide](ai-agents/01-modeling-guide.md) · [Authoring rules and prompt](ai-agents/02-prompting-rules.md) · [Reusable patterns](ai-agents/03-common-patterns.md) · [Validation checklist](ai-agents/04-validation-checklist.md) · [Repository instructions](AGENTS.md)

## Publishing the HTML guide

Edit the Markdown or model sources in this repository. To preview the site locally, run `npm ci`, `npm run site:build`, and `npm run site:check`, then serve the generated `_site/` directory with a local HTTP server. Pushing to `main` runs the model and site checks and publishes the HTML to [GitHub Pages](https://voidaliot.github.io/sysml-v2-docs/).
