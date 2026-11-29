# 10 — Standard libraries

When you see `part def`, you are reading language syntax. When you see `MassValue` or `VerdictKind`, you are reading a reference to a model element in a library. Resolve it exactly as you would any other name. The formal specification catalog identifies the normative library archives. The tagged distribution provides browsable textual sources. [OMG library artifacts](https://www.omg.org/spec/SysML/2.0/) · [Tagged textual library](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/sysml.library)

## Where to look

| Layer | Example packages | What to look up |
|---|---|---|
| Kernel Data Type Library | `ScalarValues`, `Collections` | `Integer`, `Natural`, `Real`, `Boolean`, `String`, collection types |
| Kernel Function Library | `SequenceFunctions`, `ControlFunctions`, `NumericalFunctions` | Sequence size, quantified checks, numerical functions |
| Kernel Semantic Library | `Base`, `Occurrences`, `Performances`, `Transfers` | General semantics of values, occurrences, performances and transfers |
| Systems Library | `Parts`, `Ports`, `Actions`, `Requirements`, `VerificationCases`, `StandardViewDefinitions` | Base definitions and features for SysML constructs, verdicts and view definitions |
| Domain libraries | `ISQ`, `SI`, `ShapeItems`, `TradeStudies`, `ModelingMetadata` and others | Reusable engineering vocabulary, measures, shapes, annotations and analyses |

For example, `Parts::Part` is the library base for part definitions. `SysML::PartDefinition` denotes the reflective metaclass, useful when filtering a view or writing a query about the model itself. A user-defined `part def Lamp` participates in the language's implicit specialization semantics. To write a library member's name in source, use a qualified name or bring it into scope with an explicit import.

## Quantities, values and units

```sysml
package TravelMeasurements {
    private import ISQ::LengthValue;
    private import ISQ::DurationValue;
    private import ISQ::SpeedValue;
    private import SI::m;
    private import SI::s;

    part def TrackRun {
        attribute distance : LengthValue;
        attribute duration : DurationValue;
        attribute speed : SpeedValue = distance / duration;
    }
    part trial : TrackRun {
        attribute redefines distance = 120 [m];
        attribute redefines duration = 15 [s];
    }
}
```

At the stated distance and duration, the expected speed is 8 m/s. `LengthValue` supplies a quantity type and `m` is the metre unit. In general expressions, ensure the denominator is nonzero. When quoting a unit's short name containing a special character, use the spelling in the library. A compound expression such as `m / s` uses two separately resolved unit names. [ISQ package and its public imports](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/sysml.library/Domain%20Libraries/Quantities%20and%20Units/ISQ.sysml) · [SI units](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/sysml.library/Domain%20Libraries/Quantities%20and%20Units/SI.sysml)

## Six domain libraries

| Library | Example to open | Reuse it when you need |
|---|---|---|
| Quantities and Units | `ISQBase::LengthValue`, `SI::m` | A quantity whose dimension or measurement reference matters |
| Geometry | `ShapeItems::Sphere`, `SpatialItems::SpatialItem` | Shapes and spatial relationships |
| Analysis | `TradeStudies::TradeStudy` | Alternatives, an objective and a choice based on evaluation |
| Cause and Effect | `CausationConnections::Causation` | A modeled causal relationship |
| Metadata | `ModelingMetadata::Rationale`, `ModelingMetadata::Issue` | Annotation of engineering decisions and open issues |
| Requirement Derivation | `DerivationConnections::Derivation` | Traceability from an original requirement to derived requirements |

To find a particular definition, look for the package declaration in the source file, then its declared name, short name, aliases and public imports. Directory names such as “Domain Libraries” organize the distribution. They are not qualified names to enter into a model. [Browse all domain packages](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/sysml.library/Domain%20Libraries)

## Checking a model against the right library

1. Aliot’s `sysml-validate` uses its bundled library by default. To check against a downloaded release, pass `--library` and the path to its `sysml.library` directory. Record the release tag and CLI version alongside the result. [Aliot SysML v2 user guide](https://aliot.dev/sysml/user-guide)
2. If `MassValue` is unresolved, try `ISQ::MassValue`. If the qualified reference resolves, check the import and visibility. If even `ISQ` is unknown, check the loaded libraries.
3. If a previously working query returns different results, inspect the corresponding library definitions as well as the specification revision. For example, Beta 2 corrects inherited-name collisions and the inheritance of `TradeStudy`. Look up SYSML21-318 and SYSML21-322 before adding a workaround to a model. [Beta 2 library resolutions](https://github.com/Systems-Modeling/SysML-v2-Release/releases/tag/2026-07)
4. For interchange, OMG also publishes KerML Project Archives (`.kpar`). For name resolution in these exercises, select the textual library tree from the tagged release. The distribution also lists XMI representations with and without implied relationships. [Tagged distribution notes](https://github.com/Systems-Modeling/SysML-v2-Release/releases/tag/2026-09.1)

**Try it.** Replace the direct import of `SI::m` with a qualified use of `SI::m` in the trial. The value and physical dimension should stay the same. Then check what changes when the quantity is recorded in seconds instead of metres.
