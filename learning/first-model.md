# Your first SysML model

By the end of this lesson you will be able to read a definition and a usage, change one design, and explain why an editor can accept a design that misses a requirement.

## Open a model

Use a SysML v2 editor with its matching standard library. For the examples in this guide, the reference environment is the SysML Pilot release `2026-09.1` (kernel or Eclipse plug-in `0.63.1`). The tagged release gives separate setup instructions for Eclipse and JupyterLab. JupyterLab lets you paste one complete package into a cell, run it, then ask questions in additional cells. Pick the **SysML** kernel. [Pilot release](https://github.com/Systems-Modeling/SysML-v2-Release/releases/tag/2026-09.1) · [Jupyter setup](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/install/jupyter/README.adoc) · [Eclipse setup](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/install/eclipse/README.adoc)

A reading room needs at least two working reading lights. Copy this into a fresh notebook cell, or save it as `ReadingRoom.sysml` in a SysML project.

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

Run the cell with **Shift+Enter**. The Pilot should report a package named `ReadingRoom`. In an editor, navigate from `northDesk : Desk` to the definition of `Desk`. The definition declares what every desk can record. The usage gives the light count for the north desk. The `:>>` on that usage redefines its inherited `workingLights` feature. [Definition and usage](../language/04-definition-vs-usage.md)

## Test a design decision

In a second SysML notebook cell, run the following Pilot command. In an editor without an evaluator, follow the two references and compare the values by hand.

```text
%eval ReadingRoom::northDesk.workingLights >= 2
```

Expect `true`. Change the value for `northDesk` from 2 to 1. In Jupyter, restart the kernel and rerun both cells so that you have one copy of the package. The model is still well formed. The comparison now returns `false`, while the model still contains the authored satisfaction claim. A reviewer has a concrete reason to challenge that claim. [Requirements and constraints](../language/07-requirements-and-constraints.md)

**Try a name-resolution error.** Change only `:>> workingLights` to `:>> workingLight`. Now the editor should flag the missing inherited feature. Restore the original spelling. Compare what you learned from resolving the name with what you learned from evaluating the value.

**Try a second desk.** Add a sibling usage called `southDesk` inside the package, give it three working lights, and evaluate its count. Both usages should navigate to the same `Desk` definition. Changing the south desk should leave the north desk's count at one.

Next, take apart the [flashlight and vehicle models](model-lab.md). They add physical quantities, connections, behavior and verification to the same basic pattern.
