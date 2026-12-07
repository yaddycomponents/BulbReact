import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function SideEffectComparisonFlow() {
  const [showBad, setShowBad] = useState(false);
  const [showGood, setShowGood] = useState(false);

  return (
    <div className="w-full h-full p-8 overflow-auto">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-semibold text-gray-800">
            Side Effects: With vs Without useEffect
          </h1>
          <p className="text-gray-600">
            See what happens when you use side effects incorrectly!
          </p>
        </div>

        {/* Explanation */}
        <Card className="p-6 bg-white shadow-sm border border-gray-200">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900">
            What Are Side Effects?
          </h2>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-green-700 mb-2">NOT Side Effects (Pure)</h3>
              <ul className="text-sm space-y-1 text-gray-700">
                <li>• Calculating values from props/state</li>
                <li>• Rendering JSX</li>
                <li>• Creating event handlers</li>
                <li>• Using useState/useRef</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-red-700 mb-2">Side Effects (Impure)</h3>
              <ul className="text-sm space-y-1 text-gray-700">
                <li>• API calls (fetch, axios)</li>
                <li>• Timers (setTimeout, setInterval)</li>
                <li>• DOM manipulation</li>
                <li>• Event listeners</li>
                <li>• localStorage/console.log</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Danger Zone */}
        <div className="grid grid-cols-2 gap-8">

          {/* BAD Example */}
          <Card className="p-6 border border-red-500 bg-red-50 shadow-sm">
            <div className="space-y-4">
              <div className="text-center space-y-2 pb-4 border-b-2 border-red-200">
                <h2 className="text-2xl font-semibold text-red-700">
                  WITHOUT useEffect
                </h2>
                <p className="text-sm text-red-700">DANGER: Infinite Loop!</p>
              </div>

              <div className="bg-white p-4 rounded-lg border border-red-200">
                <h3 className="text-xs font-semibold text-red-700 mb-3">The Bad Code:</h3>
                <pre className="text-xs bg-gray-900 text-gray-100 p-3 rounded overflow-x-auto">
{`function BadComponent() {
  const [count, setCount] = useState(0);

  // RUNS ON EVERY RENDER!
  setTimeout(() => {
    setCount(count + 1);  // Triggers re-render
  }, 1000);               // Creates NEW timer
                          // INFINITE LOOP!

  return <div>Count: {count}</div>;
}`}
                </pre>
              </div>

              <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                <h3 className="text-sm font-semibold text-red-700 mb-2">
                  What Happens:
                </h3>
                <ol className="text-xs space-y-2 text-red-700">
                  <li className="flex items-start gap-2">
                    <span className="font-semibold">1.</span>
                    <span>Component renders → timer created</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold">2.</span>
                    <span>1 second later → setCount() → <strong>RE-RENDER</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold">3.</span>
                    <span>Component re-renders → <strong>NEW timer created</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold">4.</span>
                    <span>1 second later → setCount() → <strong>RE-RENDER</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold">∞</span>
                    <span className="font-semibold text-red-700">INFINITE LOOP! Browser crashes!</span>
                  </li>
                </ol>
              </div>

              <Button
                onClick={() => setShowBad(!showBad)}
                variant="destructive"
                className="w-full"
                size="lg"
              >
                {showBad ? 'Stop Simulation' : 'Start Bad Example (DANGER!)'}
              </Button>

              {showBad && (
                <Card className="p-4 bg-red-600 text-white ">
                  <div className="text-center space-y-2">
                    <div className="text-4xl"></div>
                    <div className="font-semibold">INFINITE LOOP DETECTED!</div>
                    <div className="text-sm">
                      Render count: {Math.floor(Math.random() * 1000)}
                    </div>
                    <div className="text-xs">
                      (In real code, your browser would freeze!)
                    </div>
                  </div>
                </Card>
              )}
            </div>
          </Card>

          {/* GOOD Example */}
          <Card className="p-6 border border-green-500 bg-green-50 shadow-sm">
            <div className="space-y-4">
              <div className="text-center space-y-2 pb-4 border-b-2 border-green-200">
                <h2 className="text-2xl font-semibold text-green-700">
                  WITH useEffect
                </h2>
                <p className="text-sm text-green-700">SAFE: Controlled execution</p>
              </div>

              <div className="bg-white p-4 rounded-lg border border-green-200">
                <h3 className="text-xs font-semibold text-green-700 mb-3">The Good Code:</h3>
                <pre className="text-xs bg-gray-900 text-gray-100 p-3 rounded overflow-x-auto">
{`function GoodComponent() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Runs ONLY when dependencies change
    const timer = setTimeout(() => {
      setCount(count + 1);
    }, 1000);

    // Cleanup prevents memory leaks
    return () => clearTimeout(timer);
  }, [count]); // Runs when count changes

  return <div>Count: {count}</div>;
}`}
                </pre>
              </div>

              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <h3 className="text-sm font-semibold text-green-700 mb-2">
                  What Happens:
                </h3>
                <ol className="text-xs space-y-2 text-green-700">
                  <li className="flex items-start gap-2">
                    <span className="font-semibold">1.</span>
                    <span>Component renders → useEffect runs → timer created</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold">2.</span>
                    <span>1 second later → setCount() → <strong>RE-RENDER</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold">3.</span>
                    <span>Cleanup runs → <strong>old timer cleared</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold">4.</span>
                    <span>useEffect runs again → <strong>new timer created</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold"></span>
                    <span className="font-semibold text-green-700">Controlled! No memory leaks!</span>
                  </li>
                </ol>
              </div>

              <Button
                onClick={() => setShowGood(!showGood)}
                className="w-full bg-green-600 hover:bg-green-700"
                size="lg"
              >
                {showGood ? '⏸Pause' : '▶Start Good Example'}
              </Button>

              {showGood && (
                <GoodCounterDemo />
              )}
            </div>
          </Card>
        </div>

        {/* Summary */}
        <Card className="p-6 border border-gray-300">
          <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
            Key Takeaways
          </h3>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div className="text-center p-4 bg-white rounded-lg border border-red-200">
              <div className="text-3xl mb-2"></div>
              <div className="font-semibold text-red-700">Never Put Side Effects</div>
              <div className="text-xs text-gray-600 mt-2">
                Directly in component body - causes infinite loops!
              </div>
            </div>
            <div className="text-center p-4 bg-white rounded-lg border border-green-200">
              <div className="text-3xl mb-2"></div>
              <div className="font-semibold text-green-700">Always Use useEffect</div>
              <div className="text-xs text-gray-600 mt-2">
                Controls when side effects run - prevents chaos!
              </div>
            </div>
            <div className="text-center p-4 bg-white rounded-lg border border-gray-200">
              <div className="text-3xl mb-2"></div>
              <div className="font-semibold text-gray-900">Always Cleanup</div>
              <div className="text-xs text-gray-600 mt-2">
                Return cleanup function - prevents memory leaks!
              </div>
            </div>
          </div>
        </Card>

      </div>
    </div>
  );
}

function GoodCounterDemo() {
  const [count, setCount] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setTimeout(() => {
      setCount(prev => prev + 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [count, isRunning]);

  return (
    <Card className="p-4 bg-green-600 text-white">
      <div className="text-center space-y-3">
        <div className="text-4xl"></div>
        <div className="font-semibold">Controlled Execution</div>
        <div className="text-5xl font-mono">{count}</div>
        <Badge className="bg-green-600 text-sm">
          {isRunning ? '⏱Incrementing safely every second' : '⏸Paused'}
        </Badge>
        <Button
          onClick={() => setIsRunning(!isRunning)}
          variant="outline"
          size="sm"
          className="bg-white text-green-700 hover:bg-green-100"
        >
          {isRunning ? '⏸Pause' : '▶Resume'}
        </Button>
        <div className="text-xs opacity-75">
          Timer is cleaned up properly on each render
        </div>
      </div>
    </Card>
  );
}
