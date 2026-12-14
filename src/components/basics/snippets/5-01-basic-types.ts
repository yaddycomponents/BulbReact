// --- Basic types and inference ---
let age: number = 30;
let city = 'Chennai'; // TS infers: string
let isAdmin = false;  // TS infers: boolean
// city = 42;         // Error: Type 'number' is not assignable to type 'string'

console.log(age, city, isAdmin);
