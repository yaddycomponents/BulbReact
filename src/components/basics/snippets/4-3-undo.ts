// Wrong: keep rewriting one whiteboard.
const board = ['milk'];
const history = [board];

board.push('bread'); // also changes the board inside history
console.log(history); // [['milk', 'bread']]: "milk" on its own is gone


// Right: take a new snapshot each time.
const snap1 = ['milk'];
const snap2 = [...snap1, 'bread']; // a brand new copy
const snapshots = [snap1, snap2];
console.log(snapshots); // [['milk'], ['milk', 'bread']]: you can go back to snap1
