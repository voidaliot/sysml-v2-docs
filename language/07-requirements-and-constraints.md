# 07 — Requirements and constraints

A requirement can capture a stakeholder's words before the team has chosen a measurement method. As the design matures, add a subject, assumptions, and checkable conditions while retaining the original engineering intent.

## Give a limit a subject

```sysml
package CarryingRequirements {
    private import ISQ::MassValue;
    private import SI::kg;
    private import ScalarValues::Boolean;

    part def EquipmentCase {
        attribute loadedMass : MassValue;
        attribute inCarryConfiguration : Boolean;
    }

    constraint def WithinLimit {
        in actual : MassValue;
        in maximum : MassValue;
        actual <= maximum
    }

    requirement def CarryLimit {
        doc /* In its carry configuration the loaded case shall weigh at most the specified limit. */
        subject equipment : EquipmentCase;
        attribute limit : MassValue default = 10 [kg];
        assume constraint { equipment.inCarryConfiguration }
        require constraint { WithinLimit(equipment.loadedMass, limit) }
    }

    requirement <'M-1'> crewCarryLimit : CarryLimit {
        attribute redefines limit = 8 [kg];
    }

    part packingTrial {
        part caseUnderTest : EquipmentCase {
            attribute redefines loadedMass = 8 [kg];
            attribute redefines inCarryConfiguration = true;
        }
        satisfy crewCarryLimit by caseUnderTest;
    }
}
```

`WithinLimit` is a reusable Boolean calculation. The requirement identifies whose mass matters and when the threshold applies. The requirement usage gives the crew its own limit. The satisfy usage identifies the case playing the subject role in the packing trial. It expresses a claim in the model. Recording a scale reading or reviewing evidence takes a separate verification activity.

## Work the boundary by hand

| Loaded mass | Carry configuration | Expected interpretation for M-1 |
|---|---|---|
| 7.9 kg | Yes | The required comparison holds. |
| 8 kg | Yes | The boundary is included by `<=`. |
| 8.1 kg | Yes | The required comparison fails. |
| 8.1 kg | No | The assumption is false, so the carry limit imposes no obligation in this configuration. |

The base requirement check treats the conjunction of its assumptions as implying the conjunction of its required constraints. Missing data is different from a known false assumption. A textual requirement or an unresolved input may require human judgment or additional measurements. [Requirements library](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/sysml.library/Systems%20Library/Requirements.sysml)

## Decomposing and tracing requirements

- **Group by obligation.** A requirement can own subrequirements or reference existing obligations with `require`. Give each subordinate subject the right type and bind it to the relevant component when the subject changes level.
- **Capture an assumption separately.** A temperature envelope or a specified operating configuration may delimit when a performance requirement applies. Express this as `assume`. Requiring the environment itself to obey that constraint is a different engineering decision.
- **Capture stakeholder concerns.** A `concern` can name interested stakeholders. A requirement or viewpoint can `frame` that concern. For traceability between levels of requirements, see the standard Requirement Derivation domain library.
- **Distinguish assertions and tests.** A standalone `assert constraint` constrains a model directly. A `satisfy` usage names a requirement claim. A `verify` relationship belongs in the objective of a verification case that provides a method and verdict. [Verification cases](08-analysis-and-verification.md)

**2.1 Beta 2.** An assumed requirement inside a requirement body belongs among the assumptions. SYSML21-300 corrects a semantic constraint that could also treat it as a required subrequirement. When migrating a checker, include a case where an assumed requirement is false and a required condition is false. The implication then places no obligation on the subject. [Ballot 3 resolution list](https://github.com/Systems-Modeling/SysML-v2-Release/releases/tag/2026-07) · [Comparison text, search for SYSML21-300](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/doc/changes/2a-OMG_Systems_Modeling_Language_changes.pdf)

**Try it.** Make a second requirement usage for a 12 kg limit. Keep the reusable constraint and the requirement definition unchanged. Predict the outcome for an 11 kg case in each configuration. [Tagged requirement definition, grouping and satisfaction examples](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/sysml/src/training/32.%20Requirements)
