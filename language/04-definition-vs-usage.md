# 04 — Definitions, usages and specialization

A definition describes a kind of element. A usage describes a role in a context and can have a type, multiplicity and more specific features. The role may have many values. Naming it does not identify a single physical individual.

## One definition, several roles

```sysml
package BicycleDesign {
    part def Wheel;
    part def Frame;

    part def Bicycle {
        part wheels : Wheel[2];
        part bikeFrame : Frame[1];
    }

    part def CycleShop {
        part displayBikes : Bicycle[0..8];
        ref part customerBikes : Bicycle[0..*];
    }
}
```

Every bicycle in the model has two wheels and one frame. Eight display bikes would account for sixteen wheels in that role. `customerBikes` records which bikes are associated with the shop. The owners can take those bikes away. The shop's model still owns the declaration of the reference feature.

The name `Bicycle::wheels` selects a member of the definition. In an expression with a bike-valued feature called `bike`, `bike.wheels` navigates from that bike to the values of its wheel feature.

## Typing, specialization, subsetting and redefinition

```sysml
package DeliveryFleet {
    part def Bicycle;
    part def CargoBike :> Bicycle;

    part def Depot {
        part bikes : Bicycle[0..*];
        ref part cargoBikes : CargoBike[0..*] subsets bikes;
    }
    part def SmallDepot :> Depot {
        part redefines bikes[0..6];
    }
}
```

| Question | Model relationship | Consequence |
|---|---|---|
| Which kinds can play this role? | `bikes : Bicycle` | Each value of the feature conforms to the type. |
| Which kind is more specific? | `CargoBike :> Bicycle` | A cargo bike inherits the characteristics of a bicycle. |
| Which values also belong to another role? | `cargoBikes subsets bikes` | Every cargo bike listed by a depot also occurs among its bikes. |
| Which inherited role changes in this design? | `part redefines bikes[0..6];` | A small depot specializes the existing role and tightens its upper bound. |

Subsetting also uses the shorthand `:>` on usages. Redefinition uses `:>>`. Keep inherited type and multiplicity constraints compatible. A declaration of a new unrelated feature with the same name does not express the refinement.

## Definition and usage families

| Area | Common declaration keywords |
|---|---|
| Values | `attribute`, `enum` |
| Occurrences and structure | `occurrence`, `part`, `item`, `port`, `connection`, `interface`, `allocation` |
| Behavior | `action`, `state`, `flow`, `calc`, `constraint` |
| Intent and evaluation | `requirement`, `concern`, `case`, `analysis`, `verification`, `use case` |
| Presentation and annotation | `view`, `viewpoint`, `rendering`, `metadata` |

Add `def` to the keyword in the table for the corresponding definition, as in `analysis def MassEstimate` or `use case def ReturnBook`. Packages and dependencies have their own declaration forms.

## Variability and individuals

Use a variation when a design admits named alternatives. Alternatives are usages. In the following package, a basket can be fitted in either configuration.

```sysml
package BasketOptions {
    part def Basket;
    part shallowBasket : Basket;
    part deepBasket : Basket;

    variation part def BasketChoices :> Basket {
        variant shallowBasket;
        variant deepBasket;
    }

    part def Bicycle { part basket : BasketChoices[1]; }
}
```

To represent a particular identified bicycle, an `individual part def` can specialize the bicycle definition. Its snapshots describe points in that individual's life. Timeslices describe intervals during its life. Use these when the design question depends on identity across time. [Variation and configuration examples](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/sysml/src/training/36.%20Variability) · [Individuals and roles](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/sysml/src/training/28.%20Individuals)

### Following one individual through time

```sysml
package ShopHistory {
    private import ScalarValues::Integer;
    part def Bicycle { attribute gearCount : Integer; }
    individual part def Bicycle17 :> Bicycle;
    individual part bicycle17 : Bicycle17 {
        snapshot arrival { attribute redefines gearCount = 7; }
        then timeslice refit;
        then snapshot releaseToOwner { attribute redefines gearCount = 8; }
    }
}
```

The two observations refer to the same bicycle. The `refit` interval lies between them. The model constrains the gear count at the two snapshots and leaves open exactly when it changed during the repair. This is useful when a maintenance record gives you the arrival and release observations only.

**Check your model.** A shop can service several bicycles made from the same design. Which elements belong on the bicycle definition, which describe the shop's relationship to the bikes, and which would identify a particular customer's bike? [Part 1, clause 7.6 on definition and usage](https://www.omg.org/spec/SysML/2.0/Language/PDF)
