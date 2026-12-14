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

/** Every element in a list of nodes, descendants included. */
function elementsIn(nodes: NodeList): Element[] {
  const found: Element[] = [];
  nodes.forEach((node) => {
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const el = node as Element;
    found.push(el, ...Array.from(el.querySelectorAll('*')));
  });
  return found;
}

function describe(record: MutationRecord): string {
  const where = describeTarget(record.target);
  if (record.type === 'attributes') return `${where}: class changed`;
  if (record.type === 'childList') {
    const added = elementsIn(record.addedNodes).length;
    const removed = elementsIn(record.removedNodes).length;
    if (added > 0 || removed > 0) {
      return `${where}: innerHTML replaced, ${removed} elements destroyed, ${added} created`;
    }
  }
  const text = (record.type === 'characterData' ? record.target.textContent : (record.target as Element).textContent) ?? '';
  return `${where}: text → "${text.trim()}"`;
}

/** The elements a record changed or created. A text change counts against its element. */
function touchedBy(record: MutationRecord): Element[] {
  if (record.type === 'childList') {
    const created = elementsIn(record.addedNodes);
    if (created.length > 0) return created;
  }
  const target = record.target;
  const el = target.nodeType === Node.ELEMENT_NODE ? (target as Element) : target.parentElement;
  return el ? [el] : [];
}

/** SVG parts can't show a box-shadow, so they flash their nearest HTML box instead. */
function flashBox(el: Element): HTMLElement | null {
  if (el instanceof HTMLElement) return el;
  const box = el.closest('[data-dom-label]') ?? el.parentElement;
  return box instanceof HTMLElement ? box : null;
}

/**
 * Flash an element the way DevTools' Elements panel does. Uses the Web
 * Animations API, so the flash itself writes nothing to the DOM and the
 * observer doesn't log it.
 */
function flash(box: HTMLElement) {
  if (!box.isConnected) return;
  box.animate(
    [
      { boxShadow: '0 0 0 2px rgba(127, 86, 217, 0.9)', backgroundColor: 'rgba(127, 86, 217, 0.14)' },
      { boxShadow: '0 0 0 2px rgba(127, 86, 217, 0)', backgroundColor: 'rgba(127, 86, 217, 0)' },
    ],
    { duration: 1200, easing: 'ease-out' },
  );
}

/**
 * Watches an element with a MutationObserver and logs every real DOM change
 * inside it. Changes made in the same task arrive in one callback, and the
 * browser paints after the task, so each batch is followed by a paint row.
 * Every changed or newly created element also flashes on the page.
 */
export function useDomMutationLog(ref: RefObject<HTMLElement | null>) {
  const [entries, setEntries] = useState<DomLogEntry[]>([]);
  const [lastBatchSize, setLastBatchSize] = useState<number | null>(null);
  const [lastElementsTouched, setLastElementsTouched] = useState<number | null>(null);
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

      const touched = new Set<Element>();
      records.forEach((record) => touchedBy(record).forEach((t) => touched.add(t)));
      const boxes = new Set<HTMLElement>();
      touched.forEach((t) => {
        const box = flashBox(t);
        if (box) boxes.add(box);
      });
      boxes.forEach(flash);

      setLastBatchSize(writes.length);
      setLastElementsTouched(touched.size);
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
    setLastElementsTouched(null);
  };

  return { entries, lastBatchSize, lastElementsTouched, clear };
}
