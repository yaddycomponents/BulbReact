// TRAP: spread only copies the top level. Objects inside are still shared.
const state = { user: { name: 'A' }, theme: 'light' };
const shallow = { ...state };
shallow.user.name = 'B';

console.log(state.user.name); // 'B': the inner object was NOT copied
