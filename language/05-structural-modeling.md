# 05 — Structural modeling

A temperature station sends readings from a sensor to a display. Its bill of materials, the signal crossing a boundary and the protocol at that boundary answer different questions. Model them with parts, items and ports respectively.

## From components to a connected assembly

```sysml
package StationStructure {
    private import ScalarValues::Real;
    item def Reading { attribute value : Real; }

    port def ReadingPort {
        out item reading : Reading;
    }

    part def Sensor { port output : ReadingPort; }
    part def Display { port input : ~ReadingPort; }

    interface def ReadingLink {
        end sourcePort : ReadingPort;
        end receiverPort : ~ReadingPort;
        flow sourcePort.reading to receiverPort.reading;
    }

    part def Station {
        part sensor : Sensor;
        part display : Display;
        interface channel : ReadingLink connect
            sourcePort ::> sensor.output to
            receiverPort ::> display.input;
    }
}
```

Read the model in three passes.

1. Each station contains a sensor and a display. The usage names `sensor` and `display` identify their roles in this design.
2. A port describes what a participant offers at its boundary. The sensor sends a reading through `output`. The display uses the conjugated port definition, so the same feature is incoming at `input`.
3. The interface specifies which two roles participate and which item can flow. Its usage maps those roles to the ports of this station. The flow is a transfer of readings. The interface can exist when no reading is being sent.

When the only claim is connectivity, `connect sensor.output to display.input;` inside `Station` is enough. Choose a typed interface when you need its port roles, flows or other contract details in more than one assembly. Interfaces are connections with port ends. A general connection can instead have ends such as mechanical parts. [Port and interface training models](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/sysml/src/training/11.%20Interfaces)

## Choosing a structural feature

| Question | Construct | Example |
|---|---|---|
| What components participate in the system? | `part` | Sensor and display |
| What object may move through the system? | `item` | A reading sent to the display |
| What value describes a component or item? | `attribute` | A numeric value or a mass with units |
| Where does the environment interact with a component? | `port` | A sensor's output |
| Which elements are linked? | `connection` | Mechanical attachment between parts |
| What is the contract at port boundaries? | `interface` | End roles and allowed flow of readings |
| Which logical element corresponds to a physical one? | `allocation` | Logical sensing function allocated to a module |

A part is a specialized kind of item. For example, a replacement sensor may be a part in an assembly model and the payload of a shipment in a logistics model. A value such as the sensor's mass is an attribute. Give physical quantities a dimensioned type and units when they will be compared or combined. [Standard libraries](10-standard-libraries.md)

## Composition, reference and allocation

```sysml
package StationMaintenance {
    part def Module;
    part def Instrument {
        part modules : Module[1..4];
    }
    part def ServiceDesk {
        ref part scheduledInstrument : Instrument[0..1];
    }
    part logicalSensor;
    part fittedModule : Module;
    allocate logicalSensor to fittedModule;
}
```

The `[1..4]` bound requires each instrument to contain between one and four modules. `scheduledInstrument` identifies a service relationship and may be empty. The allocation records a logical-to-physical mapping independent of containment. If a part actually performs an action, that is a separate fact modeled using `perform`.

## Enumerations and bindings

```sysml
package DisplaySettings {
    enum def Brightness { low; high; }
    part def Panel { attribute selected : Brightness; }
    part def Console {
        attribute setting : Brightness default = Brightness::low;
        part panel : Panel;
        bind setting = panel.selected;
    }
    part reviewConsole : Console {
        attribute redefines setting = Brightness::high;
    }
}
```

Use the qualified name `Brightness::high` to select a member of the enumeration. A new design that specializes the setting can replace the default. The binding requires the panel and console to agree on the selected value. No change event, propagation delay or direction of transfer follows from that binding. Model a message or an action separately if the timing of a setting change is important.

**Try it.** Add a recorder that receives the same kind of reading as the display. Give the recorder a port typed by `~ReadingPort` and add a second interface usage. Check that each end of the new interface resolves to a port on the intended component. For a larger worked example, see the [vehicle model](../examples/vehicle-skeleton.sysml).

**2.1 Beta 2 library detail.** If you query a model by implied base features, the corrected library places `Flows::flows` under `Flows::messages`. This removes a circular subsetting relationship. This matters when counting transfers or building a type browser even if your `flow` declarations look the same. [SYSML21-324 in the release notes](https://github.com/Systems-Modeling/SysML-v2-Release/releases/tag/2026-07) · [Tagged Flows library](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/sysml.library/Systems%20Library/Flows.sysml)
