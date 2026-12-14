let total = 0;

function addToTotal(price: number): number {
  total += price; // changes an outside variable
  return total;
}

console.log(addToTotal(100)); // 100
console.log(addToTotal(100)); // 200: same input, different output, so it's impure
