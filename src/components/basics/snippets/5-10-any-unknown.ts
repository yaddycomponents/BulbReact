// --- any vs unknown ---
let risky: any = 'hello';
try {
  risky.foo.bar; // TS says nothing, but this crashes at runtime. Avoid any.
} catch (e) {
  console.log('crashed:', (e as Error).message);
}

let safe: unknown = JSON.parse('{"name":"Doctor Doom"}');
// safe.name;   // Error: TS forces you to check first
if (typeof safe === 'object' && safe !== null && 'name' in safe) {
  console.log((safe as { name: string }).name); // 'Doctor Doom'
}
