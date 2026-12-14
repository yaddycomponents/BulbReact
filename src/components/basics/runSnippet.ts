import { transform } from "sucrase";

export type LogEntry = {
  kind: "log" | "warn" | "error";
  text: string;
  /** Line in the snippet that printed it, when the browser tells us. */
  line?: number;
};

export type RunResult = {
  logs: LogEntry[];
  ms: number;
  timedOut?: boolean;
};

const TIME_LIMIT_MS = 2000;

// The worker: runs one snippet with a fake console, formats every value the
// way Quokka / Node would, and works out which line each log came from.
const workerSource = `
const MAX_DEPTH = 4;

function fmt(v, depth, seen, top) {
  if (typeof v === 'string') return top ? v : "'" + v + "'";
  if (v === null) return 'null';
  if (v === undefined) return 'undefined';
  if (typeof v === 'number' || typeof v === 'boolean' || typeof v === 'bigint') return String(v);
  if (typeof v === 'symbol') return v.toString();
  if (typeof v === 'function') return '[Function' + (v.name ? ': ' + v.name : ' (anonymous)') + ']';
  if (v instanceof Error) return v.name + ': ' + v.message;
  if (v instanceof Date) return v.toISOString();
  if (seen.has(v)) return '[Circular]';
  if (depth > MAX_DEPTH) return Array.isArray(v) ? '[Array]' : '[Object]';
  seen.add(v);
  let out;
  if (Array.isArray(v)) {
    out = '[' + v.map(x => fmt(x, depth + 1, seen, false)).join(', ') + ']';
  } else if (v instanceof Map) {
    out = 'Map(' + v.size + ') { ' + [...v].map(([k, x]) => fmt(k, depth + 1, seen, false) + ' => ' + fmt(x, depth + 1, seen, false)).join(', ') + ' }';
  } else if (v instanceof Set) {
    out = 'Set(' + v.size + ') { ' + [...v].map(x => fmt(x, depth + 1, seen, false)).join(', ') + ' }';
  } else {
    const keys = Object.keys(v);
    const ident = /^[A-Za-z_$][\\w$]*$/;
    out = keys.length === 0 ? '{}' : '{ ' + keys.map(k => (ident.test(k) ? k : "'" + k + "'") + ': ' + fmt(v[k], depth + 1, seen, false)).join(', ') + ' }';
  }
  seen.delete(v);
  return out;
}

// new Function puts 2 header lines before the snippet, so subtract them.
function callerLine() {
  const stack = new Error().stack || '';
  const m = stack.match(/<anonymous>:(\\d+):\\d+/) || stack.match(/> Function:(\\d+):\\d+/);
  return m ? Number(m[1]) - 2 : undefined;
}

function print(kind, args) {
  const single = args.length === 1;
  const text = args.map(a => fmt(a, 0, new Set(), !single || typeof a !== 'string' ? true : false)).join(' ');
  self.postMessage({ type: 'log', entry: { kind, text, line: callerLine() } });
}

self.onmessage = (e) => {
  const fakeConsole = {
    log: (...a) => print('log', a),
    info: (...a) => print('log', a),
    warn: (...a) => print('warn', a),
    error: (...a) => print('error', a),
  };
  const start = performance.now();
  try {
    new Function('console', e.data.code)(fakeConsole);
  } catch (err) {
    const m = (err && err.stack || '').match(/<anonymous>:(\\d+):\\d+/);
    self.postMessage({ type: 'log', entry: {
      kind: 'error',
      text: 'Uncaught ' + (err && err.name ? err.name + ': ' + err.message : String(err)),
      line: m ? Number(m[1]) - 2 : undefined,
    }});
  }
  self.postMessage({ type: 'done', ms: performance.now() - start });
};
`;

let workerUrl: string | null = null;
const getWorkerUrl = () =>
  (workerUrl ??= URL.createObjectURL(new Blob([workerSource], { type: "text/javascript" })));

/** Strips TypeScript types (no type checking) and runs the snippet in a fresh worker. */
export function runSnippet(source: string): Promise<RunResult> {
  let js: string;
  try {
    js = transform(source, { transforms: ["typescript"], disableESTransforms: true }).code;
  } catch (err) {
    const e = err as Error & { loc?: { line: number } };
    return Promise.resolve({
      logs: [{ kind: "error", text: `SyntaxError: ${e.message}`, line: e.loc?.line }],
      ms: 0,
    });
  }

  return new Promise((resolve) => {
    const worker = new Worker(getWorkerUrl());
    const logs: LogEntry[] = [];

    const timer = setTimeout(() => {
      worker.terminate();
      resolve({ logs, ms: TIME_LIMIT_MS, timedOut: true });
    }, TIME_LIMIT_MS);

    worker.onmessage = (e: MessageEvent) => {
      if (e.data.type === "log") {
        logs.push(e.data.entry);
      } else if (e.data.type === "done") {
        clearTimeout(timer);
        worker.terminate();
        resolve({ logs, ms: e.data.ms });
      }
    };

    worker.postMessage({ code: js });
  });
}
