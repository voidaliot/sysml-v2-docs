# 03 — Keywords and operators

Names and keywords are case-sensitive. A library type such as `Boolean`, a function such as `forAll`, and a reserved word such as `in` resolve differently. Use single quotes for a member name that collides with a keyword. Read the version-specific `RESERVED_KEYWORD` production when implementing a lexer or naming rule. [SysML textual grammar, clause 8.2.2.1.2](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/bnf/SysML-textual-bnf.kebnf)

## Reserved words in the pinned SysML 2.1 Beta 2 grammar

<!-- The spelling below follows RESERVED_KEYWORD, in source order. -->

```text
about abstract accept action actor after alias all allocate allocation analysis and as
assert assign assume at attribute bind binding by calc case comment concern connect
connection constant constraint crosses decide def default defined dependency derived
do doc else end entry enum event exhibit exit expose false filter first flow for fork
frame from hastype if implies import in include individual inout interface istype item
join language library locale loop merge message meta metadata new nonunique not null
objective occurrence of or ordered out package parallel part perform port private
protected public redefines ref references render rendering rep require requirement
return satisfy send snapshot specializes stakeholder standard state subject subsets
succession terminate then timeslice to transition true until use variant variation
verification verify via view viewpoint when while xor
```

Both `library` and `standard` appear here. A Beta 1 correction reconciled SysML's lexical structure with its grammar. For `.kerml` files consult KerML's separate list. [Revision issue list, SYSML21-11 and KERML11-10](https://github.com/Systems-Modeling/SysML-v2-Release/releases/tag/2026-05)

## Read the declaration in context

| Family | Spelling and use |
|---|---|
| Typing and inheritance | `defined by` or `:` types a usage. `specializes` or `:>` on definitions introduces a superclassifier. |
| Feature specialization | `subsets` or `:>` limits feature values to another feature's values. `redefines` or `:>>` specializes an inherited feature. |
| Connector ends | `references` or `::>` relates an end to a feature it references. `crosses` or `=>` expresses cross-subsetting. |
| Multiplicity | `[0..*]`, `[1]`, `[2..5]`. `ordered` makes position significant and `nonunique` allows repeated values. |
| Directions | `in`, `out`, `inout` describe the direction of a feature relative to its owner. `~` in a port typing selects the conjugated definition. |
| Modifiers | `abstract` on a definition rules out direct instantiation. Its instances must belong to a concrete specialization. `variation` introduces alternatives identified by `variant`. `derived` marks a derived feature. `constant` constrains a feature's values across time. |
| Visibility and names | `private import`, `public import`, `alias … for …`. Qualified names use `::`. |
| Behavior | `first … then …` orders performances. `accept` receives an occurrence or trigger. `send` sends a payload. `entry`, `do`, `exit` give actions roles in a state. |
| Evidence and intent | `assume` introduces an assumption and `require` a required condition. `satisfy` asserts satisfaction, and `verify` identifies a requirement in a verification objective. |
| Presentation | `frame` links a viewpoint to a concern. `expose` identifies elements for a view. `filter` selects elements and `render` describes presentation. |

## Operators in expressions

| Expression | Interpretation |
|---|---|
| `book.title`, `readings#(1)` | Feature access and indexed access |
| `2 [SI::m]` | A quantity value using the metre unit |
| `a + b`, `a / b`, `a ** b` | Arithmetic operators |
| `a == b`, `a != b`, `a <= b` | Value comparisons |
| `a and b`, `a or b`, `a implies b` | Conditional logical operators |
| `a & b`, `a xor b` | Non-short-circuit logical operations for Boolean arguments |
| `if finished ? "done" else "open"` | Conditional result |
| `values->size()` | Calls a function with the receiver as its first argument, provided `size` is in scope |
| `values->exists { in v; v > 0 }` | Tests whether a value matches, using `ControlFunctions::exists` |

The same symbol can occur in different productions. For example, `@` introduces a metadata usage in a body, while `@SysML::PartUsage` can test metadata in a filter expression. A leading `#` on a declaration can introduce prefix metadata. [KerML expression grammar](https://github.com/Systems-Modeling/SysML-v2-Release/blob/2026-09.1/bnf/KerML-textual-bnf.kebnf) · [Metadata usage examples](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/sysml/src/training/39.%20Metadata)

**Try it.** Identify the distinct roles of the two equals signs in `attribute same = a == b;`. Which would you change to supply a default binding that a later specialization can replace?
