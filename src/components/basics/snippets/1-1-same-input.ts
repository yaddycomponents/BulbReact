function addTax(price: number): number {
  return price * 1.18;
}

console.log(addTax(100)); // 118
console.log(addTax(100)); // 118: same input, same answer, every time
