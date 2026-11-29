# Model lab

These two independent packages take you from reading component roles to reviewing evidence for a design decision. Open the model files in Aliot SysML v2. Both examples use the standard library bundled with the Aliot CLIs. [First lesson and setup](first-model.md) · [Aliot SysML v2](https://aliot.dev/sysml)

## Flashlight — follow a requirement through the design

Open the [flashlight model](../examples/flashlight.sysml). The design question is whether the selected bulb's **rated luminous flux** reaches 50 lumens. Its data sheet gives a rating for the bulb. Measuring the light leaving an assembled flashlight would require another test.

![Aliot interconnection view of the battery, switch and bulb](../examples/diagrams/flashlight-iv.svg)

1. **Trace the power path.** Begin at `battery.outputPort`. Follow its connection to the switch, then follow the second connection to the bulb. Both receiving ports use `~PowerPort`. Open `PowerPort` and check what conjugation does to its `out item`. These connections describe possible interaction. The separate state model tells you how a button press changes the mode.
2. **Find the initial state.** Enter `Flashlight::mode` and follow the initial succession. Predict the state after two successive `PressEvent` arrivals. Starting in `off`, the first press takes the flashlight to `on`, the second back to `off`.
3. **Read the obligation.** Start at the requirement usage `brightness` (short name `FL-01`). Follow it to the definition, its subject, and the constraint `FluxMeetsMinimum`. The definition supplies the comparison. The usage supplies the threshold. Look up `lm` in the SI library and compare it with `cd`, the unit for luminous intensity. [SI library](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/sysml.library/Domain%20Libraries/Quantities%20and%20Units/SI.sysml)
4. **Challenge the claim.** The design assigns 80 lm to `myFlashlight.bulb.ratedFlux`. By hand, compare 80 lm to 50 lm. Now change the design value to 49 lm in a copy. The same satisfaction relationship still resolves, but the proposed design misses the threshold. At exactly 50 lm it meets it. Find `testMyFlashlight` and explain which case, subject and predicate would produce these verdicts.

## Electric car — predict, measure and explain a discrepancy

Open the [vehicle model](../examples/vehicle-skeleton.sysml). The budget includes three assemblies, with the remaining vehicle content accounted for in the chassis. A separate verification case takes an illustrative scale reading. Follow `curbMass` to find the 1,800 kg limit used in both reviews.

![Aliot interconnection view of the three configured vehicle assemblies and their mass values](../examples/diagrams/vehicle-mass-iv.svg)

The diagram shows the mass value assigned to each assembly. Follow `Vehicle::totalMass` in the source for the full rollup.

| In the model | What to inspect | Expected result by hand |
| --- | --- | --- |
| `myEV.totalMass` | The mass of the chassis, battery and drive unit | 1,200 + 350 + 150 = **1,700 kg** |
| `evBudget.margin` | Limit minus estimated total | **100 kg** available |
| `checkMyEV.measuredMass` | The independent scale input, 1,710 kg | **90 kg** below the limit |
| `massBudgetView` | The exposed assembly hierarchy and its stakeholder concern | A reviewer can navigate from the design to the contributing assemblies |

**Change one input at a time.** Raise only the chassis mass to 1,350 kg. The predicted total is now 1,850 kg and the margin is −50 kg. The stored scale input still passes the comparison. Explain why that reading would need new provenance before you could use it as evidence for a modified vehicle. Now restore the original design and change only the scale input to 1,810 kg. The budget still has 100 kg of headroom and the scale comparison fails. Compare your arithmetic with the model’s rollup expression. The validator checks the model declarations and references.

**Extend the model.** Add a fourth `charger` assembly weighing 20 kg, exclude that mass from the chassis accounting if it was included there, and update `totalMass` accordingly. With a 1,200 kg chassis that already excludes the charger, the new margin should be 80 kg. Find the feature declaration, the value on `myEV`, the expression that sums it and the view that exposes it. For another layer of detail, trace the drive allocation, the typed power link and the battery design choices.

## Reproduce the static checks

From the repository root, use Aliot’s validator to check the files with their bundled libraries. The strict setting treats warnings as failures. Add `--format json` for an agent-readable report.

```sh
npx --yes sysml-validate@0.59.0 examples/ --strict
```

For a full repository check, run `npm ci` once and then `npm run check`. The script also validates every complete SysML code block in the lessons and agent guides independently and maps diagnostics back to Markdown lines. A clean check establishes that Aliot accepted those models. The unit calculations and comparisons above give you separate engineering checks. [Aliot validator](https://www.npmjs.com/package/sysml-validate) · [Lesson checker](../tools/check-lessons.mjs)

## Regenerate the example diagrams

The first view is anchored on the flashlight definition so you can follow its wiring. The second is anchored on the configured `myEV` usage so you can see the values assigned to its assemblies. Both commands write to the illustrated files in this repository.

```sh
npx --yes sysml-diagram@0.59.0 export --file examples/flashlight.sysml \
    --view iv --anchor FlashlightModel::Flashlight --theme light --auto-layout --strict \
    --out examples/diagrams/flashlight-iv.svg

npx --yes sysml-diagram@0.59.0 export --file examples/vehicle-skeleton.sysml \
    --view iv --anchor VehicleSkeleton::myEV --theme light --auto-layout --strict \
    --out examples/diagrams/vehicle-mass-iv.svg
```

After `npm ci`, `npm run diagrams` regenerates both views. Check that the export succeeded, then inspect the SVG for the two flashlight connections or the three vehicle mass values. [Aliot diagram CLI](https://www.npmjs.com/package/sysml-diagram)

Continue with [configurations, individuals and inspection records](advanced-modeling.md), or try the [SysML 2.1 Beta 2 migration exercises](../language/12-sysml-2-1.md) to see how library relationships can change even when the authored text stays the same.
