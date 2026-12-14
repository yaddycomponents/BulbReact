import { useState, type KeyboardEvent } from "react";
import CodeMirror, { EditorView } from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { Play, RotateCcw } from "lucide-react";
import { runSnippet, type RunResult } from "./runSnippet";
import type { Snippet } from "./lessons";

// Long lines wrap instead of running off the edge on narrow screens.
const tsExtensions = [javascript({ typescript: true }), EditorView.lineWrapping];
const tsxExtensions = [javascript({ typescript: true, jsx: true }), EditorView.lineWrapping];

/** One part of a lesson: an editable snippet with its own Run button and console. */
export function CodeRunner({ snippet }: { snippet: Snippet }) {
  const [code, setCode] = useState(snippet.code);
  const [result, setResult] = useState<RunResult | null>(null);
  const [running, setRunning] = useState(false);
  const edited = code !== snippet.code;

  const run = async () => {
    setRunning(true);
    setResult(await runSnippet(code));
    setRunning(false);
  };

  const reset = () => {
    setCode(snippet.code);
    setResult(null);
  };

  // Cmd/Ctrl + Enter runs, like most online editors.
  const onKeyDownCapture = (e: KeyboardEvent) => {
    if (!snippet.readOnly && e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      e.stopPropagation();
      void run();
    }
  };

  return (
    <section
      id={`part-${snippet.id}`}
      className="scroll-mt-6 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xs"
    >
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-gray-200 px-5 py-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-gray-100 px-1.5 py-0.5 font-mono text-xs font-semibold text-gray-600">
              {snippet.id.replace("-", ".")}
            </span>
            <h3 className="text-base font-semibold text-gray-900">{snippet.title}</h3>
          </div>
          <p className="mt-1 text-sm text-gray-600">{snippet.note}</p>
        </div>

        {snippet.readOnly ? (
          <span className="shrink-0 rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">
            Reference only
          </span>
        ) : (
          <div className="flex shrink-0 items-center gap-2">
            {edited && (
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm font-semibold text-gray-700 shadow-xs transition hover:bg-gray-50"
              >
                <RotateCcw className="size-3.5" />
                Reset
              </button>
            )}
            <button
              type="button"
              onClick={run}
              disabled={running}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-1.5 text-sm font-semibold text-white shadow-xs transition hover:bg-brand-700 disabled:opacity-60"
            >
              <Play className="size-3.5" />
              {running ? "Running" : "Run"}
            </button>
          </div>
        )}
      </header>

      <div className={snippet.readOnly ? "" : "grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]"}>
        <div onKeyDownCapture={onKeyDownCapture} className="basics-editor min-w-0">
          <CodeMirror
            value={code}
            onChange={setCode}
            editable={!snippet.readOnly}
            extensions={snippet.readOnly ? tsxExtensions : tsExtensions}
            basicSetup={{ foldGutter: false, highlightActiveLine: !snippet.readOnly }}
            theme="light"
          />
        </div>

        {!snippet.readOnly && <Console result={result} running={running} />}
      </div>
    </section>
  );
}

function Console({ result, running }: { result: RunResult | null; running: boolean }) {
  return (
    <div className="flex min-h-40 min-w-0 flex-col border-t border-gray-200 bg-gray-50 lg:border-t-0 lg:border-l">
      <div className="flex items-center justify-between border-b border-gray-200 px-4 py-2 text-xs font-medium text-gray-500">
        <span>Console</span>
        {result && <span>{result.timedOut ? "stopped" : `${result.ms.toFixed(1)} ms`}</span>}
      </div>

      <div className="flex-1 overflow-x-auto font-mono text-[12.5px] leading-5" aria-live="polite">
        {!result && (
          <p className="px-4 py-3 text-gray-400">
            {running ? "Running…" : "Press Run (or Cmd/Ctrl + Enter) to see the output."}
          </p>
        )}

        {result && result.logs.length === 0 && !result.timedOut && (
          <p className="px-4 py-3 text-gray-400">Nothing was logged.</p>
        )}

        {result?.logs.map((log, i) => (
          <div
            key={i}
            className={
              "flex gap-3 border-b px-4 py-1 " +
              (log.kind === "error"
                ? "border-red-100 bg-red-50 text-red-700"
                : log.kind === "warn"
                  ? "border-amber-100 bg-amber-50 text-amber-800"
                  : "border-gray-100 text-gray-800")
            }
          >
            <span className="w-9 shrink-0 text-right text-gray-400 select-none">
              {log.line !== undefined ? `L${log.line}` : ""}
            </span>
            <span className="whitespace-pre-wrap break-words">{log.text}</span>
          </div>
        ))}

        {result?.timedOut && (
          <div className="flex gap-3 border-b border-red-100 bg-red-50 px-4 py-1 text-red-700">
            <span className="w-9 shrink-0" />
            <span>Stopped after 2 seconds. Is there an infinite loop?</span>
          </div>
        )}
      </div>
    </div>
  );
}
