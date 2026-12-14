// --- Objects: type alias and interface ---
type Task = {
  id: number;
  title: string;
  done: boolean;
  dueDate?: string; // optional: may be missing
};

interface Person {
  name: string;
  readonly id: number; // can't be changed after creation
}

const task: Task = { id: 1, title: 'Teach TS', done: false };
const me: Person = { name: 'Doctor Doom', id: 7 };
// me.id = 8;         // Error: Cannot assign to 'id' because it is a read-only property

console.log(task, me);
