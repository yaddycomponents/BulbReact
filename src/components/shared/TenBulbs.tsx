import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const numbers = Array.from({ length: 10 }, (_, i) => i);
const ALL_OFF = numbers.map(() => false);

const bulbClass = (on: boolean) => (on ? 'bulb on' : 'bulb');
const countText = (bulbs: boolean[]) => `${bulbs.filter(Boolean).length} of 10 on`;

/** The vanilla side: the whole box as one HTML string. */
const toHTML = (bulbs: boolean[]) =>
  bulbs
    .map((on, i) => `<button type="button" class="${bulbClass(on)}" aria-label="Flip bulb ${i + 1}"></button>`)
    .join('') + `<p>${countText(bulbs)}</p>`;

// ---------- Measuring: what really happened to each element ----------

type Status = 'created' | 'updated' | 'kept';
type Row = { before: string; after: string; status: Status };
type Snapshot = { el: Element; markup: string }[];

const markupOf = (el: Element) =>
  el.tagName === 'P' ? `<p>${el.textContent}</p>` : `<button class="${el.className}">`;

const snapshot = (box: HTMLElement): Snapshot =>
  Array.from(box.children, (el) => ({ el, markup: markupOf(el) }));

/** Same DOM node before and after? Then it was kept. A different node means it was rebuilt. */
const compare = (before: Snapshot, after: Snapshot): Row[] =>
  after.map(({ el, markup }, i) => ({
    before: before[i].markup,
    after: markup,
    status: before[i].el !== el ? 'created' : before[i].markup !== markup ? 'updated' : 'kept',
  }));

const initialRows: Row[] = [...ALL_OFF.map(() => `<button class="bulb">`), `<p>${countText(ALL_OFF)}</p>`].map(
  (markup) => ({ before: markup, after: markup, status: 'kept' }),
);

// ---------- The replay: both sides share one clock ----------

const TICK_MS = 110;
const DESCRIBE_END = 11; // ticks 1-11: write the new description, one line per tick
const DECIDE_END = 18; //   ticks 12-18: vanilla drops the old tree, React compares
const REPLAY_END = 29; //   ticks 19-29: vanilla builds 11 elements, React patches

const phaseOf = (tick: number) =>
  tick >= REPLAY_END ? 'done' : tick > DECIDE_END ? 'apply' : tick > DESCRIBE_END ? 'decide' : 'describe';

/**
 * One click, 10 bulbs, two ways to update the DOM tree: rewriting innerHTML
 * next to React. The real update happens at once; the trees below replay it slowly.
 */
export function TenBulbs() {
  const [bulbs, setBulbs] = useState<boolean[]>(ALL_OFF);
  const [rows, setRows] = useState({ vanilla: initialRows, react: initialRows });
  const [clicked, setClicked] = useState(false);
  const [tick, setTick] = useState(REPLAY_END);

  const vanillaBox = useRef<HTMLDivElement>(null);
  const reactBox = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (vanillaBox.current) vanillaBox.current.innerHTML = toHTML(ALL_OFF);
    return () => window.clearInterval(timer.current);
  }, []);

  const replay = () => {
    window.clearInterval(timer.current);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTick(REPLAY_END);
      return;
    }
    let t = 0;
    setTick(0);
    timer.current = window.setInterval(() => {
      t += 1;
      setTick(t);
      if (t >= REPLAY_END) window.clearInterval(timer.current);
    }, TICK_MS);
  };

  const update = (next: boolean[]) => {
    if (!vanillaBox.current || !reactBox.current) return;

    const vanillaBefore = snapshot(vanillaBox.current);
    vanillaBox.current.innerHTML = toHTML(next);
    const vanilla = compare(vanillaBefore, snapshot(vanillaBox.current));

    const reactBefore = snapshot(reactBox.current);
    flushSync(() => setBulbs(next)); // flushSync only so we can measure right after
    const react = compare(reactBefore, snapshot(reactBox.current));

    setRows({ vanilla, react });
    setClicked(true);
    replay();
  };

  const flip = (n: number) => update(bulbs.map((on, i) => (i === n ? !on : on)));

  // innerHTML throws away click handlers too, so vanilla listens on the box.
  const onVanillaClick = (e: MouseEvent<HTMLDivElement>) => {
    const button = (e.target as Element).closest('button');
    if (button) flip(Array.from(e.currentTarget.children).indexOf(button));
  };

  const phase = phaseOf(tick);
  const boxClass = 'ten-bulbs rounded-lg border border-gray-200 p-4';

  return (
    <Card className="space-y-5 border border-gray-200 bg-white p-6 shadow-xs">
      <div className="text-center">
        <h3 className="text-xl font-semibold text-gray-900">10 bulbs: how the DOM tree is built</h3>
        <p className="mt-1 text-sm text-gray-600">Click one bulb. Watch how much of each tree is built again.</p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button onClick={() => update(numbers.map(() => true))}>All on</Button>
        <Button onClick={() => update(ALL_OFF)} variant="outline">All off</Button>
        <Button onClick={replay} variant="outline" disabled={!clicked}>Replay</Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="min-w-0 space-y-3" aria-label="Vanilla JavaScript, 10 bulbs">
          <h4 className="font-semibold text-gray-900">Vanilla: box.innerHTML = html</h4>
          <div ref={vanillaBox} onClick={onVanillaClick} className={boxClass} />
          <Describe
            title="1. Write the whole box as one HTML string"
            lines={rows.vanilla.map((r) => `'${r.after}'`)}
            tick={tick}
          />
          <Tree
            title={phase === 'decide' ? '2. Throw the old tree away' : '2. Browser builds every element again'}
            rows={rows.vanilla}
            tick={tick}
          />
          <Totals rows={rows.vanilla} show={clicked && phase === 'done'} />
        </section>

        <section className="min-w-0 space-y-3" aria-label="React, 10 bulbs">
          <h4 className="font-semibold text-gray-900">React: setBulbs(newBulbs)</h4>
          <div ref={reactBox} className={boxClass}>
            {numbers.map((n) => (
              <button
                key={n}
                type="button"
                className={bulbClass(bulbs[n])}
                aria-label={`Flip bulb ${n + 1}`}
                onClick={() => flip(n)}
              />
            ))}
            <p>{countText(bulbs)}</p>
          </div>
          <Describe
            title={
              phase === 'describe' ? '1. Build a new tree of plain JS objects' : '1. Compare it with the last tree'
            }
            lines={rows.react.map((r) =>
              r.after.startsWith('<p>')
                ? `{ type: 'p', children: '${r.after.slice(3, -4)}' }`
                : `{ type: 'button', className: '${r.after.slice(15, -2)}' }`,
            )}
            changed={rows.react.map((r) => r.status !== 'kept')}
            tick={tick}
          />
          <Tree title="2. Change only those elements in the real DOM" rows={rows.react} tick={tick} />
          <Totals rows={rows.react} show={clicked && phase === 'done'} />
        </section>
      </div>

      <p className="mx-auto max-w-3xl text-center text-sm text-gray-600">
        The bulbs change at once; the trees replay it in slow motion. On first load both sides build the whole tree. After
        that, innerHTML builds it again on every click, while React keeps the same elements and edits the ones that differ.
        Vanilla can keep the tree too, like the single bulb above, but then you work out what changed.
      </p>
    </Card>
  );
}

const lineClass = 'flex items-center justify-between gap-2 rounded px-1.5 whitespace-nowrap transition-colors duration-200';

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white">
      <div className="border-b border-gray-200 px-3 py-2 text-xs font-medium text-gray-700">{title}</div>
      <div className="overflow-x-auto p-2 font-mono text-[11px] leading-5">{children}</div>
    </div>
  );
}

/** Step 1 on both sides: the new UI as text (vanilla) or as objects (React). */
function Describe({
  title,
  lines,
  changed,
  tick,
}: {
  title: string;
  lines: string[];
  changed?: boolean[];
  tick: number;
}) {
  const compared = changed !== undefined && tick > DESCRIBE_END;
  return (
    <Panel title={title}>
      {lines.map((line, i) => (
        <div
          key={i}
          className={`${lineClass} ${
            compared ? (changed[i] ? 'bg-brand-50 text-brand-800' : 'text-gray-400') : 'text-gray-700'
          } ${i < tick ? '' : 'invisible'}`}
        >
          <span>{line}</span>
          {compared && <span className="text-[10px]">{changed[i] ? 'different' : 'same'}</span>}
        </div>
      ))}
    </Panel>
  );
}

/** Step 2 on both sides: the real DOM, before, during and after the update. */
function Tree({ title, rows, tick }: { title: string; rows: Row[]; tick: number }) {
  const look = (row: Row, i: number) => {
    if (tick <= DESCRIBE_END) return { text: row.before, tag: '', style: 'text-gray-700' };
    if (row.status === 'created') {
      if (tick <= DECIDE_END) return { text: row.before, tag: 'removed', style: 'bg-red-50 text-red-700 line-through' };
      const built = i < tick - DECIDE_END;
      return { text: row.after, tag: 'new', style: `bg-brand-50 text-brand-800 ${built ? '' : 'invisible'}` };
    }
    if (tick <= DECIDE_END) return { text: row.before, tag: '', style: 'text-gray-700' };
    if (row.status === 'updated') return { text: row.after, tag: 'changed', style: 'bg-brand-50 text-brand-800' };
    return { text: row.after, tag: 'kept', style: 'text-gray-400' };
  };

  return (
    <Panel title={title}>
      <div className="px-1.5 text-gray-500">{'<div class="bulbs">'}</div>
      {rows.map((row, i) => {
        const { text, tag, style } = look(row, i);
        return (
          <div key={i} className={`${lineClass} ml-4 ${style}`}>
            <span>{text}</span>
            <span className="text-[10px]">{tag}</span>
          </div>
        );
      })}
      <div className="px-1.5 text-gray-500">{'</div>'}</div>
    </Panel>
  );
}

function Totals({ rows, show }: { rows: Row[]; show: boolean }) {
  const total = (status: Status) => (show ? rows.filter((r) => r.status === status).length : '–');
  return (
    <dl className="grid grid-cols-3 rounded-lg border border-gray-200 bg-gray-50 py-3 text-center">
      {(
        [
          ['Built new', 'created'],
          ['Changed', 'updated'],
          ['Kept', 'kept'],
        ] as const
      ).map(([label, status]) => (
        <div key={status} className="flex flex-col-reverse">
          <dt className="text-xs text-gray-500">{label}</dt>
          <dd className="text-2xl font-semibold text-gray-900">{total(status)}</dd>
        </div>
      ))}
    </dl>
  );
}
