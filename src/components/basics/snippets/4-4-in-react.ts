// In real React (for reference, not run):

const [todos, setTodos] = useState<Todo[]>([]);

// Wrong
todos.push(x); setTodos(todos);            // no re-render

// Right
setTodos(prev => [...prev, newTodo]);                                     // add
setTodos(prev => prev.filter(t => t.id !== id));                          // remove
setTodos(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t)); // toggle

// Side effects go in event handlers or useEffect, never in render:
useEffect(() => { document.title = `${todos.length} todos`; }, [todos]);
