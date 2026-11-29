# 03 — Modeling patterns

Each block is a complete package using shared SysML v2 notation. Choose the pattern that answers the user's question. For requirements, satisfaction and verification together, use the [worked library cart model](01-modeling-guide.md#worked-request--a-library-cart).

## Specialization and product choices

A tall tray is a kind of tray. A cart's tray is a role. The variation definition identifies the available design choices for that role.

```sysml
package CartOptions {
    part def Tray;
    part def TallTray :> Tray;

    part shallowTray : Tray;
    part tallTray : TallTray;

    variation part def TrayChoice :> Tray {
        variant shallowTray;
        variant tallTray;
    }

    part def BookCart {
        part bookTray : TrayChoice [1];
    }
}
```

Ask whether the model describes the product family or a configuration with a selected tray. A family model can leave that decision open. [Upstream variability examples](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/sysml/src/training/36.%20Variability)

## Ports, connections and allocation

A scanner publishes a receipt and a display accepts it. Both ports use the same contract. Conjugation reverses the direction of its receipt feature. The allocation records which component is assigned the registration function.

```sysml
package ReturnsDesk {
    item def Receipt;
    port def ReceiptPort {
        out item receipt : Receipt;
    }

    part def Scanner { port printed : ReceiptPort; }
    part def Display { port received : ~ReceiptPort; }

    part def Desk {
        part scanner : Scanner;
        part display : Display;
        connect scanner.printed to display.received;
        action registerReturn;
    }
    part returnsDesk : Desk;
    allocate returnsDesk.registerReturn to returnsDesk.scanner;
}
```

A connection identifies endpoints. To ask what actually moves between them, model a flow. To specify that a part performs a behavior, use a perform action usage. [Ports and connections](../language/05-structural-modeling.md) · [Upstream allocation examples](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/sysml/src/training/38.%20Allocation)

To review the wiring, save the preceding package as `ReturnsDesk.sysml`. Check it, then export an interconnection view of `Desk` and trace the connection from the scanner's `printed` port to the display's `received` port. [Aliot SysML v2](https://aliot.dev/sysml)

```sh
npx --yes sysml-validate@0.59.0 ReturnsDesk.sysml
npx --yes sysml-diagram@0.59.0 export --file ReturnsDesk.sysml \
    --view iv --anchor ReturnsDesk::Desk --out returns-desk.svg
```

## Modes, triggers and a procedure

A return slot can be locked or unlocked. A request is an event that can change the mode. Separately, unloading a slot involves a sequence of actions.

```sysml
package ReturnSlotOperations {
    attribute def UnlockRequest;
    attribute def LockRequest;

    state def SlotModes {
        first start then locked;
        state locked;
        state unlocked;
        transition unlockSlot first locked accept UnlockRequest then unlocked;
        transition lockSlot first unlocked accept LockRequest then locked;
    }

    action def UnloadSlot {
        action openDoor;
        action removeBooks;
        action closeDoor;
        first start then openDoor;
        first openDoor then removeBooks;
        first removeBooks then closeDoor;
    }

    part def ReturnSlot {
        exhibit state mode : SlotModes;
        perform action unload : UnloadSlot;
    }
}
```

The sequence expresses ordering. If an action needs data produced by its predecessor, add corresponding parameters and a flow or binding. [Behavioral modeling](../language/06-behavioral-modeling.md)

## A calculation within an analysis

A calculation can be applied to input values from multiple designs. The analysis applies it to a subject to answer an engineering question.

```sysml
package RackSizing {
    private import ScalarValues::Integer;

    part def Rack {
        attribute rows : Integer;
        attribute spacesPerRow : Integer;
    }

    calc def CountSpaces {
        in rowCount : Integer;
        in perRow : Integer;
        return spaces : Integer = rowCount * perRow;
    }

    analysis def RackCapacity {
        subject rack : Rack;
        objective {
            doc /* Determine the number of storage spaces available. */
        }
        return capacity : Integer = CountSpaces(rack.rows, rack.spacesPerRow);
    }

    part aisleRack : Rack {
        attribute :>> rows = 3;
        attribute :>> spacesPerRow = 8;
    }
    analysis aisleCapacity : RackCapacity {
        subject rack :> aisleRack;
    }
}
```

A learner can calculate the expected answer, 24 spaces, and compare it with a tool evaluation where supported. The integer inputs represent counts. A model concerned with the area of shelving would instead need lengths and an area-valued result. [Analysis and verification](../language/08-analysis-and-verification.md)

## An actor's goal and a stakeholder view

The use case captures a patron's objective at the desk. A librarian has a different question, namely which equipment needs inspection. The view exposes the equipment in a named scope. The metadata records a maintenance responsibility on an individual model element.

```sysml
package DeskReview {
    part def Patron;
    part def Librarian;
    part def CheckoutDesk;

    use case def BorrowBook {
        subject desk : CheckoutDesk;
        actor borrower : Patron;
        objective {
            doc /* A patron leaves the desk with a recorded loan. */
        }
    }

    metadata def NeedsInspection;
    package Equipment {
        part desk : CheckoutDesk {
            @NeedsInspection;
        }
    }
    concern inspectionScope {
        doc /* Which equipment is assigned to this desk? */
        subject;
        stakeholder staff : Librarian;
    }
    viewpoint maintenancePerspective {
        frame inspectionScope;
    }
    view def EquipmentInventory {
        satisfy maintenancePerspective;
    }
    view deskInventory : EquipmentInventory {
        expose Equipment::*;
        render Views::asElementTable;
    }
}
```

An inventory view can expose several pieces of equipment even if only some carry a maintenance annotation. To show only tagged elements, extend the view with a metadata filter. [Views and viewpoints](../language/09-packages-imports-and-views.md) · [Upstream view examples](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/sysml/src/training/42.%20Views)
