// "Before React" lessons. Each snippet is its own file in ./snippets, loaded
// as plain text and run on its own in the browser (see runSnippet.ts).
// The snippets repeat names on purpose (each one stands alone), so the folder
// is excluded in tsconfig.app.json and eslint.config.js.

const files = import.meta.glob<string>("./snippets/*.ts", {
  query: "?raw",
  import: "default",
  eager: true,
});

const code = (name: string) => {
  const source = files[`./snippets/${name}.ts`];
  if (source === undefined) throw new Error(`Missing snippet: ${name}`);
  return source;
};

export type Snippet = {
  id: string;
  title: string;
  note: string;
  code: string;
  /** Reference code that isn't meant to run here (it needs React). */
  readOnly?: boolean;
};

export type Lesson = {
  id: string;
  number: number;
  title: string;
  summary: string;
  snippets: Snippet[];
  /** One line shown after the last part, pointing to what comes next. */
  outro?: string;
};

export const lessons: Lesson[] = [
  {
    id: "pure",
    number: 1,
    title: "Pure functions",
    summary: "Same input, same output, and nothing outside is touched.",
    snippets: [
      {
        id: "1-1",
        title: "Same input, same answer",
        note: "Run it twice: addTax(100) is always 118. Nothing outside the function is read or changed.",
        code: code("1-1-same-input"),
      },
      {
        id: "1-2",
        title: "Arrow functions can be pure too",
        note: "The result depends only on the arguments.",
        code: code("1-2-arrow"),
      },
    ],
  },
  {
    id: "side-effects",
    number: 2,
    title: "Side effects",
    summary: "The function reads or changes something outside itself.",
    snippets: [
      {
        id: "2-1",
        title: "Changing an outside variable",
        note: "Same input, different output. That's the sign of an impure function.",
        code: code("2-1-outside-variable"),
      },
      {
        id: "2-2",
        title: "Hidden side effects",
        note: "Time and randomness come from outside the function. Press Run a few times and watch the numbers change.",
        code: code("2-2-hidden"),
      },
      {
        id: "2-3",
        title: "Mutating an argument",
        note: "The caller's array changes underneath them.",
        code: code("2-3-mutate-argument"),
      },
      {
        id: "2-4",
        title: "The pure version",
        note: "Leave the input alone and return a new array.",
        code: code("2-4-pure-version"),
      },
      {
        id: "2-5",
        title: "Pure calculation, one impure place",
        note: "Keep the maths pure and put the effect in one spot, like an event handler.",
        code: code("2-5-one-impure-place"),
      },
    ],
  },
  {
    id: "mutability",
    number: 3,
    title: "Mutable vs immutable",
    summary: "Numbers and strings are copied. Objects and arrays are shared: two names can point at the same one.",
    snippets: [
      {
        id: "3-1",
        title: "Primitives can't change in place",
        note: "String methods return a new string. Same as String in Java and str in Python: strings never change in place.",
        code: code("3-1-primitives"),
      },
      {
        id: "3-2",
        title: "Objects are held by reference",
        note: "Same as Java and Python: b = a copies the reference, not the object. a and b are one object with two names.",
        code: code("3-2-reference"),
      },
      {
        id: "3-3",
        title: "Mutating methods change the original",
        note: "push and index assignment edit the array itself.",
        code: code("3-3-mutating-methods"),
      },
      {
        id: "3-4",
        title: "Immutable array updates",
        note: "Add, remove, edit and sort without touching the original.",
        code: code("3-4-array-copies"),
      },
      {
        id: "3-5",
        title: "Immutable object updates",
        note: "Spread the old object, then override what changes.",
        code: code("3-5-object-copies"),
      },
      {
        id: "3-6",
        title: "Trap: spread is shallow",
        note: "{ ...obj } is like Python's copy.copy(): only the top level is copied, so the inner object is still shared.",
        code: code("3-6-shallow-trap"),
      },
      {
        id: "3-7",
        title: "Fix: copy every level you change",
        note: "Or use structuredClone when you really need a full deep copy. It's JavaScript's copy.deepcopy().",
        code: code("3-7-copy-every-level"),
      },
    ],
  },
  {
    id: "why-immutability",
    number: 4,
    title: "Why React needs immutability",
    summary: "React only updates the screen when you give it a new array or object. Change the old one and React thinks nothing happened.",
    outro: "In the next module you'll use this exact [...items, newItem] trick with useState to update the screen.",
    snippets: [
      {
        id: "4-1",
        title: "How React decides to update",
        note: "Like a delivery driver who checks the tracking number on the box, not what's inside. Slip an item into the old box and the number is the same, so nothing happens. A new box gets a new number. In Java terms: == on objects, not .equals().",
        code: code("4-1-fake-usestate"),
      },
      {
        id: "4-2",
        title: "React.memo checks the label too",
        note: "React.memo is a lazy assistant: hand back the same sheet of paper and they reuse the old count. Scribble on the old sheet and the answer is wrong; a fresh sheet gets recounted.",
        code: code("4-2-memo"),
      },
      {
        id: "4-3",
        title: "Undo only works with copies",
        note: "Undo needs old photos. Keep rewriting one whiteboard and your history only shows the latest. A new board for each change keeps every snapshot.",
        code: code("4-3-undo"),
      },
    ],
  },
  {
    id: "typescript",
    number: 5,
    title: "TypeScript basics",
    summary: "Types are checked while you type and erased when the code runs.",
    snippets: [
      {
        id: "5-1",
        title: "Basic types and inference",
        note: "Uncomment city = 42 and run it: it still runs. The runner strips the types without checking them; your editor's TypeScript would catch the error.",
        code: code("5-01-basic-types"),
      },
      {
        id: "5-2",
        title: "Arrays and tuples",
        note: "A tuple has a fixed length and order.",
        code: code("5-02-arrays-tuples"),
      },
      {
        id: "5-3",
        title: "Objects: type alias and interface",
        note: "Like a Java interface or a Python TypedDict, but only checked while you write code. Optional fields use ?, read-only fields use readonly.",
        code: code("5-03-objects"),
      },
      {
        id: "5-4",
        title: "Function types",
        note: "Typed parameters, a default value and a return type.",
        code: code("5-04-functions"),
      },
      {
        id: "5-5",
        title: "Union and literal types",
        note: "Like Python's Union[int, str] and Literal['todo', 'doing', 'done']: only the listed types or values are allowed.",
        code: code("5-05-unions"),
      },
      {
        id: "5-6",
        title: "Narrowing",
        note: "Inside each branch TypeScript knows the exact type.",
        code: code("5-06-narrowing"),
      },
      {
        id: "5-7",
        title: "Discriminated unions",
        note: "Perfect for loading, error and success states.",
        code: code("5-07-discriminated"),
      },
      {
        id: "5-8",
        title: "Generics",
        note: "Same idea as Java's List<T>: write it once, and it keeps whatever type you give it.",
        code: code("5-08-generics"),
      },
      {
        id: "5-9",
        title: "Utility types",
        note: "Build new types from existing ones.",
        code: code("5-09-utility"),
      },
      {
        id: "5-10",
        title: "any vs unknown",
        note: "any switches checking off; unknown makes you check first.",
        code: code("5-10-any-unknown"),
      },
      {
        id: "5-11",
        title: "as const",
        note: "Like a Java enum or final constants: the values are fixed, and TypeScript knows exactly which ones are allowed.",
        code: code("5-11-as-const"),
      },
      {
        id: "5-12",
        title: "TypeScript in React",
        note: "For reference. This needs React, so it doesn't run here.",
        code: code("5-12-in-react"),
        readOnly: true,
      },
    ],
  },
];
