import { useState, useCallback, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FaLightbulb, FaBolt, FaCode, FaReact } from 'react-icons/fa';
import { DomWriteLog } from '../shared/DomWriteLog';
import { useDomMutationLog } from '../shared/useDomMutationLog';
import { TenBulbs } from '../shared/TenBulbs';

export function ComparisonFlow() {
  const [reactLightOn, setReactLightOn] = useState(false);


  const [vanillaClicks, setVanillaClicks] = useState(0);
  const [reactClicks, setReactClicks] = useState(0);

  // Simulates the classic vanilla bug: one element is left out of the update code.
  const [forgetStatus, setForgetStatus] = useState(false);

  const [isAnimating, setIsAnimating] = useState(false);

  const vanillaBulbRef = useRef<HTMLDivElement>(null);
  const vanillaButtonRef = useRef<HTMLButtonElement>(null);
  const vanillaStatusRef = useRef<HTMLParagraphElement>(null);

  // Each side's bulb, button and status line is watched with a MutationObserver,
  // so the logs below show the real DOM writes, not a script.
  const vanillaWatchRef = useRef<HTMLDivElement>(null);
  const reactWatchRef = useRef<HTMLDivElement>(null);
  const vanillaLog = useDomMutationLog(vanillaWatchRef);
  const reactLog = useDomMutationLog(reactWatchRef);

  // Class strings for each state, so every update is one assignment.
  const bulbClass = (on: boolean) => `${on ? 'text-yellow-400' : 'text-gray-300'} transition-colors`;
  const buttonClass = (on: boolean) =>
    `w-full px-6 py-3 text-lg font-semibold rounded-lg transition-all shadow-md ${
      on ? 'bg-brand-600 text-white' : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
    }`;

  // Hand-written vanilla JS that makes only the writes it needs:
  // one per thing that changes. React makes the same 4 writes.
  const handleVanillaUpdate = useCallback(() => {
    const bulb = vanillaBulbRef.current;
    const button = vanillaButtonRef.current;
    const status = vanillaStatusRef.current;
    if (!bulb || !button || !status) return;

    const on = !bulb.classList.contains('text-yellow-400');

    bulb.className = bulbClass(on);                    // write 1
    button.textContent = on ? 'ON' : 'OFF'; // write 2
    button.className = buttonClass(on);                // write 3
    if (!forgetStatus) {
      status.textContent = `Status: ${on ? 'ON' : 'OFF'}`; // write 4 (easy to forget!)
    }

    setVanillaClicks(prev => prev + 1);
  }, [forgetStatus]);

  const handleReactUpdate = useCallback(() => {
    // One line. React works out which DOM nodes to change.
    setReactLightOn(prev => !prev);
    setReactClicks(prev => prev + 1);
  }, []);

  const resetVanilla = () => {
    const bulb = vanillaBulbRef.current;
    const button = vanillaButtonRef.current;
    const status = vanillaStatusRef.current;
    if (!bulb || !button || !status) return;
    bulb.className = bulbClass(false);
    button.textContent = 'OFF';
    button.className = buttonClass(false);
    status.textContent = 'Status: OFF';
  };

  const handleBothUpdate = async () => {
    setIsAnimating(true);

    setTimeout(() => {
      handleVanillaUpdate();
    }, 100);

    setTimeout(() => {
      handleReactUpdate();
    }, 100);

    setTimeout(() => {
      setIsAnimating(false);
    }, 1000);
  };

  return (
    <div className="w-full h-full p-8 bg-gray-50 overflow-auto">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* What each approach asks of you */}
        <Card className="p-6 bg-white shadow-xs border border-gray-200">
          <div className="grid grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-sm font-semibold text-gray-500 mb-2">Lines that update the UI</div>
              <div className="flex justify-center gap-4">
                <div className="space-y-1">
                  <Badge variant="outline" className="text-gray-600 border-gray-200">
                    Vanilla JS
                  </Badge>
                  <div className="text-2xl font-semibold text-gray-600">4</div>
                </div>
                <div className="space-y-1">
                  <Badge variant="outline" className="text-gray-600 border-gray-200">
                    React
                  </Badge>
                  <div className="text-2xl font-semibold text-gray-600">1</div>
                </div>
              </div>
              <div className="text-xs text-gray-500 mt-2">Vanilla: one per element. React: one setState</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-semibold text-gray-500 mb-2">Elements you must remember</div>
              <div className="flex justify-center gap-4">
                <div className="space-y-1">
                  <Badge variant="outline" className="text-gray-600 border-gray-200">
                    Vanilla JS
                  </Badge>
                  <div className="text-2xl font-semibold text-gray-600">3</div>
                </div>
                <div className="space-y-1">
                  <Badge variant="outline" className="text-gray-600 border-gray-200">
                    React
                  </Badge>
                  <div className="text-2xl font-semibold text-gray-600">0</div>
                </div>
              </div>
              <div className="text-xs text-gray-500 mt-2">Bulb, button and status text</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-semibold text-gray-500 mb-2">DOM writes on last click</div>
              <div className="flex justify-center gap-4">
                <div className="space-y-1">
                  <Badge variant="outline" className="text-gray-600 border-gray-200">
                    Vanilla JS
                  </Badge>
                  <div className="text-2xl font-semibold text-gray-600">{vanillaLog.lastBatchSize ?? '–'}</div>
                </div>
                <div className="space-y-1">
                  <Badge variant="outline" className="text-gray-600 border-gray-200">
                    React
                  </Badge>
                  <div className="text-2xl font-semibold text-gray-600">{reactLog.lastBatchSize ?? '–'}</div>
                </div>
              </div>
              <div className="text-xs text-gray-500 mt-2">Measured live on your last click. Same DOM work</div>
            </div>
          </div>
        </Card>

        {/* Master Control */}
        <div className="flex justify-center">
          <Button
            onClick={handleBothUpdate}
            disabled={isAnimating}
            size="lg"
            className="bg-brand-600 text-white text-lg px-8 py-6 shadow-sm hover:shadow-sm transition-all"
          >
            {isAnimating ? (
              <>
                <FaBolt className="mr-2 " />
                Updating Both...
              </>
            ) : (
              <>
                <FaBolt className="mr-2" />
                Update Both Simultaneously
              </>
            )}
          </Button>
        </div>

        {/* Split Comparison View */}
        <div className="grid grid-cols-2 gap-8">

          {/* Vanilla JS Side */}
          <Card className="p-6 border border-gray-200 bg-gray-50 shadow-sm">
            <div className="space-y-4">
              {/* Header */}
              <div className="text-center space-y-2 pb-4 border-b-2 border-gray-200">
                <div className="flex items-center justify-center gap-2">
                  <FaCode className="text-gray-600 text-2xl" />
                  <h2 className="text-2xl font-semibold text-gray-900">Vanilla JavaScript</h2>
                </div>
                <p className="text-sm text-gray-600">Manual DOM Manipulation</p>
              </div>

              {/* Flow Visualization */}
              <div className="bg-white p-4 rounded-lg border border-gray-200 space-y-2">
                <div className="text-xs font-semibold text-gray-900 mb-3">Execution Flow:</div>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                    <span className="font-mono">1.</span>
                    <div>
                      <code className="text-gray-900">document.querySelector('.bulb')</code>
                      <div className="text-gray-500 ">find the element (a read, not an update)</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                    <span className="font-mono">2.</span>
                    <code className="text-gray-900">bulb.className = 'on'</code>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                    <span className="font-mono">3.</span>
                    <code className="text-gray-900">button.textContent = 'ON'</code>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                    <span className="font-mono">4.</span>
                    <code className="text-gray-900">button.className = 'active'</code>
                  </div>
                  <div className={`flex items-center gap-2 p-2 rounded ${forgetStatus ? 'bg-red-50 line-through text-red-700' : 'bg-gray-50'}`}>
                    <span className="font-mono">5.</span>
                    <code className={forgetStatus ? '' : 'text-gray-900'}>status.textContent = 'ON'</code>
                  </div>
                  <div className="text-center text-gray-600 font-semibold mt-2">
                    You list every update yourself
                  </div>
                </div>
              </div>

              {/* Interactive Bulb */}
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <div ref={vanillaWatchRef}>
                <div className="flex justify-center mb-4">
                  <div ref={vanillaBulbRef} data-dom-label="bulb" className={bulbClass(false)}>
                    <FaLightbulb size={80} />
                  </div>
                </div>

                <button
                  ref={vanillaButtonRef}
                  data-dom-label="button"
                  type="button"
                  onClick={handleVanillaUpdate}
                  className={buttonClass(false)}
                >
                  OFF
                </button>

                <p ref={vanillaStatusRef} data-dom-label="status" className="text-center text-gray-600 mt-3 font-semibold">
                  Status: OFF
                </p>
                </div>

                <div className="mt-4 space-y-2">
                  <Badge variant="outline" className="text-sm w-full justify-center py-2 border-gray-200">
                    Clicks: {vanillaClicks}
                  </Badge>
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
              {/* Header */}
              <div className="text-center space-y-2 pb-4 border-b-2 border-gray-200">
                <div className="flex items-center justify-center gap-2">
                  <FaReact className="text-gray-600 text-2xl" />
                  <h2 className="text-2xl font-semibold text-gray-900">React</h2>
                </div>
                <p className="text-sm text-gray-600">Virtual DOM + Reconciliation</p>
              </div>

              {/* Flow Visualization */}
              <div className="bg-white p-4 rounded-lg border border-gray-200 space-y-2">
                <div className="text-xs font-semibold text-gray-900 mb-3">Execution Flow:</div>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                    <span className="font-mono">1.</span>
                    <code className="text-gray-900">setState({'{ isOn: true }'})</code>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                    <span className="font-mono">2.</span>
                    <code className="text-gray-900">Re-render: build the new UI</code>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                    <span className="font-mono">3.</span>
                    <code className="text-gray-900">Diff old UI vs new UI</code>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                    <span className="font-mono">4.</span>
                    <code className="text-gray-900">Write only what changed to the DOM</code>
                  </div>
                  <div className="text-center text-gray-600 font-semibold mt-2">
                    You change state, and React works out the updates
                  </div>
                </div>
              </div>

              {/* Interactive Bulb */}
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <div ref={reactWatchRef}>
                <div className="flex justify-center mb-4" data-dom-label="bulb">
                  <FaLightbulb
                    className={`transition-all duration-300 ${
                      reactLightOn
                        ? 'text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.8)]'
                        : 'text-gray-300'
                    }`}
                    size={80}
                  />
                </div>

                <Button
                  data-dom-label="button"
                  onClick={handleReactUpdate}
                  size="lg"
                  variant={reactLightOn ? "default" : "outline"}
                  className="w-full text-lg font-semibold py-6 shadow-sm"
                >
                  {reactLightOn ? 'ON' : 'OFF'}
                </Button>

                <p data-dom-label="status" className="text-center text-gray-600 mt-3 font-semibold">
                  Status: {reactLightOn ? 'ON' : 'OFF'}
                </p>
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

        <TenBulbs />

        {/* Educational Summary */}
        <Card className="p-6 border border-gray-300">
          <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
            Key Differences
          </h3>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                <FaCode /> Vanilla JavaScript
              </h4>
              <ul className="text-sm space-y-1 text-gray-700">
                <li>• Manual querySelector for every element</li>
                <li>• You list every update yourself</li>
                <li>• You must remember every element that shows this data</li>
                <li>• More code to write and maintain</li>
                <li>• Harder to track state changes</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                <FaReact /> React
              </h4>
              <ul className="text-sm space-y-1 text-gray-700">
                <li>• Single setState() call</li>
                <li>• UI = f(state): describe the UI, React keeps the DOM in sync</li>
                <li>• React compares the old and new UI and changes only what's different, so you don't have to</li>
                <li>• Declarative, easier to reason about</li>
                <li>• Built-in state management</li>
              </ul>
            </div>
          </div>
          <p className="text-sm text-gray-600 text-center mt-4">
            The win is code that stays correct as the app grows, not raw speed. Careful vanilla code makes the same DOM writes.
          </p>
        </Card>

      </div>
    </div>
  );
}
