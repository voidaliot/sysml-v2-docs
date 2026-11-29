# 09 — Packages, imports and views

A package gives elements names within a namespace. An import lets people use those names from elsewhere. A view lets a reviewer select and present elements from the model. Changing the contents of a view does not move its exposed elements.

## Sharing a vocabulary

```sysml
package LightingParts {
    part def Lamp;
    part def Stand;
}

package Catalog {
    public alias DeskLamp for LightingParts::Lamp;
    private import LightingParts::Stand;
    part def LampKit {
        part lamp : DeskLamp;
        part support : Stand;
    }
}

package Stockroom {
    private import Catalog::*;
    part spare : DeskLamp;
}
```

`Stockroom` can use `DeskLamp` because the alias is public in `Catalog`. The private import of `Stand` makes that name available to the kit designer. A stockroom model that also needs `Stand` can use `LightingParts::Stand` or import it itself. The three packages can live together or in separately loaded files.

| Form | Reach |
|---|---|
| `private import A::B;` | The named membership is available locally. |
| `public import A::*;` | Visible memberships of A also become visible through the importer. |
| `private import A::B::**;` | The named membership and recursively visible nested members are candidates for import. |
| `private import A::*::**;` | Recursively import visible memberships starting with members of A. |
| `alias Local for A::B;` | An additional name for the same element. |

Write visibility on every import. The grammar accepts `private`, `public` and `protected`. Use protection where inherited visibility is intended and legal in the owning context. If two imports introduce the same spelling, qualify the reference or declare distinct aliases. [Tagged import tests](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/sysml/src/examples/Import%20Tests)

## Model what a reviewer needs to see

```sysml
package LightingReview {
    private import Views::asTreeDiagram;

    part def Maintainer;
    metadata def Replaceable;
    part workLight {
        part housing;
        part lamp { @Replaceable; }
    }

    concern serviceability {
        subject;
        stakeholder technician : Maintainer;
        doc /* A maintainer needs to find the field-replaceable parts. */
    }
    viewpoint servicePerspective {
        frame serviceability;
        require constraint { doc /* Identify the replaceable parts. */ }
    }

    view def ReplaceablePartsView {
        satisfy servicePerspective;
        filter @Replaceable;
    }
    view serviceList : ReplaceablePartsView {
        expose workLight::**;
        render asTreeDiagram;
    }
}
```

Follow the trace from the technician's concern to the output.

1. The viewpoint frames the concern and states what an acceptable presentation should accomplish.
2. The view definition claims to satisfy the viewpoint and filters for elements carrying the metadata. The annotation in the body of `lamp` applies to that part usage.
3. The view usage exposes the work light and its nested members. Of the two declared child parts, only `lamp` carries the tag. The rendering selects a tree presentation. The layout and availability of a renderer depend on the tool.

A package can also apply a `filter` to imported memberships. Use an import when you need name resolution and an exposure when you are selecting content for a view. [Viewpoint and view models](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/sysml/src/training/42.%20Views) · [Tagged filtering examples](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/sysml/src/training/40.%20Filtering)

**Try it.** Mark the housing as replaceable and predict how the service list changes. Then change the rendering while keeping the exposure and filter. Which question can you answer from the model alone, and which requires the rendering tool? Continue to [graphical notation](11-graphical-notation.md).
