# Contributing to the SysML v2 learning repository

- Start with the [learning guide](README.md). For modeling tasks, follow the [authoring rules](ai-agents/02-prompting-rules.md) and the [validation checklist](ai-agents/04-validation-checklist.md).
- Label version-specific claims. SysML 2.0 is the formal baseline. This repository also teaches the preliminary 2.1 Beta 2 revision in release `2026-09.1`. Check OMG's catalog and the tagged release notes before changing that status. [OMG SysML catalog](https://www.omg.org/spec/SysML/) · [Pinned release](https://github.com/Systems-Modeling/SysML-v2-Release/releases/tag/2026-09.1)
- Use the named specification, its matching standard libraries, and original teaching examples. Cite the clause or tagged source behind a language rule or migration claim. Identify deliberate project conventions as conventions.
- Treat complete SysML examples in Markdown as model files when checking a change. Pass affected Markdown and model files to the [Pilot validation command](learning/model-lab.md#reproduce-the-static-checks), check relative links, and report the scope of validation. Identify excerpts that depend on surrounding declarations.
