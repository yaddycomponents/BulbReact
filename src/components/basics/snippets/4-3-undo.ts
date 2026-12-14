// Undo / history only works with copies.
const versions: string[][] = [];

let s1 = ['milk'];
versions.push(s1);
s1 = [...s1, 'bread'];
versions.push(s1);

console.log(versions); // [['milk'], ['milk', 'bread']]: old version kept, undo works

const broken: string[][] = [];
const s2 = ['milk'];
broken.push(s2);
s2.push('bread');
broken.push(s2);

console.log(broken); // [['milk', 'bread'], ['milk', 'bread']]: old version lost
