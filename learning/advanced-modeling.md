# Model a product family, an individual and its inspection records

After the [first model](first-model.md) and the [model lab](model-lab.md), consider three decisions a library makes about its book-return carts. Which cart configuration should it order? Which physical cart went through an inspection? How many inspections found a problem? Each package below stands on its own. Save each package in its own `.sysml` file and open it in Aliot SysML v2. To validate a saved example, run `npx --yes sysml-validate@0.59.0 CartOrders.sysml --strict`, substituting the file you saved. [Aliot SysML v2](https://aliot.dev/sysml)

## Specify the configuration on the order

The library offers two tray assemblies. The sharing of a common `Tray` definition lets other equipment refer to either. The variation defines the available choices. A specific order selects one by binding its inherited `tray` feature.

```sysml
package CartOrders {
    private import ScalarValues::Integer;

    enum def Handling {
        enum handLoaded;
        enum liftAssisted;
    }
    part def Tray {
        attribute slots : Integer;
        attribute handling : Handling;
    }
    part narrowTray : Tray {
        attribute :>> slots = 8;
        attribute :>> handling = Handling::handLoaded;
    }
    part wideTray : Tray {
        attribute :>> slots = 16;
        attribute :>> handling = Handling::liftAssisted;
    }

    variation part def TrayChoice :> Tray {
        variant narrowTray;
        variant wideTray;
    }
    abstract part cartFamily {
        part tray : TrayChoice [1];
    }
    part branchOrder :> cartFamily {
        part redefines tray = tray::narrowTray;
    }
}
```

`[1]` gives each cart one tray. The two `variant` lines introduce the alternatives within the choice. The binding in `branchOrder` selects the narrow tray. Its handling value, `Handling::handLoaded`, is a member of an enumeration. An enum is enough for this label. A tray merits a part variation because its selection brings several properties together. [Variability and configuration examples](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/sysml/src/training/36.%20Variability) · [Enumeration examples](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/sysml/src/training/06.%20Enumeration%20Definitions)

**Order review.** The branch asks for 16 slots. What would you change, and what other decision should the branch revisit? In Aliot, follow `branchOrder.tray` to the selected narrow tray and read its capacity of 8. Select `tray::wideTray` on the order, validate the file again and follow the new reference. Its 16 slots meet the capacity request, and its handling value calls for lift assistance. Editing the narrow tray's capacity would change the catalog entry used by other orders.

## Follow one cart through its life

An inventory number identifies one physical cart. A **snapshot** captures that individual's features at an instant. A **timeslice** covers an interval in its life. The following record describes what an inspection observed at the start and end of a shift.

```sysml
package CartHistory {
    private import ScalarValues::Integer;

    part def Cart {
        attribute damagedWheels : Integer;
    }
    individual part def Cart017 :> Cart;

    individual part asset017 : Cart017 {
        timeslice morningShift {
            snapshot :>> start {
                attribute :>> damagedWheels = 0;
            }
            snapshot :>> done {
                attribute :>> damagedWheels = 1;
            }
        }
    }
}
```

`Cart017` classifies a single individual. The role `asset017` refers to it. Both snapshots belong to the same shift of the same cart. A design definition such as `Cart` could separately specify operational states and transitions common to every cart. Those states would describe behavior. These snapshots document two facts about asset 017. [Individuals, snapshots and timeslices](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/sysml/src/training/28.%20Individuals)

**Maintenance review.** Can the technician tell when the wheel was damaged? The count was zero at the start of the shift and one at the end. The record supports a difference between those observations. To establish an event time or cause, the technician needs a time-stamped observation or incident record within the interval.

## Count observations that need follow-up

Four inspections produced wheel-damage counts in order. The review asks how many inspections recorded at least one damaged wheel. Two inspections can report the same count, so preserve repeated values.

```sysml
package InspectionReview {
    private import ScalarValues::Integer;
    private import ScalarValues::Natural;
    private import ControlFunctions::select;
    private import SequenceFunctions::size;

    attribute damageCounts : Integer[1..*] ordered nonunique = (0, 2, 2, 0);
    attribute withDamage : Integer[*] ordered nonunique =
        damageCounts->select { in n : Integer; n > 0 };
    attribute inspectionsToReview : Natural = size(withDamage);
}
```

Trace the inputs to `inspectionsToReview` from the last declaration back to the literal sequence. The four observations yield two selected entries, both with value 2. The expected count is **2**. `select` tests each entry, and `size` counts the resulting sequence. This is a count of inspections. Determining how many distinct wheels were damaged would require wheel identifiers in the records. [Control functions](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/sysml.library/Kernel%20Libraries/Kernel%20Function%20Library/ControlFunctions.kerml) · [Sequence functions](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/sysml.library/Kernel%20Libraries/Kernel%20Function%20Library/SequenceFunctions.kerml)

**Evidence review.** Change only the last observed count to 1 and validate the updated package. Predict the new result before counting the selected entries. The selected entries are now 2, 2 and 1, so three inspections need follow-up. Changing the predicate to `n > 1` would answer a different review question and select only the two inspections that reported 2.

To review the same model across releases, continue with the [SysML 2.1 Beta 2 migration checks](../language/12-sysml-2-1.md). To retrieve a model revision from a repository, follow the [migration and API lesson](migration-and-api.md).
