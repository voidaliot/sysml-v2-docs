# Your first SysML model

By the end of this lesson you will be able to read a definition and a usage, change one design, and explain why an editor can accept a design that misses a requirement.

## Open a model

Open a folder in **Aliot SysML v2** and save the package below as `ReadingRoom.sysml`. The editor includes the standard library used in the lessons. The terminal commands use Node.js 20 or later and the matching Aliot CLI release. Run them in the folder containing your model. [Aliot SysML v2](https://aliot.dev/sysml) · [Aliot user guide](https://aliot.dev/sysml/user-guide)

A reading room needs at least two working reading lights at each desk.

```sysml
package ReadingRoom {
    private import ScalarValues::Integer;

    part def Desk {
        attribute workingLights : Integer;
    }

    part northDesk : Desk {
        attribute :>> workingLights = 2;
    }

    requirement enoughLight {
        subject desk : Desk;
        require constraint { desk.workingLights >= 2 }
    }

    satisfy enoughLight by northDesk;
}
```

Validate the file, then export a general view of the package.

```sh
npx --yes sysml-validate@0.59.0 ReadingRoom.sysml --strict
npx --yes sysml-diagram@0.59.0 export --file ReadingRoom.sysml --view gv --anchor ReadingRoom --theme light --out ReadingRoom.svg
```

Open `ReadingRoom.svg` and locate `Desk` and `northDesk`. In Aliot, navigate from `northDesk : Desk` to its definition. The definition declares what every desk can record. The usage gives the light count for the north desk. The `:>>` on that usage redefines its inherited `workingLights` feature. [Definition and usage](../language/04-definition-vs-usage.md)

## Test a design decision

Read the comparison in `enoughLight` with `northDesk` as the subject. Two working lights meet the threshold. Change the count to one and rerun `sysml-validate`. The model still passes static validation, but one light falls below the threshold. The `satisfy` statement still records the design claim. What evidence would justify keeping it? [Requirements and constraints](../language/07-requirements-and-constraints.md)

**Try a name-resolution error.** Change only `:>> workingLights` to `:>> workingLight`. Run the validator again. Aliot reports `RES001` on the misspelled name because it cannot find that inherited feature. Restore the spelling and confirm the diagnostic clears.

**Try a second desk.** Add a sibling usage called `southDesk` inside the package, give it three working lights, and check it against the same two-light threshold. Both usages should navigate to the same `Desk` definition. Changing the south desk should leave the north desk's count at one.

Next, take apart the [flashlight and vehicle models](model-lab.md). They add physical quantities, connections, behavior and verification to the same basic pattern.
