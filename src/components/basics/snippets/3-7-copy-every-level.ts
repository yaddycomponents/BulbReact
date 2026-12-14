// FIX: copy every level you change.
const state2 = { user: { name: 'A' }, theme: 'light' };
const deep = { ...state2, user: { ...state2.user, name: 'B' } };

console.log(state2.user.name); // 'A': original safe
console.log(deep.user.name);   // 'B'


// Full deep copy when you really need one:
const cloned = structuredClone(state2);

console.log(cloned.user === state2.user); // false: every level copied
