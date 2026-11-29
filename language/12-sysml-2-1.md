# 12 — Moving from SysML 2.0 to 2.1 Beta 2

**Release status, checked 29 November 2026.** OMG lists SysML 2.0 as the formal language specification. The Systems Modeling Community's `2026-09.1` release, published 30 October, distributes the SysML 2.1 **Beta 2** draft. It incorporates preliminary revision-task-force resolutions from ballots 1–3. The October update carried forward the specification documents distributed with the preceding tag. [OMG formal catalog](https://www.omg.org/spec/SysML/) · [Tagged release notes](https://github.com/Systems-Modeling/SysML-v2-Release/releases/tag/2026-09.1)

## Choose the source for your question

| Question | Formal baseline | Preview in the tagged release |
| --- | --- | --- |
| How do I express and interpret a system model? | [SysML 2.0 Part 1, Language](https://www.omg.org/spec/SysML/2.0/Language/PDF) | [SysML 2.1 Beta 2, Part 1](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/doc/2a-OMG_Systems_Modeling_Language.pdf) |
| How do I map a SysML v1 model to v2? | [SysML 2.0 Part 2, Transformation](https://www.omg.org/spec/SysML/2.0/Transformation/PDF) | [SysML 2.1 Beta 2, Part 2](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/doc/2b-SysML_v1_to_v2_Transformation.pdf) |
| What does SysML inherit about types, expressions and features? | [KerML 1.0](https://www.omg.org/spec/KerML/1.0/) | [KerML 1.1 Beta 2](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/doc/1-Kernel_Modeling_Language.pdf) |
| How can a client access model elements in a repository? | [Systems Modeling API and Services 1.0](https://www.omg.org/spec/SystemsModelingAPI/1.0/) | [API and Services 1.1 Beta 2](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/doc/3-Systems_Modeling_API_and_Services.pdf) |

In Part 1, start with clause 7 for examples and modeling concepts. Use clause 8.2 for notation, 8.3 for abstract syntax, 8.4 for semantics, and clause 9 for the libraries. To investigate a difference from 2.0, open the cumulative comparison and search for the issue identifier. A change to a library model can also appear directly in its `.sysml` or `.kerml` source. [Beta 2 comparison documents](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/doc/changes) · [Tagged library sources](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/sysml.library)

## Two migration checks you can try

Keep the model text and Aliot CLI version fixed while changing the library. Set `SYSML20_LIBRARY` to the extracted March release’s `sysml.library` directory and `SYSML21_LIBRARY` to its October counterpart. Save the package below as `KioskInteraction.sysml`. [March library tree](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-03/sysml.library) · [October library tree](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/sysml.library)

### 1. Follow a message between two events

A library kiosk reports when a visitor's receipt is ready. The sender and receiver each contribute an event to the interaction.

```sysml
package KioskInteraction {
    item def ReceiptNotice;

    part kiosk {
        event occurrence issued;
    }
    part displayUnit {
        event occurrence received;
    }
    message receiptReady of ReceiptNotice
        from kiosk.issued to displayUnit.received;
}
```

Run the same validation against each library, then compare the declarations that give the message its meaning. A clean result with both libraries is possible even when an implied relationship changes.

```sh
npx sysml-validate@0.59.0 KioskInteraction.sysml --library "$SYSML20_LIBRARY" --strict
npx sysml-validate@0.59.0 KioskInteraction.sysml --library "$SYSML21_LIBRARY" --strict
```

Find `receiptReady` in Aliot SysML v2’s model tree. Its payload has type `ReceiptNotice`. Its endpoints identify the two events. Compare this with the linked flow example, where the endpoints identify an output and an input. In the Beta 2 Systems Library, `Flows::flows` subsets `Flows::messages` in one direction. An event-to-event message alone therefore gives a reader no basis to infer particular input and output features. If a report extracts the same feature-to-feature path for both examples, check whether it depends on the reciprocal subsetting addressed by SYSML21-324. [Beta 2 resolutions](https://github.com/Systems-Modeling/SysML-v2-Release/releases/tag/2026-07) · [Flows library](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/sysml.library/Systems%20Library/Flows.sysml) · [Feature-to-feature flow example](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/sysml/src/training/13.%20Flows/Flow%20Usage%20Example.sysml)

To see the library change directly, find the declaration named `messages` in the March and October library files. March declares it with `abstract message`. October declares it with `abstract action` and keeps its type `Message`. Using the action keyword here avoids the implied specialization that closed the unwanted cycle. The kiosk model still uses `message` for the actual transfer. [March library](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-03/sysml.library/Systems%20Library/Flows.sysml) · [October library](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/sysml.library/Systems%20Library/Flows.sysml)

### 2. Trace an assignment to its target

Suppose a checkout action updates the number shown on a counter. In the assignment `assign counter.count := 1;`, identify the occurrence being updated (`counter`), its feature (`count`), and the replacement value (`1`). Open the `Actions.sysml` source for each library in Aliot SysML v2 and inspect `Actions::Action::assignments`.

The Beta 2 library explains why `assignments` redeclares the inherited `target` parameter. Doing so preserves its first position. The earlier library can already exhibit this ordering. The second parameter supplies the replacement values. SYSML21-327 matters to a checker or exporter that walks inherited parameters in order. Follow the declaration of each input and check whether its position agrees with the assignment’s target and replacement value. [Assignment issue](https://issues.omg.org/issues/SYSML21-327) · [Beta 2 Actions library](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/sysml.library/Systems%20Library/Actions.sysml) · [Complete assignment model](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/sysml/src/training/20.%20Assignment%20Actions/Assignment%20Example.sysml)

## Where else to look when upgrading

| If you maintain… | What to compare between 2.0 and Beta 2 |
| --- | --- |
| A requirements model or checker | Inspect assumed requirements separately from required subrequirements. SYSML21-300 corrects which subrequirements receive an implied specialization. [Worked requirements chapter](07-requirements-and-constraints.md) |
| A syntax highlighter or text editor | Refresh the reserved words from the tagged grammar. SYSML21-11 reconciles the lexical list with the grammar. [Keyword reference](03-keywords-and-operators.md) |
| A diagram exporter | Compare the depiction of an import wildcard with the corrected representative notation for SYSML21-140. A change to a symbol may leave the underlying model intact. [Graphical notation](11-graphical-notation.md) |
| A trade study using the domain libraries | Inspect the inherited members of `TradeStudies::TradeStudy` before maintaining a local workaround for duplicate inheritance. [Library migration checks](10-standard-libraries.md) |
| A v1 transformation or API client | Use the comparison PDF for that specification. SYSML21-542 revises the Part 2 transformation overview tables. SYSMOAS11-64 clarifies API root elements. [Ballots 1–2 change list](https://github.com/Systems-Modeling/SysML-v2-Release/releases/tag/2026-05) · [Migration and API exercise](../learning/migration-and-api.md) |

## Interpreting an upgrade result

If parsing fails, compare the text with the production for that element. If parsing succeeds but a name or relationship fails to resolve, check the imports and library version. If only the exported model or a diagram changes, compare endpoints, parameter order and element identities before changing the source text. The tagged textual and graphical grammars identify the corresponding specification clauses. [Tagged grammars](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/bnf)

When reporting a result, give the specification edition, release tag, tool build, and what you observed, such as parsing, name resolution or a completed execution. For future revisions, check the OMG catalog for formal publication and the tagged release notes for which ballots made it into a particular build. Open task-force issues document ongoing discussion. [OMG specification history](https://www.omg.org/spec/SysML/) · [SysML 2.1 task force](https://issues.omg.org/issues/task-force/SYSML21)
