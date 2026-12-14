type Task = { id: number; title: string; done: boolean; dueDate?: string };
type Status = 'todo' | 'doing' | 'done';
const task: Task = { id: 1, title: 'Teach TS', done: false };

// --- Utility types: build new types from existing ones ---
type TaskDraft   = Omit<Task, 'id'>;           // everything except id
type TaskUpdate  = Partial<Task>;              // every field optional
type TaskPreview = Pick<Task, 'id' | 'title'>; // only these fields
type FrozenTask  = Readonly<Task>;             // nothing can be changed
type ByStatus    = Record<Status, Task[]>;     // an object with a key per status

const draft: TaskDraft = { title: 'New', done: false };
const patch: TaskUpdate = { done: true };
const preview: TaskPreview = { id: 1, title: 'Teach TS' };
const frozen: FrozenTask = task;
const board: ByStatus = { todo: [task], doing: [], done: [] };

console.log(draft, patch, preview, frozen.title, board.todo.length);
