// Pure version: leave the input alone and return a new array.
function addItem(list: readonly string[], item: string): string[] {
  return [...list, item];
}

const basket = ['milk'];
const nextBasket = addItem(basket, 'bread');

console.log(basket);     // ['milk']: untouched
console.log(nextBasket); // ['milk', 'bread']: a new array
