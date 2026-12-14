// --- Narrowing: TS works out the exact type inside each branch ---
function formatId(id: number | string): string {
  if (typeof id === 'number') {
    return id.toFixed(0); // here TS knows id is a number
  }
  return id.toUpperCase(); // here TS knows id is a string
}

console.log(formatId(42));    // '42'
console.log(formatId('abc')); // 'ABC'
