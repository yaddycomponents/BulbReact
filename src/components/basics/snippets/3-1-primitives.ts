// Primitives can't be changed in place; methods return new values.
const nick = 'doctor doom';

console.log(nick.toUpperCase()); // 'DOCTOR DOOM' (a new string)
console.log(nick);               // still 'doctor doom'
