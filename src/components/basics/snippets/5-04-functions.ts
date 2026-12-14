// --- Function types ---
function greet(name: string, greeting = 'Hello'): string { // default parameter
  return `${greeting}, ${name}`;
}

const square = (n: number): number => n * n;

console.log(greet('Doctor Doom'));             // 'Hello, Doctor Doom'
console.log(greet('Doctor Doom', 'Vanakkam')); // 'Vanakkam, Doctor Doom'
console.log(square(4));                        // 16
