# 11 — Reading SysML v2 graphical notation

A SysML view presents selected model elements for an audience. A technician might need to see which ports connect, while a test engineer needs the requirements and the cases that verify them. Both can use the same model. The **viewpoint** specifies concerns and expectations for the view. A **rendering** specifies how to present the selected information. For the notation of an individual element, look up its row in the representative notation tables in clause 7 of Part 1. For the graphical grammar, use clause 8.2.3. [OMG language specification](https://www.omg.org/spec/SysML/2.0/Language/PDF) · [2.1 Beta 2 graphical grammar](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/bnf/SysML-graphical-bnf.kgbnf)

## Choose a view

The Systems Library provides eight standard **view definitions**. The names below are the actual long and short names in `StandardViewDefinitions`. A modeler can also define a specialized view. [Standard view definitions](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/sysml.library/Systems%20Library/StandardViewDefinitions.sysml)

| Short name | Definition | What to look for |
| --- | --- | --- |
| `gv` | `GeneralView` | Which definitions specialize others? Which usage has a particular type? Useful for package maps, requirements and use cases. |
| `iv` | `InterconnectionView` | Which parts lie inside the exposed assembly? Which boundary features are connected? |
| `afv` | `ActionFlowView` | Which actions are ordered, and which outputs supply which inputs? Forks, joins, decisions and merges also belong here. |
| `stv` | `StateTransitionView` | Which states can be active? What triggers, enables, or accompanies a transition? |
| `sv` | `SequenceView` | Which event happens on which lifeline? Which messages relate those events in this scenario? |
| `gev` | `GeometryView` | Which shapes and coordinate frames describe a part's spatial arrangement? |
| `grv` | `GridView` | Which requirements are covered by which verification cases? Show values in a table or relationships in a matrix. |
| `bv` | `BrowserView` | Where does an element occur in the membership hierarchy? Expand a package, definition or usage to see its members. |

## Read the names before the lines

```text
┌───────────────────────┐       ╭───────────────────────╮
│ «part def»            │       │ «part»                │
│ Rack                  │       │ archiveRack : Rack    │
├───────────────────────┤       ├───────────────────────┤
│ parts                 │       │ parts                 │
│ trays : Tray [4]      │       │ ^trays : Tray [4]     │
└───────────────────────┘       ╰───────────────────────╯
```

The left node defines `Rack`. Its `parts` compartment declares a role named `trays` with multiplicity four. The right node is a usage typed by `Rack`. The caret on `^trays` marks an inherited feature. Together the two drawings describe a single declaration of `trays`. The corresponding text is:

```sysml
package Archive {
    part def Tray;
    part def Rack {
        part trays : Tray[4];
    }
    part archiveRack : Rack;
    view rackMembers : StandardViewDefinitions::BrowserView {
        expose archiveRack;
    }
}
```

The box sketches illustrate the compartment notation. The `rackMembers` declaration separately asks for a browser view rooted at the usage. Its presentation might be an expandable tree. Definitions and usages have recognizable node shapes, but the same usage can also appear as a compartment entry, a boundary symbol or an edge. A framed view can identify its name and type. The grammar also provides frameless views. A view may omit elements and compartments. Inspect the underlying declaration when the view omits a multiplicity, subject, relationship or type. [Parts, clause 7.11, and views, clause 7.26](https://www.omg.org/spec/SysML/2.0/Language/PDF) · [Textual view example](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/sysml/src/training/42.%20Views/Views%20Example.sysml)

## Interpret relationships by their ends

| Relationship | Read it as | Exact graphical production |
| --- | --- | --- |
| Definition / typing | `archiveRack : Rack` gives a usage its type. | [Definition](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/bnf/images/definition.svg) |
| Subclassification | One definition specializes another, as in `part def ChilledRack :> Rack;`. | [Subclassification](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/bnf/images/subclassification.svg) |
| Subsetting | Every value of the more specific feature is also a value of the more general feature in context. | [Subsetting](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/bnf/images/subsetting.svg) |
| Redefinition | A feature refines an inherited one. Look for the inherited name after `:>>`. | [Redefinition](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/bnf/images/redefinition.svg) |
| Feature membership | A type has a feature. A composite feature identifies constituents, while a referential feature can point elsewhere. | [Composite](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/bnf/images/composite-feature-membership.svg) · [Noncomposite](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/bnf/images/noncomposite-feature-membership.svg) |
| Binding | The values at both ends are equal. | [Binding](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/bnf/images/binding-connection.svg) |
| Allocation | An allocation connects two mapped roles, for example a function and a component. | [Allocation](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/bnf/images/allocate-relationship.svg) |

### Structure and interconnection

The flashlight definition owns a battery, switch and bulb. This interconnection view was exported from the example with Aliot’s `sysml-diagram`, anchored at `FlashlightModel::Flashlight`.

![Flashlight interconnection view showing the battery, switch, bulb and their ports](../examples/diagrams/flashlight-iv.svg)

Read the two `connect` declarations alongside the diagram. The first connects `battery.outputPort` to `powerSwitch.inputPort`. The second connects `powerSwitch.outputPort` to `bulb.inputPort`. Both output ports have type `PowerPort`, with an outgoing `supply` item. The input ports use `~PowerPort`, so their corresponding `supply` points inward. These connectors describe the paths available for interaction. To specify a transfer between directed features, add a flow with source and target ends. [Flashlight model](../examples/flashlight.sysml) · [Flow on a connection](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/bnf/images/flow-on-connection.svg)

The specification’s vehicle example shows the same reading technique at assembly scale. Follow each connector to the port on each nested part. [Annex A, vehicle interconnection drawing](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/doc/images/sysml/fig-64-Parts-Interconnection-for-vehicle_b.svg)

### Actions, states and sequences

| View | Example reading | What to inspect next |
| --- | --- | --- |
| Action flow | “Read the label, then shelve the book.” | The succession constrains the order. Follow a separate flow if the second action needs data the first produces. A decision branches on a guard, a merge brings alternatives together, and a join can synchronize parallel branches. |
| State transition | “The kiosk goes from idle to printing when it receives a print request.” | Start at the source state. Read the trigger, guard and effect if present, then identify the target state. Entry, do and exit actions belong to the state itself. |
| Sequence | “The kiosk issues a receipt notice and the display receives it.” | Find the source and target events on their lifelines. Read time downward. Check the model for the successions and messages that establish the ordering between participants. |

For the sequence example, compare this reading sketch to the named events in the release guide. The arrow links events on separate lifelines.

```text
        kiosk                       displayUnit
          │                              │
   issued ● ────── receiptReady ────────▶ ● received
          │                              │
```

[Message model and Beta 2 library change](12-sysml-2-1.md) · [Graphical notation for actions, states and occurrences](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/bnf/SysML-graphical-bnf.kgbnf)

### Requirements, use cases and viewpoints

In a requirement compartment, the subject identifies what is being assessed. Assumed constraints state when required conditions apply. A satisfaction relationship identifies the feature asserted to meet the requirement. A verification case can reference the requirement in its objective. A grid can lay out both relationships for a reviewer.

| Requirement | Satisfying design | Verification case for this design |
| --- | --- | --- |
| `FL-01`, the usage `brightness` | `myFlashlight`, named in `satisfy brightness by myFlashlight;` | `testMyFlashlight`, typed by `BrightnessTest`, whose objective says `verify brightness;` |

Read the row from left to right to find the claim and how it will be checked. The example assigns a rated flux of 80 lm to the bulb and a minimum of 50 lm to the requirement. That comparison predicts a pass. As a reading exercise, change the rating to 40 lm. Both relationship cells still have entries, while the predicted verdict changes to fail. [Flashlight model](../examples/flashlight.sysml) · [Requirements and constraints](07-requirements-and-constraints.md) · [Verification cases](08-analysis-and-verification.md)

For a use case, read the subject, external actors, and the objective each view chooses to display. An included use case contributes behavior to the including case. For a viewpoint, identify the framed stakeholder concerns and inspect which view claims to satisfy that viewpoint. [Use cases and viewpoints, clauses 7.25–7.26](https://www.omg.org/spec/SysML/2.0/Language/PDF)

### Packages, variation and occurrences

- Inspect a package import's visibility and scope before inferring which names the importer can use. A recursive import reaches into nested namespaces. Beta revisions correct the depiction of the package-import wildcard in representative notation, so consult the tagged symbols when comparing diagrams. [Import symbols](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/bnf/images/import.svg) · [SYSML21-140 release entry](https://github.com/Systems-Modeling/SysML-v2-Release/releases/tag/2026-05)
- Look for the variation and its variant memberships when a general view presents alternative designs. Showing two variants together in a catalog view does not select either for a particular configuration. [Definition and usage](04-definition-vs-usage.md)
- In an occurrence view, distinguish an individual from its temporal portions. A timeslice covers an interval of its life. A snapshot describes it at an instant. [Occurrences, clause 7.9](https://www.omg.org/spec/SysML/2.0/Language/PDF)

## Coming from SysML v1

Use the question behind the old diagram to select the v2 view. A block-definition diagram often leads to a general view of definitions and usages. An internal-block diagram often leads to an interconnection view. Activity, state-machine and sequence diagrams lead naturally to action flow, state transition and sequence views. For a parametric diagram, identify the constraints and bindings to present. A requirement table may be easier to read as a grid. For rules about transforming actual model elements, consult the mapping specification. [SysML v1 to v2 transformation](https://www.omg.org/spec/SysML/2.0/Transformation/PDF)

**Practice.** In the archive model, compare a browser view rooted at `Archive` with one rooted at `archiveRack`. The first can place the `Tray` and `Rack` definitions alongside `archiveRack` as package members. The second begins at the rack usage. If a tool displays `trays` beneath it, use the inherited marker or navigate to its definition to identify where it was declared.
