import { useEffect, useRef } from 'react';

export type DomLogEntry =
  | { id: number; kind: 'write'; text: string }
  | { id: number; kind: 'paint'; text?: string }
  | { id: number; kind: 'step'; text: string };

interface DomWriteLogProps {
  entries: DomLogEntry[];
  emptyText?: string;
  /** Height of the scrolling list; the newest entry is kept in view. */
  maxHeight?: number;
}

/**
 * A running list of what reaches the real DOM: each write as a line of code,
 * React's own steps in grey, and a divider each time the browser paints.
 */
export function DomWriteLog({ entries, emptyText = 'No DOM updates yet', maxHeight = 260 }: DomWriteLogProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const writes = entries.filter((e) => e.kind === 'write').length;
  const paints = entries.filter((e) => e.kind === 'paint').length;

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [entries.length]);

  return (
    <div className="rounded-lg border border-gray-200 bg-white">
      <div className="flex items-center justify-between border-b border-gray-200 px-3 py-2 text-xs text-gray-600">
        <span>
          <strong className="font-semibold text-gray-900">{writes}</strong> DOM {writes === 1 ? 'write' : 'writes'}
        </span>
        <span>
          <strong className="font-semibold text-gray-900">{paints}</strong> {paints === 1 ? 'paint' : 'paints'}
        </span>
      </div>

      {entries.length === 0 ? (
        <p className="px-3 py-6 text-center text-xs text-gray-500">{emptyText}</p>
      ) : (
        <ol ref={listRef} className="nowheel nodrag overflow-y-auto px-3 py-2" style={{ maxHeight }}>
          {entries.map((entry, index) => {
            const isNewest = index === entries.length - 1;
            if (entry.kind === 'paint') {
              return (
                <li key={entry.id} className="my-1.5 flex items-center gap-2 text-[11px] font-semibold text-brand-700">
                  <span className="h-px flex-1 bg-brand-200" />
                  {entry.text ?? 'browser paints'}
                  <span className="h-px flex-1 bg-brand-200" />
                </li>
              );
            }
            if (entry.kind === 'step') {
              return (
                <li key={entry.id} className="py-0.5 text-[11px] text-gray-500">
                  {entry.text}
                </li>
              );
            }
            return (
              <li
                key={entry.id}
                className={`rounded px-1.5 py-0.5 font-mono text-[11px] transition-colors duration-700 ${
                  isNewest ? 'bg-brand-50 text-gray-900' : 'text-gray-700'
                }`}
              >
                {entry.text}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
