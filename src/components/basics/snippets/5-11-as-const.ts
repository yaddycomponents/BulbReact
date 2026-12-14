// --- as const: freeze values and keep their exact literal types ---
const COLORS = ['primary', 'danger', 'success'] as const;
type Color = (typeof COLORS)[number]; // 'primary' | 'danger' | 'success'

const c: Color = 'danger';
console.log(c, COLORS);
