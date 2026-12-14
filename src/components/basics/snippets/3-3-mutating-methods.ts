// Mutating methods change the original.
const todos = ['milk'];
todos.push('bread');
todos[0] = 'curd';

console.log(todos); // ['curd', 'bread']
