import { useState, useCallback, useRef, type MouseEvent, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FaLightbulb, FaBolt, FaCode, FaReact } from 'react-icons/fa';
import { DomWriteLog } from '../shared/DomWriteLog';
import { useDomMutationLog } from '../shared/useDomMutationLog';

type VanillaMode = 'innerHTML' | 'byHand';

// The same markup on both sides, so the DOM work can be compared node for node.
const ROOMS = ['Kitchen', 'Bedroom', 'Hallway', 'Garage'];

const BULB_PATH =
  'M96.06 454.35c.01 6.29 1.87 12.45 5.36 17.69l17.09 25.69a31.99 31.99 0 0 0 26.64 14.28h61.71a31.99 31.99 0 0 0 26.64-14.28l17.09-25.69a31.989 31.989 0 0 0 5.36-17.69l.04-38.35H96.01l.05 38.35zM0 176c0 44.37 16.45 84.85 43.56 115.78 16.52 18.85 42.36 58.23 52.21 91.45.04.26.07.52.11.78h160.24c.04-.26.07-.51.11-.78 9.85-33.22 35.69-72.6 52.21-91.45C335.55 260.85 352 220.37 352 176 352 78.61 272.91-.3 175.45 0 73.44.31 0 82.97 0 176zm176-80c-44.11 0-80 35.89-80 80 0 8.84-7.16 16-16 16s-16-7.16-16-16c0-61.76 50.24-112 112-112 8.84 0 16 7.16 16 16s-7.16 16-16 16z';

// Class strings for each state, so every update is one assignment.
const bulbClass = (on: boolean) => `flex justify-center mb-4 rounded-lg transition-colors ${on ? 'text-yellow-400' : 'text-gray-300'}`;
const buttonClass = (on: boolean) =>
  `w-full px-6 py-3 text-lg font-semibold rounded-lg transition-all shadow-md ${
    on ? 'bg-brand-600 text-white' : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
  }`;
const statusClass = 'text-center text-gray-600 mt-3 font-semibold rounded';
const noteClass = 'mt-3 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400';
const roomsClass = 'mt-4 divide-y divide-gray-100 rounded-lg border border-gray-200 text-sm';
const roomClass = 'flex justify-between px-3 py-1.5 text-gray-600';

/** The whole vanilla card as an HTML string: what `render(state)` returns. */
const vanillaTemplate = (on: boolean) =>
  `<div data-dom-label="bulb" class="${bulbClass(on)}"><svg viewBox="0 0 352 512" width="80" height="80" fill="currentColor"><path d="${BULB_PATH}"></path></svg></div>` +
  `<button type="button" data-dom-label="button" class="${buttonClass(on)}">${on ? 'ON' : 'OFF'}</button>` +
  `<p data-dom-label="status" class="${statusClass}">Status: ${on ? 'ON' : 'OFF'}</p>` +
  `<input data-dom-label="note" class="${noteClass}" placeholder="Type a note, then click the button" />` +
  `<ul data-dom-label="rooms" class="${roomsClass}">` +
  ROOMS.map((room) => `<li class="${roomClass}"><span>${room}</span><span>off</span></li>`).join('') +
  `</ul>`;

export function ComparisonFlow() {
  const [reactLightOn, setReactLightOn] = useState(false);

  const [vanillaClicks, setVanillaClicks] = useState(0);
  const [reactClicks, setReactClicks] = useState(0);

  // How the vanilla side updates the page: rebuild everything, or patch by hand.
  const [vanillaMode, setVanillaMode] = useState<VanillaMode>('innerHTML');
  // Simulates the classic vanilla bug: one element is left out of the update code.
  const [forgetStatus, setForgetStatus] = useState(false);

  const [isAnimating, setIsAnimating] = useState(false);

  // The vanilla app's own state: a plain variable, as it would be without React.
  const vanillaOnRef = useRef(false);

  // Each side is watched with a MutationObserver, so the logs show the real
  // DOM writes, and every element that changes flashes on the page.
  const vanillaWatchRef = useRef<HTMLDivElement | null>(null);
  const reactWatchRef = useRef<HTMLDivElement>(null);
  const vanillaLog = useDomMutationLog(vanillaWatchRef);
  const reactLog = useDomMutationLog(reactWatchRef);

  // React renders the vanilla container empty and never touches its children.
  // Its first contents are written here, before the observer starts.
  const mountVanilla = useCallback((node: HTMLDivElement | null) => {
    vanillaWatchRef.current = node;
    if (node && !node.firstChild) node.innerHTML = vanillaTemplate(vanillaOnRef.current);
  }, []);

  const vanillaClick = useCallback(() => {
    const app = vanillaWatchRef.current;
    if (!app) return;
    const on = !vanillaOnRef.current;
    vanillaOnRef.current = on;

    if (vanillaMode === 'innerHTML') {
      // One line, like React: describe the whole card from state.
      // The browser throws away every element inside and builds new ones.
      app.innerHTML = vanillaTemplate(on);
    } else {
      // Only the writes that are needed, one per thing that changes.
      const bulb = app.querySelector<HTMLElement>('[data-dom-label="bulb"]')!;
      const button = app.querySelector<HTMLElement>('[data-dom-label="button"]')!;
      const status = app.querySelector<HTMLElement>('[data-dom-label="status"]')!;
      bulb.className = bulbClass(on);                        // write 1
      button.textContent = on ? 'ON' : 'OFF';                // write 2
      button.className = buttonClass(on);                    // write 3
      if (!forgetStatus) {
        status.textContent = `Status: ${on ? 'ON' : 'OFF'}`; // write 4 (easy to forget!)
      }
    }
    setVanillaClicks((prev) => prev + 1);
  }, [vanillaMode, forgetStatus]);

  // Clicks on the vanilla button bubble up to its container.
  const handleVanillaContainerClick = (e: MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) vanillaClick();
  };

  const resetVanilla = () => {
    const app = vanillaWatchRef.current;
    if (!app) return;
    vanillaOnRef.current = false;
    app.innerHTML = vanillaTemplate(false);
    // The observer reports the reset after this task; clear the log once it has.
    setTimeout(vanillaLog.clear, 0);
  };

  const handleReactUpdate = useCallback(() => {
    // One line. React works out which DOM nodes to change.
    setReactLightOn((prev) => !prev);
    setReactClicks((prev) => prev + 1);
  }, []);

  const handleBothUpdate = () => {
    setIsAnimating(true);
    setTimeout(() => {
      vanillaClick();
      handleReactUpdate();
    }, 100);
    setTimeout(() => setIsAnimating(false), 1000);
  };

  const rebuilds = vanillaMode === 'innerHTML';

  return (
    <div className="w-full h-full p-8 bg-gray-50 overflow-auto">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* What each approach asks of you */}
        <Card className="p-6 bg-white shadow-xs border border-gray-200">
          <div className="grid grid-cols-3 gap-6">
            <Stat
              title="Lines that update the UI"
              vanilla={rebuilds ? 1 : 4}
              react={1}
              note={rebuilds ? 'Both: one line that describes the whole card' : 'Vanilla: one per element. React: one setState'}
            />
            <Stat
              title="Elements you must remember"
              vanilla={rebuilds ? 0 : 3}
              react={0}
              note={rebuilds ? 'Neither: both rebuild the description from state' : 'Bulb, button and status text'}
            />
            <Stat
              title="Elements changed on last click"
              vanilla={vanillaLog.lastElementsTouched ?? '–'}
              react={reactLog.lastElementsTouched ?? '–'}
              note={
                rebuilds
                  ? 'Measured live. innerHTML rebuilds the whole card; React only touches what changed'
                  : 'Measured live. Careful hand-written code does the same DOM work as React'
              }
            />
          </div>
        </Card>

        {/* Where to look */}
        <div className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-600">
          <strong className="font-semibold text-gray-900">See it in DevTools:</strong> open the Elements panel, expand{' '}
          <code className="rounded bg-gray-100 px-1 font-mono text-xs text-gray-900">#vanilla-app</code> and{' '}
          <code className="rounded bg-gray-100 px-1 font-mono text-xs text-gray-900">#react-app</code>, then click. Chrome
          flashes every node it changes, the same nodes that flash on the page here.
        </div>

        {/* Master Control */}
        <div className="flex justify-center">
          <Button
            onClick={handleBothUpdate}
            disabled={isAnimating}
            size="lg"
            className="bg-brand-600 text-white text-lg px-8 py-6 shadow-sm hover:shadow-sm transition-all"
          >
            <FaBolt className="mr-2" />
            {isAnimating ? 'Updating Both...' : 'Update Both Simultaneously'}
          </Button>
        </div>

        {/* Split Comparison View */}
        <div className="grid grid-cols-2 gap-8">

          {/* Vanilla JS Side */}
          <Card className="p-6 border border-gray-200 bg-gray-50 shadow-sm">
            <div className="space-y-4">
              <div className="text-center space-y-2 pb-4 border-b-2 border-gray-200">
                <div className="flex items-center justify-center gap-2">
                  <FaCode className="text-gray-600 text-2xl" />
                  <h2 className="text-2xl font-semibold text-gray-900">Vanilla JavaScript</h2>
                </div>
                <p className="text-sm text-gray-600">Manual DOM Manipulation</p>
              </div>

              {/* Mode switch */}
              <div className="grid grid-cols-2 gap-1 rounded-lg border border-gray-200 bg-gray-100 p-1 text-sm">
                {([
                  ['innerHTML', 'Re-render with innerHTML'],
                  ['byHand', 'Update by hand'],
                ] as const).map(([mode, label]) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => {
                      setVanillaMode(mode);
                      setForgetStatus(false);
                      resetVanilla();
                    }}
                    className={`rounded-md px-3 py-1.5 font-semibold transition-colors ${
                      vanillaMode === mode ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {/* Flow Visualization */}
              <div className="bg-white p-4 rounded-lg border border-gray-200 space-y-2">
                <div className="text-xs font-semibold text-gray-900 mb-3">Execution Flow:</div>
                {rebuilds ? (
                  <div className="space-y-2 text-xs">
                    <FlowStep n={1}><code className="text-gray-900">state.on = !state.on</code></FlowStep>
                    <FlowStep n={2}><code className="text-gray-900">app.innerHTML = render(state)</code></FlowStep>
                    <FlowStep n={3}>
                      <div>
                        <span className="text-gray-900">Browser destroys every element in the card</span>
                        <div className="text-gray-500">and parses the string into brand-new ones</div>
                      </div>
                    </FlowStep>
                    <div className="text-center text-gray-600 font-semibold mt-2">
                      Easy to write, but the rooms list is rebuilt too, and your typed note is lost
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 text-xs">
                    <FlowStep n={1}>
                      <div>
                        <code className="text-gray-900">document.querySelector('.bulb')</code>
                        <div className="text-gray-500">find the element (a read, not an update)</div>
                      </div>
                    </FlowStep>
                    <FlowStep n={2}><code className="text-gray-900">bulb.className = 'on'</code></FlowStep>
                    <FlowStep n={3}><code className="text-gray-900">button.textContent = 'ON'</code></FlowStep>
                    <FlowStep n={4}><code className="text-gray-900">button.className = 'active'</code></FlowStep>
                    <FlowStep n={5} struck={forgetStatus}>
                      <code className={forgetStatus ? '' : 'text-gray-900'}>status.textContent = 'ON'</code>
                    </FlowStep>
                    <div className="text-center text-gray-600 font-semibold mt-2">
                      Only what changed is touched, but you list every update yourself
                    </div>
                  </div>
                )}
              </div>

              {/* Interactive card: plain DOM, written by vanillaTemplate and vanillaClick */}
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <div
                  id="vanilla-app"
                  data-dom-label="vanilla-app"
                  ref={mountVanilla}
                  onClick={handleVanillaContainerClick}
                  className="rounded-lg"
                />

                <div className="mt-4 space-y-2">
                  <Badge variant="outline" className="text-sm w-full justify-center py-2 border-gray-200">
                    Clicks: {vanillaClicks}
                  </Badge>
                  {!rebuilds && (
                    <label className="flex items-start gap-2 text-xs text-gray-900 bg-gray-50 p-3 rounded-lg cursor-pointer">
                      <input
                        type="checkbox"
                        className="mt-0.5"
                        checked={forgetStatus}
                        onChange={(e) => {
                          setForgetStatus(e.target.checked);
                          resetVanilla();
                        }}
                      />
                      <span>
                        <strong>Forget one element:</strong> leave the status line out of the update code.
                        Click the button and watch the status go stale.
                      </span>
                    </label>
                  )}
                </div>

                <div className="mt-4">
                  <div className="mb-2 text-xs font-semibold text-gray-900">DOM updates, measured</div>
                  <DomWriteLog entries={vanillaLog.entries} maxHeight={200} emptyText="Click the button to see each DOM write" />
                </div>
              </div>
            </div>
          </Card>

          {/* React Side */}
          <Card className="p-6 border border-gray-200 bg-gray-50 shadow-sm">
            <div className="space-y-4">
              <div className="text-center space-y-2 pb-4 border-b-2 border-gray-200">
                <div className="flex items-center justify-center gap-2">
                  <FaReact className="text-gray-600 text-2xl" />
                  <h2 className="text-2xl font-semibold text-gray-900">React</h2>
                </div>
                <p className="text-sm text-gray-600">Virtual DOM + Reconciliation</p>
              </div>

              <div className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-center text-sm text-gray-600">
                You write it like innerHTML: describe the whole card
              </div>

              {/* Flow Visualization */}
              <div className="bg-white p-4 rounded-lg border border-gray-200 space-y-2">
                <div className="text-xs font-semibold text-gray-900 mb-3">Execution Flow:</div>
                <div className="space-y-2 text-xs">
                  <FlowStep n={1}><code className="text-gray-900">setState({'{ isOn: true }'})</code></FlowStep>
                  <FlowStep n={2}><code className="text-gray-900">Re-render: build the new description of the card</code></FlowStep>
                  <FlowStep n={3}><code className="text-gray-900">Diff old description vs new</code></FlowStep>
                  <FlowStep n={4}><code className="text-gray-900">Write only what changed to the DOM</code></FlowStep>
                  <div className="text-center text-gray-600 font-semibold mt-2">
                    The rooms list and your note are left alone: they didn't change
                  </div>
                </div>
              </div>

              {/* Interactive card: same markup as the vanilla template */}
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <div id="react-app" data-dom-label="react-app" ref={reactWatchRef} className="rounded-lg">
                  <div data-dom-label="bulb" className={bulbClass(reactLightOn)}>
                    <FaLightbulb size={80} />
                  </div>
                  <button
                    type="button"
                    data-dom-label="button"
                    onClick={handleReactUpdate}
                    className={buttonClass(reactLightOn)}
                  >
                    {reactLightOn ? 'ON' : 'OFF'}
                  </button>
                  <p data-dom-label="status" className={statusClass}>
                    Status: {reactLightOn ? 'ON' : 'OFF'}
                  </p>
                  <input data-dom-label="note" className={noteClass} placeholder="Type a note, then click the button" />
                  <ul data-dom-label="rooms" className={roomsClass}>
                    {ROOMS.map((room) => (
                      <li key={room} className={roomClass}>
                        <span>{room}</span>
                        <span>off</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 space-y-2">
                  <Badge variant="outline" className="text-sm w-full justify-center py-2 border-gray-200">
                    Clicks: {reactClicks}
                  </Badge>
                  <div className="text-xs text-gray-900 bg-gray-50 p-3 rounded-lg text-center">
                    The status text can't go stale: it's computed from the same state as the bulb
                  </div>
                </div>

                <div className="mt-4">
                  <div className="mb-2 text-xs font-semibold text-gray-900">DOM updates, measured</div>
                  <DomWriteLog entries={reactLog.entries} maxHeight={200} emptyText="Click the button to see the writes React makes" />
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Educational Summary */}
        <Card className="p-6 border border-gray-300">
          <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">Three ways to update the same card</h3>
          <div className="grid grid-cols-3 gap-6 text-sm">
            <div className="space-y-2">
              <h4 className="font-semibold text-gray-900">innerHTML re-render</h4>
              <ul className="space-y-1 text-gray-700">
                <li>• Easy: one line describes the whole card</li>
                <li>• Every element is destroyed and rebuilt, even ones that didn't change</li>
                <li>• Typed text, focus and scroll position are lost</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-gray-900">Update by hand</h4>
              <ul className="space-y-1 text-gray-700">
                <li>• Touches only what changed</li>
                <li>• You list every element that shows this data</li>
                <li>• Forget one and the UI goes stale</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-gray-900">React</h4>
              <ul className="space-y-1 text-gray-700">
                <li>• Easy like innerHTML: UI = f(state)</li>
                <li>• Careful like by-hand: React diffs and writes only what changed</li>
                <li>• The bookkeeping is React's job, not yours</li>
              </ul>
            </div>
          </div>
          <p className="text-sm text-gray-600 text-center mt-4">
            React gives you the simple code of a full re-render with the small DOM updates of careful hand-written code.
          </p>
        </Card>

      </div>
    </div>
  );
}

function Stat({ title, vanilla, react, note }: { title: string; vanilla: number | string; react: number | string; note: string }) {
  return (
    <div className="text-center">
      <div className="text-sm font-semibold text-gray-500 mb-2">{title}</div>
      <div className="flex justify-center gap-4">
        <div className="space-y-1">
          <Badge variant="outline" className="text-gray-600 border-gray-200">Vanilla JS</Badge>
          <div className="text-2xl font-semibold text-gray-600">{vanilla}</div>
        </div>
        <div className="space-y-1">
          <Badge variant="outline" className="text-gray-600 border-gray-200">React</Badge>
          <div className="text-2xl font-semibold text-gray-600">{react}</div>
        </div>
      </div>
      <div className="text-xs text-gray-500 mt-2">{note}</div>
    </div>
  );
}

function FlowStep({ n, struck = false, children }: { n: number; struck?: boolean; children: ReactNode }) {
  return (
    <div className={`flex items-center gap-2 p-2 rounded ${struck ? 'bg-red-50 line-through text-red-700' : 'bg-gray-50'}`}>
      <span className="font-mono">{n}.</span>
      {children}
    </div>
  );
}
