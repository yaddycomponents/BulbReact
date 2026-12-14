type Task = { id: number; title: string; done: boolean };
const task: Task = { id: 1, title: 'Teach TS', done: false };

// --- Discriminated union: perfect for API / loading states ---
type Result =
  | { state: 'loading' }
  | { state: 'error'; message: string }
  | { state: 'success'; data: Task[] };

function describe(r: Result): string {
  switch (r.state) {
    case 'loading': return 'Loading…';
    case 'error':   return 'Error: ' + r.message;    // message only exists here
    case 'success': return r.data.length + ' tasks'; // data only exists here
  }
}

console.log(describe({ state: 'loading' }));
console.log(describe({ state: 'error', message: '404' }));
console.log(describe({ state: 'success', data: [task] }));
