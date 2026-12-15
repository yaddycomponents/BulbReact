import { useEffect, useRef, useState } from 'react';
import { FaLightbulb } from 'react-icons/fa';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { DomWriteLog } from './DomWriteLog';
import { useDomMutationLog } from './useDomMutationLog';

const COUNT = 10;
const STEP_MS = 250;
const numbers = Array.from({ length: COUNT }, (_, i) => i);

const bulbClass = (on: boolean) => (on ? 'text-yellow-400' : 'text-gray-300');
const countText = (lit: number) => `${lit} of ${COUNT} on`;

const vanillaCode = `function setAll(on) {
  bulbs.forEach(bulb => {
    bulb.className = on ? 'on' : 'off'
  })
  count.textContent = on ? '10 of 10 on' : '0 of 10 on'
}`;

const reactCode = `function setAll(on) {
  setBulbs(bulbs.map(() => on))
}

// the count is worked out from the same state
const lit = bulbs.filter(on => on).length`;

/**
 * One switch, 10 bulbs, twice: a hand-written DOM loop next to React state.
 * Both sides are watched with a MutationObserver, so the counts are real.
 */
export function TenBulbs() {
  const [bulbs, setBulbs] = useState<boolean[]>(() => numbers.map(() => false));
  const [slow, setSlow] = useState(false);
  const [running, setRunning] = useState(false);

  const vanillaRef = useRef<HTMLDivElement>(null);
  const reactRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | undefined>(undefined);
  const vanillaLog = useDomMutationLog(vanillaRef);
  const reactLog = useDomMutationLog(reactRef);

  useEffect(() => () => window.clearInterval(timerRef.current), []);

  // ---- Vanilla: find the elements and write to each one by hand ----
  const vanillaBulbs = () =>
    Array.from(vanillaRef.current?.querySelectorAll<HTMLElement>('[data-bulb]') ?? []);

  const writeVanillaCount = () => {
    const count = vanillaRef.current?.querySelector('[data-count]');
    const lit = vanillaBulbs().filter((el) => el.classList.contains('text-yellow-400')).length;
    if (count) count.textContent = countText(lit);
  };

  const vanillaSetAll = (on: boolean) => {
    const all = vanillaBulbs();
    if (!slow) {
      all.forEach((el) => {
        el.className = bulbClass(on);
      });
      writeVanillaCount();
      return;
    }

    let i = 0;
    setRunning(true);
    timerRef.current = window.setInterval(() => {
      all[i].className = bulbClass(on);
      i += 1;
      if (i === all.length) {
        window.clearInterval(timerRef.current);
        writeVanillaCount();
        setRunning(false);
      }
    }, STEP_MS);
  };

  const vanillaFlip = (n: number) => {
    const el = vanillaBulbs()[n];
    el.className = bulbClass(!el.classList.contains('text-yellow-400'));
    writeVanillaCount();
  };

  // ---- The shared switch drives both sides ----
  const setAll = (on: boolean) => {
    vanillaLog.clear();
    reactLog.clear();
    vanillaSetAll(on);
    setBulbs(bulbs.map(() => on)); // React: one line
  };

  const flip = (n: number) => {
    vanillaLog.clear();
    reactLog.clear();
    vanillaFlip(n);
    setBulbs(bulbs.map((on, i) => (i === n ? !on : on)));
  };

  const lit = bulbs.filter(Boolean).length;

  // className is a plain prop: constant on the vanilla side (React never touches
  // it again), computed from state on the React side.
  const bulbRow = (classFor: (n: number) => string) => (
    <div className="grid grid-cols-5 gap-2">
      {numbers.map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => flip(n)}
          disabled={running}
          aria-label={`Flip bulb ${n + 1}`}
          className="flex justify-center rounded-lg py-2 hover:bg-gray-50"
        >
          <span data-bulb data-dom-label={`bulb ${n + 1}`} className={classFor(n)}>
            <FaLightbulb size={32} />
          </span>
        </button>
      ))}
    </div>
  );

  return (
    <Card className="space-y-5 border border-gray-200 bg-white p-6 shadow-xs">
      <div className="text-center">
        <h3 className="text-xl font-semibold text-gray-900">Now with 10 bulbs</h3>
        <p className="mt-1 text-sm text-gray-600">
          One switch drives both sides. Light 3 bulbs by clicking them, then press All on and compare the writes.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button onClick={() => setAll(true)} disabled={running}>All on</Button>
        <Button onClick={() => setAll(false)} disabled={running} variant="outline">All off</Button>
        <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-700">
          <input type="checkbox" checked={slow} disabled={running} onChange={(e) => setSlow(e.target.checked)} />
          Slow the vanilla loop down
        </label>
      </div>
      {slow && (
        <p className="text-center text-xs text-gray-500">
          Slowed on purpose, so you can see each line of the loop. Normally the whole loop finishes before the browser
          paints, so the bulbs light together on both sides.
        </p>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <section className="min-w-0 space-y-3" aria-label="Vanilla JavaScript, 10 bulbs">
          <h4 className="font-semibold text-gray-900">Vanilla: you update each bulb</h4>
          <div ref={vanillaRef} className="rounded-lg border border-gray-200 p-4">
            {bulbRow(() => bulbClass(false))}
            <p data-count data-dom-label="count" className="mt-3 text-center text-sm font-semibold text-gray-600">
              {countText(0)}
            </p>
          </div>
          <pre className="overflow-x-auto rounded-lg bg-gray-50 p-3 text-xs leading-5 text-gray-800">{vanillaCode}</pre>
          <DomWriteLog entries={vanillaLog.entries} maxHeight={180} emptyText="Press All on to see each write" />
        </section>

        <section className="min-w-0 space-y-3" aria-label="React, 10 bulbs">
          <h4 className="font-semibold text-gray-900">React: you update the array</h4>
          <div ref={reactRef} className="rounded-lg border border-gray-200 p-4">
            {bulbRow((n) => bulbClass(bulbs[n]))}
            <p data-dom-label="count" className="mt-3 text-center text-sm font-semibold text-gray-600">
              {countText(lit)}
            </p>
          </div>
          <pre className="overflow-x-auto rounded-lg bg-gray-50 p-3 text-xs leading-5 text-gray-800">{reactCode}</pre>
          <DomWriteLog entries={reactLog.entries} maxHeight={180} emptyText="Press All on to see React's writes" />
        </section>
      </div>

      <p className="text-center text-sm text-gray-600">
        From all off, both sides make the same writes. With some bulbs already lit, this loop still writes all 10, while
        React writes only the ones that changed. You could add that check to the loop yourself; React does it for you.
      </p>
    </Card>
  );
}
