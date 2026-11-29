# 08 — Analysis, verification and use cases

A case has a subject and can have actors, an objective, and behavior. Its objective is a requirement that expresses the aim of performing the case. Give the result its own declaration when the case computes one.

| Engineering question | Definition and usage keywords | Typical result |
|---|---|---|
| How much reserve capacity does this cabinet have? | `analysis def`, `analysis` | Computed value |
| Does the cabinet meet the capacity requirement? | `verification def`, `verification` | Verification verdict |
| How does a worker store supplies? | `use case def`, `use case` | A goal achieved through interactions |

## Work the same design three ways

```sysml
package StorageCases {
    private import ScalarValues::Integer;
    private import VerificationCases::VerdictKind;
    private import VerificationCases::PassIf;

    part def Cabinet { attribute slots : Integer; }
    part def Worker;
    part stockroomCabinet : Cabinet { attribute redefines slots = 12; }

    requirement capacityLimit {
        subject cabinet : Cabinet;
        require constraint { cabinet.slots >= 10 }
    }

    analysis def CapacityMargin {
        subject cabinet : Cabinet;
        objective { doc /* Determine how many slots remain above the ten-slot threshold. */ }
        return margin : Integer = cabinet.slots - 10;
    }

    verification def CheckSlots {
        subject candidate : Cabinet;
        objective { verify capacityLimit; }
        return verdict : VerdictKind = PassIf(capacityLimit(cabinet = candidate));
    }

    use case def StoreSupplies {
        subject cabinet : Cabinet;
        actor clerk : Worker;
        objective { doc /* The clerk places supplies in the assigned cabinet. */ }
        first start;
        then action openCabinet;
        then action placeSupplies;
        then done;
    }

    analysis stockroomMargin : CapacityMargin { subject cabinet = stockroomCabinet; }
    verification stockroomCheck : CheckSlots { subject candidate = stockroomCabinet; }
}
```

For the values in this design, the margin expression yields 2 and the verification expression yields `VerdictKind::pass`. Changing `slots` to 9 yields −1 and `fail`. These are predicted results from the model equations. Evidence from a physical cabinet would require an inspection or test that measures the available slots and records the outcome.

**Analysis.** Parameters, calculations and action outputs can contribute to the answer. When comparing alternatives, record common assumptions and evaluate every alternative under the same scenario. The domain library includes a `TradeStudy` analysis definition. [Analysis and trade study examples](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/sysml/src/training/33.%20Analysis)

**Verification.** The objective identifies the requirement being checked. Here the case evaluates the requirement against its subject and uses the library calculation `PassIf` to turn a Boolean into a verdict. The standard verdicts are `pass`, `fail`, `inconclusive` and `error`. An evidence-based procedure should say how unavailable or unusable measurements affect its verdict. [Verification cases and verdict library](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/sysml.library/Systems%20Library/VerificationCases.sysml) · [Verification procedure examples](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/sysml/src/training/34.%20Verification)

**Use cases.** The clerk plays an actor role. The cabinet is the subject that supports the interaction. Capture the intended outcome in the objective and the observable steps in the behavior. Use `include use case` to reuse a defined subcase as a usage, or `include` to reference an existing use case usage. [Use case examples](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/sysml/src/training/35.%20Use%20Cases)

**Try it.** A cabinet has twelve slots, two of which are unavailable. Decide whether the stakeholder meant installed slots or available slots. Revise the subject features, condition and margin calculation so they agree, then predict the result when a third slot becomes unavailable.
