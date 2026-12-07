import { useEffect, useRef, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FaLightbulb } from 'react-icons/fa';

/**
 * useRef job 2: remember a value between renders without causing a render.
 * The classic case is a timer id: only the event handlers need it, and it
 * must survive the re-renders the blinking causes.
 *
 * The checkbox swaps the ref for a plain `let` variable, which is created
 * fresh (as null) on every render, so Stop can no longer find the timer.
 */
export function RefValueNode() {
  const [isOn, setIsOn] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const [usePlainVariable, setUsePlainVariable] = useState(false);
  const [stopFailed, setStopFailed] = useState(false);

  const intervalRef = useRef<number | null>(null);
  // Deliberately broken: a plain variable is re-created as null on every render.
  let plainIntervalId: number | null = null;

  // Demo plumbing only: remembers every timer so Reset and unmount can always clean up.
  const allTimersRef = useRef<number[]>([]);

  const clearAll = () => {
    allTimersRef.current.forEach((id) => clearInterval(id));
    allTimersRef.current = [];
    intervalRef.current = null;
  };

  useEffect(() => clearAll, []);

  const start = () => {
    const id = window.setInterval(() => setIsOn((on) => !on), 400);
    allTimersRef.current.push(id);
    if (usePlainVariable) {
      // eslint-disable-next-line react-hooks/immutability -- the bug this demo shows
      plainIntervalId = id;
    } else {
      intervalRef.current = id;
    }
    setIsBlinking(true);
    setStopFailed(false);
  };

  const stop = () => {
    const id = usePlainVariable ? plainIntervalId : intervalRef.current;
    if (id === null) {
      setStopFailed(true); // the variable was reset by a re-render
    } else {
      clearInterval(id);
      intervalRef.current = null;
    }
    setIsBlinking(false);
  };

  const reset = () => {
    clearAll();
    setIsOn(false);
    setIsBlinking(false);
    setStopFailed(false);
  };

  return (
    <Card className="w-[320px] border-gray-200 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-semibold text-gray-900">2. Remember a value</CardTitle>
        <p className="text-xs text-gray-500">Survives re-renders, changing it doesn't re-render</p>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-center rounded-lg bg-gray-50 py-5">
          <FaLightbulb
            size={56}
            className={`transition-colors duration-150 ${
              isOn ? 'text-yellow-400 drop-shadow-[0_0_14px_rgba(250,204,21,0.9)]' : 'text-gray-300'
            }`}
          />
        </div>

        <div className="grid grid-cols-3 gap-2">
          <Button size="sm" onClick={start} disabled={isBlinking}>Blink</Button>
          <Button size="sm" variant="outline" onClick={stop} disabled={!isBlinking}>Stop</Button>
          <Button size="sm" variant="ghost" onClick={reset}>Reset</Button>
        </div>

        <label className="flex cursor-pointer items-start gap-2 rounded-lg border border-gray-200 p-2 text-xs text-gray-700">
          <input
            type="checkbox"
            className="mt-0.5 accent-brand-600"
            checked={usePlainVariable}
            onChange={(e) => {
              reset();
              setUsePlainVariable(e.target.checked);
            }}
          />
          <span>
            Store the timer id in a plain <code>let</code> variable instead of a ref
          </span>
        </label>

        {stopFailed && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-2 text-xs text-red-700">
            Stop didn't work. Each blink re-renders the component, which re-creates{' '}
            <code>let plainIntervalId = null</code>, so the timer id is lost. Press Reset.
          </div>
        )}

        <pre className="rounded-lg bg-gray-900 p-3 text-[10px] leading-relaxed text-gray-100">
{usePlainVariable
  ? `let intervalId = null; // ❌ new every render

intervalId = setInterval(blink, 400);
clearInterval(intervalId); // null!`
  : `const intervalRef = useRef(null); // ✅ kept

intervalRef.current = setInterval(blink, 400);
clearInterval(intervalRef.current);`}
        </pre>
      </CardContent>
    </Card>
  );
}
