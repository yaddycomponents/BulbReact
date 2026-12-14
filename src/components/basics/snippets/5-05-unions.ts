// --- Union and literal types ---
type Status = 'todo' | 'doing' | 'done'; // only these 3 strings are allowed
let status: Status = 'todo';
// status = 'finished'; // Error: not one of the allowed values

type Id = number | string; // either one
const id1: Id = 10;
const id2: Id = 'abc';

console.log(status, id1, id2);
