// Good pattern: keep the calculation pure, put the effect in one place.
const nextTotal = (t: number, price: number) => t + price; // pure

let cartTotal = 0;

function onAddClick(price: number) { // the one impure place, like an event handler
  cartTotal = nextTotal(cartTotal, price);
  console.log('render', cartTotal);
}

onAddClick(50); // render 50
onAddClick(25); // render 75
