// Objects and arrays are shared, not copied.
const a = { count: 1 };
const b = a; // b points to the SAME object, not a copy
b.count = 2;

console.log(a.count); // 2: changing b changed a
console.log(a === b); // true: a and b are the same object
