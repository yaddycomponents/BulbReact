// --- Generics: write once, keep the type ---
function first<T>(items: T[]): T | undefined {
  return items[0];
}

const scores = [90, 85, 72];
const firstScore = first(scores);    // TS knows: number | undefined
const firstName = first(['a', 'b']); // TS knows: string | undefined

console.log(firstScore, firstName);
