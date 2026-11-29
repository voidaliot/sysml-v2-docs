# 02 — Reading and writing textual notation

Start with an element's keyword, name, type or specialization, and body. Each element family has its own grammar. The complete productions appear in SysML Part 1, clause 8.2.2 and the companion KerML expression and lexical grammars. [Formal specification](https://www.omg.org/spec/SysML/2.0/Language/PDF) · [Tagged SysML and KerML grammars](https://github.com/Systems-Modeling/SysML-v2-Release/tree/2026-09.1/bnf)

## Names, annotations and declarations

```sysml
package 'Reading Room' {
    private import ScalarValues::String;
    part def Book {
        doc /* A physical copy in the collection. */
        attribute title : String;
    }
    // This line is a note for readers of the source.
    part shelf { part books : Book[0..*] ordered; }
    comment about shelf /* Catalog order is significant on this shelf. */
}
```

Single quotes delimit an unrestricted name such as `'Reading Room'` or `'in'`. Double quotes delimit a string value. `Book` and `book` are distinct names. An optional short name precedes the declared name, as in `requirement <'R-01'> capacity;`.

The body of `Book` owns its documentation. A bare `/* ... */` in a member position is a modeled comment. A `//` line note or `//* ... */` multiline note is lexical. Use notes when information belongs only in the source text and `doc` for descriptions you want tools to exchange.

The semicolon closes an empty declaration. A brace-delimited body can contain other declarations. A source file can declare several top-level packages. Explicit packages make names easier to reuse across files.

## Reading a feature

| Fragment | Interpretation |
|---|---|
| `part books : Book[0..*] ordered;` | Zero or more books in a defined order |
| `part copy : Book[1];` | Exactly one book in the enclosing context |
| `ref part borrower : Person[0..1];` | Optional reference to a person |
| `part def Textbook :> Book;` | Textbook specializes Book |
| `attribute redefines title = "Atlas";` | More specific value constraint on an inherited title |
| `in item submission : Manuscript;` | Input feature typed by Manuscript |

These rows illustrate declarations in a context where the referenced names exist. Multiplicity can precede or follow a typing. `ordered` and `nonunique` belong in the multiplicity part. A lower bound of zero permits absence, and an unbounded upper limit is written `*`.

## Namespaces, features and expressions

`'Reading Room'::Book` resolves a qualified name. `shelf.books` navigates to a feature of the shelf, and `shelf.books#(1)` selects the first entry when present. In a package, `private import 'Reading Room'::Book;` makes the definition available locally. `public alias Volume for 'Reading Room'::Book;` gives the same definition another visible name. See [packages and views](09-packages-imports-and-views.md).

```sysml
package ReadingLoad {
    private import ScalarValues::*;
    private import SequenceFunctions::size;
    private import ControlFunctions::forAll;

    part def ReadingList {
        attribute pageCounts : Integer[1..*] ordered nonunique;
        attribute count : Natural = size(pageCounts);
        attribute firstCount : Integer = pageCounts#(1);
        attribute label : String = if count > 1 ? "several" else "single";
        assert constraint { pageCounts->forAll { in n : Integer; n > 0 } }
    }
}
```

The `#(1)` index is one-based. The lower bound on `pageCounts` makes it meaningful here. `forAll` applies a Boolean expression to every entry. It is a library function whose spelling and visibility matter. Conditional expressions use `?` between the condition and the first result.

| Form | Meaning in context |
|---|---|
| `attribute n = 5;` | The feature's value is bound to the expression |
| `attribute n := 5;` | Initial value of a feature that may vary over time |
| `attribute n default = 5;` | Default binding that a more specific usage can replace |
| `bind a.x = b.x;` | Binding connector relating the two features' values |
| `a.x == b.x` | Equality expression |
| `assign n := n + 1;` | Assignment action updating a feature during a behavior |

## Finding a production

| What you want to express | Where to continue |
|---|---|
| Connect ports, transfer an item, allocate a logical element | [Structural modeling](05-structural-modeling.md) |
| Order actions, trigger a transition, return a calculation result | [Behavioral modeling](06-behavioral-modeling.md) |
| Give a condition a subject and assumptions | [Requirements](07-requirements-and-constraints.md) |
| Define an analysis result or a verification objective | [Cases](08-analysis-and-verification.md) |
| Configure alternative designs | [Variations](04-definition-vs-usage.md#variability-and-individuals) |
| Annotate model elements, expose them and filter a view | [Packages, metadata and views](09-packages-imports-and-views.md) |

**Try it.** Add a second `pageCounts` value equal to the first. Both entries can occur because the feature is `nonunique`. Then consider a model where the list may be empty. Which access would need a guard?
