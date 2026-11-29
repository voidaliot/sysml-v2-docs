# Model lab

These two independent packages take you from reading component roles to reviewing evidence for a design decision. Open each file in an editor configured with the standard library or paste the entire file into a fresh SysML notebook. The [first lesson](first-model.md) covers setup.

## Flashlight — follow a requirement through the design

Open the [flashlight model](../examples/flashlight.sysml). The design question is whether the selected bulb's **rated luminous flux** reaches 50 lumens. Its data sheet gives a rating for the bulb. Measuring the light leaving an assembled flashlight would require another test.

1. **Trace the power path.** Begin at `battery.outputPort`. Follow its connection to the switch, then follow the second connection to the bulb. Both receiving ports use `~PowerPort`. Open `PowerPort` and check what conjugation does to its `out item`. These connections describe possible interaction. The separate state model tells you how a button press changes the mode.
2. **Find the initial state.** Enter `Flashlight::mode` and follow the initial succession. Predict the state after two successive `PressEvent` arrivals. Starting in `off`, the first press takes the flashlight to `on`, the second back to `off`.
3. **Read the obligation.** Start at the requirement usage `brightness` (short name `FL-01`). Follow it to the definition, its subject, and the constraint `FluxMeetsMinimum`. The definition supplies the comparison. The usage supplies the threshold. Look up `lm` in the SI library and compare it with `cd`, the unit for luminous intensity. [SI library](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/sysml.library/Domain%20Libraries/Quantities%20and%20Units/SI.sysml)
4. **Challenge the claim.** The design assigns 80 lm to `myFlashlight.bulb.ratedFlux`. By hand, compare 80 lm to 50 lm. Now change the design value to 49 lm in a copy. The same satisfaction relationship still resolves, but the proposed design misses the threshold. At exactly 50 lm it meets it. Find `testMyFlashlight` and explain which case, subject and predicate would produce these verdicts.

## Electric car — predict, measure and explain a discrepancy

Open the [vehicle model](../examples/vehicle-skeleton.sysml). The budget includes three assemblies, with the remaining vehicle content accounted for in the chassis. A separate verification case takes an illustrative scale reading. Follow `curbMass` to find the 1,800 kg limit used in both reviews.

| In the model | What to inspect | Expected result by hand |
| --- | --- | --- |
| `myEV.totalMass` | The mass of the chassis, battery and drive unit | 1,200 + 350 + 150 = **1,700 kg** |
| `evBudget.margin` | Limit minus estimated total | **100 kg** available |
| `checkMyEV.measuredMass` | The independent scale input, 1,710 kg | **90 kg** below the limit |
| `massBudgetView` | The exposed assembly hierarchy and its stakeholder concern | A reviewer can navigate from the design to the contributing assemblies |

**Change one input at a time.** Raise only the chassis mass to 1,350 kg. The predicted total is now 1,850 kg and the margin is −50 kg. The stored scale input still passes the comparison. Explain why that reading would need new provenance before you could use it as evidence for a modified vehicle. Now restore the original design and change only the scale input to 1,810 kg. The budget still has 100 kg of headroom and the scale comparison fails. An evaluator may leave physical-quantity expressions symbolic. The arithmetic above gives a check independent of the tool's evaluator.

**Extend the model.** Add a fourth `charger` assembly weighing 20 kg, exclude that mass from the chassis accounting if it was included there, and update `totalMass` accordingly. With a 1,200 kg chassis that already excludes the charger, the new margin should be 80 kg. Find the feature declaration, the value on `myEV`, the expression that sums it and the view that exposes it. For another layer of detail, trace the drive allocation, the typed power link and the battery design choices.

## Reproduce the static checks

The source launcher works with the all-in-one Java JAR and the `sysml.library` directory distributed with the Pilot Jupyter kernel. With the pinned kernel installed in a Conda environment, run the following from the repository root (Java 21+ and a POSIX shell). Other installations can set the two paths to their own kernel JAR and library. [Pilot installation instructions](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/install/jupyter/README.adoc) · [Validation driver](../tools/ValidateModels.java)

```sh
pilot_dir="$CONDA_PREFIX/share/jupyter/kernels/sysml"
PILOT_JAR="$pilot_dir/jupyter-sysml-kernel-0.63.1-all.jar"
SYSML_LIBRARY="$pilot_dir/sysml.library"
java -cp "$PILOT_JAR" tools/ValidateModels.java "$SYSML_LIBRARY" examples/*.sysml
```

To check all complete examples embedded in the lessons and agent guides, pass the Markdown files to the same driver. It reports the source line of each SysML block.

```sh
java -cp "$PILOT_JAR" tools/ValidateModels.java "$SYSML_LIBRARY" \
    examples/*.sysml language/*.md learning/*.md ai-agents/*.md
```

Each standalone model or block should report `clean`. The driver parses the file, resolves names against the library and reports the Pilot's validation diagnostics. You can pass a saved copy of the first lesson the same way. A misspelled type should produce an error and a nonzero exit status. Expressions, verification verdicts and physical measurements require separate evaluation or evidence.

Continue with [configurations, individuals and inspection records](advanced-modeling.md), or try the [SysML 2.1 Beta 2 migration exercises](../language/12-sysml-2-1.md) to see how library relationships can change even when the authored text stays the same.
