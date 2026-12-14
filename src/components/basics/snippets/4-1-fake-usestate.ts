// Before updating the screen, React asks one question:
// "is this the same array as before?"
// This pretend setTodos does the same check.

let todos = ['milk'];
let screen = 'milk'; // what the user sees

function setTodos(next: string[]) {
  if (next === todos) {
    console.log('Same array. React skips the update.');
    return;
  }
  todos = next;
  screen = todos.join(', ');
  console.log('New array. Screen shows:', screen);
}


// Wrong: change the old array, then set it.
todos.push('bread');
setTodos(todos);                       // Same array. React skips the update.
console.log('Screen shows:', screen); // milk: bread is missing!


// Right: make a new array, then set it.
setTodos([...todos, 'eggs']);          // New array. Screen shows: milk, bread, eggs
