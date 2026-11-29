# SysML v2 keyword and notation glossary

Use this reference to read model text or find the spelling of a declaration. The examples in tables are fragments. Each fenced SysML example is a complete package. For all alternatives allowed at a particular position, follow the named production in the tagged grammar. The [release guide](12-sysml-2-1.md) identifies the formal 2.0 sources and the 2.1 Beta 2 preview. [SysML textual grammar](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/bnf/SysML-textual-bnf.kebnf) · [KerML expression grammar](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/bnf/KerML-textual-bnf.kebnf)

## Definitions, usages and structure

| Term | Meaning and typical notation |
| --- | --- |
| `def` | Declares a reusable definition. In `part drawer : Drawer;` the lowercase name identifies a usage and the name after `:` identifies its definition. Capitalization of identifiers is a convention. |
| `attribute`, `attribute def` | A value or a type of value. For a count, write `attribute count : ScalarValues::Integer;`. For physical quantities, choose the library quantity type and compatible unit. |
| `enum`, `enum def` | An enumeration and its permitted values. For example, `enum def Finish { enum matte; enum gloss; }`. Refer to a value by a qualified name such as `Finish::matte`. |
| `occurrence`, `occurrence def` | Something with an extent in time and possibly space. Parts and actions are both occurrences. |
| `event` | `event occurrence received;` declares an event role. The shorthand `event anotherEvent;` references an existing occurrence. |
| `individual`, `timeslice`, `snapshot` | An individual definition identifies one particular individual. A timeslice and a snapshot describe temporal portions over an interval or at an instant. |
| `item`, `item def` | Something that can be transferred, stored or used, such as a page or a signal payload. |
| `part`, `part def` | A kind of item used to model system structure and behavior. A nested `part` can model a constituent. A `ref part` can refer to a part elsewhere. |
| `port`, `port def` | A point of interaction and the features available there. `port receivePort : ~NoticePort;` uses the conjugated port definition, reversing directions of directed features. |
| `connection`, `connection def`, `connect` | Relate participants at ends. Use `connect producer.outputPort to display.inputPort;` inside a context owning the two roles. |
| `interface`, `interface def` | A connection whose ends are ports. An interface can describe flows available across the connection. |
| `allocation`, `allocation def`, `allocate` | A directed mapping between roles. For example, `allocate printLabel to printer;` records a function-to-component allocation. |
| `end`, `crosses` | An end feature identifies a participant in a connection. On a binary connection end, `crosses` or `=>` declares cross subsetting through a feature of the other end. A cross multiplicity of `[0..1]` limits how many participants at this end can connect to a given participant at the other end. |
| `bind`, `binding` | A binding connector requires equal values at its ends. The anonymous form is `bind measuredCount = reportedCount;`. |
| `dependency`, `from`, `to` | A dependency identifies client and supplier elements, as in `dependency d from Checklist to Catalog;`. The words `from` and `to` also introduce ends of other constructs. |

[Structure and connections](05-structural-modeling.md) · [Definition and usage](04-definition-vs-usage.md)

## Behavior and calculations

| Term | Meaning and typical notation |
| --- | --- |
| `action`, `action def`, `perform` | An action models a performance. `perform action printLabel : PrintLabel;` specifies an action performed in the enclosing context. The short form `perform printLabel;` references an action usage. |
| `in`, `out`, `inout` | Feature directions. On actions these distinguish inputs, outputs and parameters that can serve both roles. They also describe directed features in port definitions. |
| `first`, `then`, `succession` | Express temporal ordering. `first readLabel then shelveBook;` declares a succession. `succession order first readLabel then shelveBook;` names it. The grammar supplies a succession usage. For reusable connection types, see connection definitions. |
| `flow`, `flow def`, `of`, `message` | A flow usage can specify what moves between source and target features, as in `flow of Notice from sender.noticeOut to reader.noticeIn;`. A message can describe transfer between event occurrences. A `succession flow` also imposes ordering. |
| `accept`, `send`, `via` | Actions for receiving or sending a payload. A port can be identified with `via`. An accept action can also provide the trigger of a transition. |
| `after`, `at`, `when` | Trigger on a relative time, an absolute time, or a change condition. Read the time expression and its units in the model's context. |
| `assign` | Writes a feature on a target occurrence during behavior, as in `assign counter.count := 1;`. |
| `decide`, `merge`, `fork`, `join` | Control nodes for alternatives, reconvergence, parallel branching and synchronization. A guard constrains when a branch may be taken. |
| `if`, `else`, `loop`, `while`, `until`, `for` | Action constructs for alternatives, repeated performance and iteration. In expressions the conditional form is `if condition ? a else b`. |
| `terminate` | Terminates the targeted occurrence. Read the target and enclosing behavior to determine the scope. |
| `state`, `state def`, `exhibit` | A state is a behavior that can be exhibited by an occurrence. A state can have nested states and transitions. `exhibit operatingMode;` references an existing state usage. |
| `entry`, `do`, `exit`, `parallel` | Entry, ongoing and exit actions describe behavior associated with a state. A parallel state can have concurrently active substates. |
| `transition` | A transition links source and target states. Inspect its trigger (`accept`), guard (`if`) and effect (`do`) when present. |
| `calc`, `calc def`, `return` | A calculation gives a result. A `return` parameter can name or type the result. A final expression in the body can supply its value. A case can also have a result. |

[Behavioral modeling](06-behavioral-modeling.md) · [Messages and flows in the 2.1 preview](12-sysml-2-1.md)

## Constraints, requirements and cases

| Term | Meaning and typical notation |
| --- | --- |
| `constraint`, `constraint def`, `assert` | A constraint evaluates to a Boolean. `assert constraint { count >= 0 }` asserts that the expression must hold. |
| `requirement`, `requirement def` | A constraint on a subject, with assumed and required conditions. It can also carry a short name for its identifier and a human-readable `doc` statement. |
| `subject`, `actor`, `stakeholder` | The subject is what the requirement or case concerns. An actor participates in its context. A stakeholder represents a party with an interest. Check the allowed roles for the element kind. |
| `assume`, `require` | `assume constraint { ... }` gives a precondition. When all assumptions hold, all required constraints must hold. Both roles also have shorthand for a referenced constraint usage. |
| `satisfy`, `by` | `satisfy slotsAvailable by deskRack;` asserts satisfaction of a requirement usage with a feature bound to its subject. It records a claim the model or its evidence can support. |
| `concern`, `concern def`, `frame` | A concern expresses a stakeholder interest. `frame easyMaintenance;` identifies a concern usage that a requirement frames. |
| `case`, `case def`, `objective` | A case is a calculation focused on a subject and objective. Its objective is a requirement on what the case is intended to accomplish. |
| `analysis`, `analysis def` | An analysis case evaluates a subject to answer a question, such as how many storage slots remain. Its definition starts with `analysis def`. |
| `verification`, `verification def`, `verify` | A verification case specifies how to obtain a verdict. Within the objective, `verify slotsAvailable;` references the requirement usage to be verified. A modeled case and its recorded execution result answer different questions. |
| `use case`, `use case def`, `include` | A use case describes behavior of value to actors in relation to a subject. An include usage refers to or declares behavior incorporated from another use case. |

[Requirements and constraints](07-requirements-and-constraints.md) · [Analysis and verification](08-analysis-and-verification.md)

## Packages, views and annotations

| Term | Meaning and typical notation |
| --- | --- |
| `package`, `library`, `standard` | A package groups named members. The grammar includes library package declarations. For an ordinary project start with `package Archive { ... }`. The namespace concept comes from KerML. |
| `private`, `protected`, `public`, `import` | Visibility controls access to a member. For an import, write the visibility explicitly. `private import ScalarValues::Integer;` brings one member into scope. `private import ScalarValues::*;` imports visible members of the namespace. |
| `alias`, `for` | `alias SampleCount for ScalarValues::Integer;` gives the referenced member another name within this namespace. |
| `view`, `view def`, `expose`, `filter` | A view can expose model elements and select which are presented. `expose archiveRack;` identifies the named element as an exposed element. |
| `viewpoint`, `viewpoint def` | A viewpoint states the expectations a view should satisfy and can frame stakeholder concerns. |
| `rendering`, `rendering def`, `render` | A rendering models how to present view content. A view or view definition can specify its rendering using `render`. |
| `metadata`, `metadata def`, `about` | A typed annotation attaches model information to elements. For a metadata definition named `Reviewed`, `@Reviewed about archiveRack;` annotates the named subject. Semantic metadata can also be applied as an extension keyword using `#`. |
| `doc`, `comment`, `locale` | `doc /* ... */` documents the owning element. `comment about Rack /* ... */` annotates the named element. A locale string can identify the language of the comment or documentation. |
| `rep`, `language` | A textual representation stores text in a named language, for example `rep language "English" /* ... */` in an appropriate element body. |
| Notes | `//` introduces a single-line note. A multiline note uses `//* ... */`. The distinct `/* ... */` form can represent a comment element in the model. |

[Packages, imports and views](09-packages-imports-and-views.md) · [Graphical notation](11-graphical-notation.md)

## Modifiers, names and symbols

| Notation | How to read it |
| --- | --- |
| `abstract`, `variation`, `variant` | An abstract definition cannot be directly instantiated. A variation declares a variation point, and variants identify its alternatives. |
| `derived`, `constant`, `ref` | A derived feature obtains its values from other model information. A constant feature is constrained against change over time. A referential usage does not impose composition. For a time-invariant attribute the language keyword is `constant`. |
| `[n]`, `[m..n]`, `[*]`, `ordered`, `nonunique` | The multiplicity constrains how many values the feature may have. The optional modifiers make ordering significant or permit repeated values. For exactly four ordered trays, write `part trays : Tray[4] ordered;`. |
| `'desk rack'`, `<'REQ-1'>`, `"ready"` | Single quotes delimit an unrestricted name, which permits spaces or reserved words. Angle brackets enclose a short name. Double quotes delimit a string literal. |
| `:`, `defined by` | Typing. In `part deskRack : Rack;`, values of the usage must conform to `Rack`. |
| `:>`, `specializes`, `subsets` | A definition specializes another definition. Between usages the same symbol can express subsetting. Read the kinds of both ends to distinguish the relationships. |
| `:>>`, `redefines` | A feature redefines an inherited feature in its specializing context. The redefined values must satisfy the inherited constraints. |
| `::>`, `references` | Reference subsetting, used by shorthand constructs that point at an existing feature. |
| `::`, `.` | `Archive::Rack` resolves a name through a namespace. `deskRack.trays` navigates a feature chain from a particular usage. |
| `~` on a port type | The conjugate of a port definition, with directed features reversed. |
| `=`, `:=`, `default` | In a feature declaration, `=` specifies a bound value, `:=` specifies an initial value, and `default` supplies a value refinable by specialization. In behavior, `assign ... := ...` describes an update. |
| `==`, `!=`, `===`, `!==` | Compare equality, inequality, sameness, or non-sameness in an expression. The `same` comparison accounts for the identity of occurrences. |
| `n [unit]`, `#(n)` | A bracket expression such as `3 [kg]` applies a measurement reference to a value when the library names resolve. `samples#(1)` selects the first element by index. |
| `@`, `@@`, `meta` | In expressions, `values @ T` tests whether any value conforms to `T`. `element @@ M` tests its metadata for metaclass `M`, and `element meta M` selects the matching metadata. In a declaration, `@` can introduce a metadata annotation. |

[Textual notation](02-textual-notation-syntax.md) · [Operators](03-keywords-and-operators.md)

## Expressions and library functions

| Term | Meaning |
| --- | --- |
| `true`, `false`, `null` | Boolean literals and the empty sequence. For an expression that may have no result, `value ?? fallback` supplies a fallback. |
| `and`, `or`, `not`, `xor`, `implies` | Boolean operators. For `a implies b`, the condition holds when `a` is false or `b` is true. |
| `istype`, `hastype`, `as` | `values istype T` checks all values for classification by `T`, including subtypes. `hastype` checks direct classification. `values as T` selects values conforming to `T`. |
| `all`, `new` | `all T` is the extent of type `T`. Constructor expressions can use `new`. The concrete result depends on the type and the evaluation context. |
| `forAll`, `exists` | Higher-order functions from `ControlFunctions`. Give the predicate a parameter and a result expression. Uppercase `A` in `forAll` matters. |
| Local values | Give an intermediate calculation a name with an attribute or feature value in a calculation body. The `let ... in ...` expression used in some other languages has no SysML production. |
| Chaining | Navigate related features with `.` in a SysML expression. KerML also defines a named `chains` relationship in its own notation. |

```sysml
package SampleInspection {
    private import ScalarValues::*;
    private import ControlFunctions::forAll;

    calc def AllNonnegative {
        in samples : Integer[0..*] ordered;
        return : Boolean;
        samples->forAll { in sample : Integer; sample >= 0 }
    }
}
```

**Try reading the result.** For samples `(0, 2, 3)`, every predicate evaluation is true. Adding `-1` makes the calculation false. With zero samples the universal condition is true. To express “at least one sample is negative,” import `ControlFunctions::exists` and use `samples->exists { in sample : Integer; sample < 0 }`. [Tagged control functions](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/sysml.library/Kernel%20Libraries/Kernel%20Function%20Library/ControlFunctions.kerml) · [KerML expressions, clause 7.4.9](https://www.omg.org/spec/KerML/1.0/PDF)
