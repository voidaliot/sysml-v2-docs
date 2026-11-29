# 01 — SysML v2 language overview

Systems engineers use SysML to keep different descriptions of a system consistent. A change to the number of batteries in a flashlight can affect its structure, mass estimate and verification plan. Those descriptions can all refer to the same model element.

## What to read for each version

OMG lists SysML 2.0 as a formal specification, adopted in September 2025. Part 1 defines the language. Part 2 specifies a transformation from SysML v1 models. KerML 1.0 supplies the modeling kernel. Systems Modeling API and Services 1.0 defines services for accessing models. The API has its own version and its specification includes both platform-independent services and platform-specific bindings. [SysML 2.0](https://www.omg.org/spec/SysML/2.0/) · [KerML 1.0](https://www.omg.org/spec/KerML/1.0/) · [Systems Modeling API and Services 1.0](https://www.omg.org/spec/SystemsModelingAPI/1.0/)

The tagged distribution used here, `2026-09.1`, contains preliminary SysML 2.1 Beta 2, KerML 1.1 Beta 2 and API 1.1 Beta 2 documents. Use the tagged comparison PDFs to trace changes from the formal texts. [Release notes](https://github.com/Systems-Modeling/SysML-v2-Release/releases/tag/2026-09.1) · [Comparison documents](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/doc/changes)

## Read a model from the outside in

Open the full example in Aliot SysML v2 to navigate between a usage and its definition. For command-line review, Aliot’s `sysml-validate` reports model diagnostics and `sysml-diagram` exports a view of a selected model element. The model lab uses both with the flashlight and vehicle examples. [Aliot SysML v2](https://aliot.dev/sysml) · [Model lab](../learning/model-lab.md)

```sysml
package FlashlightDesign {
    private import ScalarValues::Boolean;

    part def Cell;

    part def Flashlight {
        part cells : Cell[2];
        attribute illuminated : Boolean;
    }

    part deskLight : Flashlight;
}
```

1. `FlashlightDesign` gives its members a namespace. The import makes the library type `Boolean` available under its short local spelling.
2. `Cell` and `Flashlight` define kinds of things. `cells` describes a role in each flashlight. Its multiplicity requires two cells per flashlight.
3. `deskLight` uses the flashlight definition in this package. A part usage can describe a design role long before anyone manufactures or identifies an individual product.
4. `illuminated` describes a value. To express how it changes, add behavior. To express what performance is acceptable, add a requirement.

**Try it.** Add a `BatteryHolder` definition with one feature `part cells : Cell[2];`. Move the composition into the holder and give the flashlight a `holder` part. The path from the flashlight to its cells now runs through `holder.cells`.

## How the layers fit together

| Layer | Example | Engineering question |
|---|---|---|
| KerML language and libraries | Feature typing, occurrences, scalar values | How can a role be typed or a value constrained? |
| SysML language and Systems Library | Part, port, action, requirement | What belongs to the system, how does it behave, and what must it achieve? |
| Domain libraries | Quantities and Units, Geometry, Analysis | How do we represent mass, shape or a trade study consistently? |
| API and Services | Projects, commits and elements | How can another tool retrieve a particular model revision? |

A tool can present the same model as text, diagrams, grids or a browser tree. The abstract syntax defines the elements and relationships these representations share. Text files commonly use `.sysml` or `.kerml`. A repository or modeling tool may store the same information in other representations.

## From SysML v1

A v1 block and a v1 property typed by that block play different roles. When manually translating a straightforward product structure, the block often corresponds to a v2 part definition and a part property to a part usage. In v2, behavior, requirements and views also have definition and usage forms. A v1 diagram can mix information that belongs in several v2 views. Use the transformation specification for detailed mappings and exceptions. [Part 2, SysML v1 to v2 Transformation](https://www.omg.org/spec/SysML/2.0/Transformation/PDF)

Continue with [definitions and usages](04-definition-vs-usage.md), then [structure](05-structural-modeling.md) and [behavior](06-behavioral-modeling.md). For a syntax lookup, use the [textual notation](02-textual-notation-syntax.md) and [keywords](03-keywords-and-operators.md) chapters.
