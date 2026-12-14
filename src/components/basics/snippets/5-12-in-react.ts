// --- TS in React (for reference, not run) ---

type ButtonProps = {
  label: string;
  variant?: 'primary' | 'ghost';
  onClick: () => void;
};

function Button({ label, variant = 'primary', onClick }: ButtonProps) {
  return <button className={variant} onClick={onClick}>{label}</button>;
}

const [tasks, setTasks] = useState<Task[]>([]);
const [result, setResult] = useState<Result>({ state: 'loading' });
