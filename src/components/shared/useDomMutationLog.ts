import { useEffect, useRef, useState, type RefObject } from 'react';
import type { DomLogEntry } from './DomWriteLog';

/** Name of the nearest element marked with data-dom-label, plus the tag if it's a child of it. */
function describeTarget(node: Node): string {
  const el = node.nodeType === Node.ELEMENT_NODE ? (node as Element) : node.parentElement;
  if (!el) return 'node';
  const labelled = el.closest<HTMLElement>('[data-dom-label]');
  const label = labelled?.dataset.domLabel ?? el.tagName.toLowerCase();
  return labelled && labelled !== el ? `${label} › ${el.tagName.toLowerCase()}` : label;
}

function describe(record: MutationRecord): string {
  const where = describeTarget(record.target);
  if (record.type === 'attributes') return `${where}: class changed`;
  const text = (record.type === 'characterData' ? record.target.textContent : (record.target as Element).textContent) ?? '';
  return `${where}: text → "${text.trim()}"`;
}

/**
 * Watches an element with a MutationObserver and logs every real DOM change
 * inside it. Changes made in the same task arrive in one callback, and the
 * browser paints after the task, so each batch is followed by a paint row.
 */
export function useDomMutationLog(ref: RefObject<HTMLElement | null>) {
  const [entries, setEntries] = useState<DomLogEntry[]>([]);
  const [lastBatchSize, setLastBatchSize] = useState<number | null>(null);
  const nextId = useRef(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new MutationObserver((records) => {
      const writes: DomLogEntry[] = records.map((record) => ({
        id: ++nextId.current,
        kind: 'write',
        text: describe(record),
      }));
      setLastBatchSize(writes.length);
      setEntries((prev) => [...prev, ...writes, { id: ++nextId.current, kind: 'paint' }]);
    });

    observer.observe(el, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  }, [ref]);

  const clear = () => {
    setEntries([]);
    setLastBatchSize(null);
  };

  return { entries, lastBatchSize, clear };
}
