// React checks the label on the box, not what's inside: oldBox === newBox
let box = ['milk'];
const oldBox = box;

// Wrong: slip an item into the same box.
box.push('bread');
console.log(box === oldBox); // true: same box, React skips the update

// Right: pack a new box.
const newBox = [...box, 'eggs'];
console.log(newBox === oldBox); // false: new box, React updates the screen
console.log(newBox);            // ['milk', 'bread', 'eggs']
