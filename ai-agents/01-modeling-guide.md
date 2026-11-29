# 01 — From a request to a SysML model

Start with the engineering question the model should answer. A model for selecting a design may need a calculation and competing alternatives. A model for planning a test needs a subject, a requirement and a way to obtain evidence. Both can reuse the same part definition.

## Choose the target

Read the project's existing model, library versions and tool configuration. For shared v2 examples, use the formal SysML 2.0 baseline. For a request targeting 2.1, identify the revision and matching library release. This guide tracks the SysML 2.1 Beta 2 documents bundled with release `2026-09.1`. A release tag identifies a bundle of documents, examples and software. Consult its notes for the status of each specification. [Formal SysML 2.0](https://www.omg.org/spec/SysML/2.0/) · [Beta 2 release notes](https://github.com/Systems-Modeling/SysML-v2-Release/releases/tag/2026-09.1)

## Work from the user's vocabulary

| What the user describes | Modeling choice | Question to resolve |
|---|---|---|
| A kind of physical or logical component | `part def` | Which features are shared by components of this kind? |
| A component in a particular assembly | A typed `part` usage | How many does the assembly contain? Does it own them or reference them? |
| An exchange at the boundary | `port`, `interface`, `item`, `flow` | What can cross the boundary, between which ends and in which direction? |
| A function and its ordering | `action`, succession | What starts the function, what follows it and what data passes between actions? |
| A mode change | `state`, `transition` | What triggers the transition and under what condition? |
| A measurable property | `attribute`, often typed by an ISQ quantity | What is the dimension? What unit was used for the value? |
| An obligation and its scope | `requirement`, often with an explicit `subject` | Which design does it concern? Which conditions must hold for it to apply? |
| A study or test plan | `analysis` or `verification` | What quantity or verdict will the method produce, and from what inputs? |

A usage describes a feature in context. For example, the usage `casters` can stand for four parts in each cart. Give a usage individual identity only when the question involves a particular individual, such as tracing the history of one serial-numbered cart. [Definitions and usages](../language/04-definition-vs-usage.md)

## Worked request — a library cart

> Each library cart has four casters. The cart shall be rated to carry at least 35 kg. The proposed branch cart is rated for 40 kg. Show what would be inspected to verify the requirement.

Keep the stakeholder's minimum and the designer's proposed value on different elements. A change to the proposal can then be compared with the same obligation.

```sysml
package LibraryCartStudy {
    private import ISQ::MassValue;
    private import SI::kg;

    part def Caster;
    part def LibraryCart {
        part casters : Caster [4];
        attribute ratedLoad : MassValue;
    }

    requirement def MinimumRatedLoad {
        doc /* The cart shall be rated to carry at least 35 kg. */
        subject cart : LibraryCart;
        require constraint { cart.ratedLoad >= 35 [kg] }
    }
    requirement branchLoadLimit : MinimumRatedLoad;

    part branchCart : LibraryCart {
        attribute :>> ratedLoad = 40 [kg];
    }
    satisfy branchLoadLimit by branchCart;

    verification def InspectLoadRating {
        subject inspectedCart : LibraryCart;
        objective {
            verify branchLoadLimit;
        }
        action readRatingPlate {
            doc /* Record the rated load on the cart's plate in kilograms. */
        }
    }

    verification branchInspection : InspectLoadRating {
        subject inspectedCart :> branchCart;
    }
}
```

The satisfaction statement records the design claim. The verification usage identifies the proposed cart for the inspection. To record a completed inspection, capture the observed plate rating and the resulting verdict. The model above contains the plan and the manufacturer's proposed value. If the requirement were about *actual carrying performance*, a rating-plate inspection alone would give insufficient evidence. [Requirements and constraints](../language/07-requirements-and-constraints.md) · [Analysis and verification](../language/08-analysis-and-verification.md)

Save the package as `LibraryCartStudy.sysml`. In Aliot SysML v2 you can navigate from `casters` to `Caster`. An agent can check the same source and export the cart’s structure from its working directory. [Aliot SysML v2](https://aliot.dev/sysml)

```sh
npx --yes sysml-validate@0.59.0 LibraryCartStudy.sysml --format compact
npx --yes sysml-diagram@0.59.0 export --file LibraryCartStudy.sysml \
    --view gv --anchor LibraryCartStudy::LibraryCart --out library-cart.svg
```

Open `library-cart.svg` and find the `casters` role and `ratedLoad` attribute. Follow the satisfaction and verification relationships in the source to review the rating claim.

**Try a change.** Replace 40 kg with 30 kg. The names still resolve, but the design value now falls below the required minimum. Which stakeholder statement would be lost if you also edited the 35 kg threshold?

## Handle missing information

Model the facts that the user supplied. If the cart's rating is unknown, leave the attribute unvalued. If a limit has no stated unit and the choice would change the model's meaning, ask about the unit or label the assumption. Preserve the distinction between a design value, a requirement threshold and a measurement throughout the model. Follow the requested output format and report what validation actually ran. [Authoring rules](02-prompting-rules.md) · [Validation checklist](04-validation-checklist.md)
