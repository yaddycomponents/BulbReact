// Hidden side effects: these depend on the outside world.
const stamp = () => Date.now();
const roll = () => Math.floor(Math.random() * 6) + 1;

console.log(stamp()); // changes on every run
console.log(roll());  // you can't predict it
console.log(roll());  // different again
