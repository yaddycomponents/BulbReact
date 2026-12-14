// React.memo, useMemo and useEffect ask the same question: "same array or object as before?"
// A tiny fake React.memo: it only re-runs when it gets a new array or object.
function memo<P extends Record<string, unknown>>(component: (p: P) => string) {
  let lastProps: P | null = null;
  let lastOutput = '';
  return (props: P) => {
    const same = lastProps !== null &&
      Object.keys(props).every((k) => Object.is(props[k], lastProps![k]));
    if (same) return lastOutput; // skipped the render, reused old output
    lastProps = props;
    lastOutput = component(props);
    return lastOutput;
  };
}

const TodoCount = memo(({ items }: { items: string[] }) => `${items.length} todos`);

const items = ['milk'];
console.log(TodoCount({ items }));             // '1 todos'

items.push('bread');                           // mutated in place
console.log(TodoCount({ items }));             // '1 todos': STALE, there are 2

console.log(TodoCount({ items: [...items] })); // '2 todos': a new array, so it's correct
