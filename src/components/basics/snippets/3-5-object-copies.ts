// Same for objects.
const user = { name: 'Doctor Doom', city: 'Chennai' };
const moved = { ...user, city: 'Madurai' };

console.log(moved);          // { name: 'Doctor Doom', city: 'Madurai' }
console.log(user.city);      // 'Chennai': original unchanged
console.log(user === moved); // false
