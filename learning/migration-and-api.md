# Bringing existing models and tools into a SysML v2 workflow

## Translate one small v1 model

Consider a v1 library kiosk block with a composite part property `printer` typed by a `Printer` block. A requirement says that each kiosk must have one printer. Before translating a diagram, record the block names, property type, multiplicity, aggregation and the element that satisfies the requirement. The v2 model below preserves that small piece of engineering intent.

```sysml
package KioskDesign {
    part def Printer;
    part def LibraryKiosk {
        part printer : Printer [1];
    }
    part entranceKiosk : LibraryKiosk;
    requirement printerProvision {
        doc /* Each library kiosk shall include one printer. */
        subject kiosk : LibraryKiosk;
        require constraint { SequenceFunctions::size(kiosk.printer) == 1 }
    }
    satisfy printerProvision by entranceKiosk;
}
```

In the package tree, find the definition `Printer`, then find the usage `LibraryKiosk::printer`. They answer different review questions. If the v1 property instead referred to an independently owned, shared printer, revisit whether the v2 role should be a `ref part`. Preserve the original requirement identifier in a short name or your project's trace metadata when you have one. Select a v2 interconnection view if the reviewer needs the wiring between parts. A parts tree answers the ownership question.

For an actual migration, map model elements and relationships with Part 2. Review a representative package with the original author, especially profiles, stereotypes and tool-specific presentation. Check identities and cross-references after export. The formal release also provides the transformation model in XMI. [SysML 2.0 Part 2](https://www.omg.org/spec/SysML/2.0/Transformation/PDF) · [OMG machine-readable artifacts](https://www.omg.org/spec/SysML/2.0/)

## Retrieve a reproducible model revision

A `.sysml` file expresses model content. A repository implementing the Systems Modeling API can expose that content as elements with identifiers and relationships. A **project** holds versioned data, a **branch** identifies a line of work, and a **commit** gives the revision for the following read operations. A branch head can move between requests. Use a single commit ID throughout a review. [Systems Modeling API and Services 1.0](https://www.omg.org/spec/SystemsModelingAPI/1.0/)

Use a service and a populated project you have access to. In its API explorer, follow this read-only sequence. Replace each placeholder with the identifier from the previous response.

| Request relative to the service base URL | Value to keep |
| --- | --- |
| `GET /projects` | Pick your project. Record its `@id` as `projectId` and the `@id` inside `defaultBranch` as `branchId`. |
| `GET /projects/{projectId}/branches/{branchId}` | Record `head.@id` as `commitId`. If the head is empty, choose a branch with model content. |
| `GET /projects/{projectId}/commits/{commitId}/roots` | Select a root, such as the package for your model, and copy its `@id` as `elementId`. |
| `GET /projects/{projectId}/commits/{commitId}/elements/{elementId}` | Inspect the element's `@type`, name and available relationship references. |

**Check your result.** Record the project, commit and element IDs together. A colleague using those identifiers should retrieve the same element revision. For an empty result, confirm the branch and commit contain the model. If an element lookup fails, verify that the ID belongs to the selected revision. Use the published OpenAPI description for response schemas and pagination, and the Cookbook notebooks for runnable client examples. [OMG OpenAPI description](https://www.omg.org/spec/SystemsModelingAPI/20250201/OpenAPI.json) · [API Cookbook](https://github.com/Systems-Modeling/SysML-v2-API-Cookbook/releases/tag/2025-02)

The HTTP exercise follows the formal API 1.0 description. The 1.1 Beta 2 API document and the 2.1 Beta 2 language document have their own revision histories. Check which API version a server implements before assuming support for a draft feature. [Specification and release guide](../language/12-sysml-2-1.md)
