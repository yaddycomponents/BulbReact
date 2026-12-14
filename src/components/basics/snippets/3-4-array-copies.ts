// Immutable updates create a new copy.
const list = ['milk', 'bread', 'eggs'];

const added   = [...list, 'curd'];                              // add
const removed = list.filter((t) => t !== 'bread');              // remove
const edited  = list.map((t) => (t === 'eggs' ? 'paneer' : t)); // edit
const sorted  = [...list].sort();                               // copy first, then sort

console.log(added);   // ['milk', 'bread', 'eggs', 'curd']
console.log(removed); // ['milk', 'eggs']
console.log(edited);  // ['milk', 'bread', 'paneer']
console.log(sorted);  // ['bread', 'eggs', 'milk']
console.log(list);    // original unchanged
console.log(list === added); // false: added is a brand new array
