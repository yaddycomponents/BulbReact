import { useState, useCallback, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FaLightbulb, FaBolt, FaCode, FaReact } from 'react-icons/fa';

export function ComparisonFlow() {
  const [vanillaLightOn, setVanillaLightOn] = useState(false);
  const [reactLightOn, setReactLightOn] = useState(false);

  const [vanillaTime, setVanillaTime] = useState(0);
  const [reactTime, setReactTime] = useState(0);

  const [vanillaDomOps, setVanillaDomOps] = useState(0);
  const [reactDomOps, setReactDomOps] = useState(0);

  const [vanillaClicks, setVanillaClicks] = useState(0);
  const [reactClicks, setReactClicks] = useState(0);

  const [isAnimating, setIsAnimating] = useState(false);

  const vanillaBulbRef = useRef<HTMLDivElement>(null);
  const vanillaButtonRef = useRef<HTMLButtonElement>(null);
  const vanillaStatusRef = useRef<HTMLParagraphElement>(null);

  const handleVanillaUpdate = useCallback(() => {
    const startTime = performance.now();
    let opsCount = 0;

    const bulb = vanillaBulbRef.current;
    const button = vanillaButtonRef.current;
    const status = vanillaStatusRef.current;

    if (!bulb || !button || !status) return;

    const isOn = bulb.classList.contains('text-yellow-400');

    if (isOn) {
      bulb.classList.remove('text-yellow-400');
      opsCount++;
      bulb.classList.add('text-gray-300');
      opsCount++;
      button.textContent = '⚫ OFF';
      opsCount++;
      button.classList.remove('bg-blue-600', 'text-white');
      opsCount++;
      button.classList.add('bg-white', 'border', 'text-gray-700');
      opsCount++;
      status.textContent = 'Status: OFF';
      opsCount++;
    } else {
      bulb.classList.remove('text-gray-300');
      opsCount++;
      bulb.classList.add('text-yellow-400');
      opsCount++;
      button.textContent = '💡 ON';
      opsCount++;
      button.classList.remove('bg-white', 'border', 'text-gray-700');
      opsCount++;
      button.classList.add('bg-blue-600', 'text-white');
      opsCount++;
      status.textContent = 'Status: ON';
      opsCount++;
    }

    setVanillaLightOn(!isOn);

    const endTime = performance.now();
    setVanillaTime(Number((endTime - startTime).toFixed(2)));
    setVanillaDomOps(opsCount);
    setVanillaClicks(prev => prev + 1);
  }, []);

  const handleReactUpdate = useCallback(() => {
    const startTime = performance.now();

    setReactLightOn(prev => !prev);

    const endTime = performance.now();
    setReactTime(Number((endTime - startTime).toFixed(2)));
    setReactDomOps(2);
    setReactClicks(prev => prev + 1);
  }, []);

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
    <div className="w-full h-full p-8 bg-gradient-to-br from-gray-50 to-gray-100 overflow-auto">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-gray-800">
            ⚡ Vanilla JS vs React Comparison
          </h1>
          <p className="text-gray-600">
            Watch how each approach handles UI updates - Click individual buttons or update both at once!
          </p>
        </div>

        {/* Performance Metrics Dashboard */}
        <Card className="p-6 bg-white shadow-xl border-2 border-gray-300">
          <div className="grid grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-sm font-semibold text-gray-500 mb-2">Execution Time</div>
              <div className="flex justify-center gap-4">
                <div className="space-y-1">
                  <Badge variant="outline" className="text-orange-600 border-orange-400">
                    Vanilla JS
                  </Badge>
                  <div className="text-2xl font-bold text-orange-600">
                    {vanillaTime}ms
                  </div>
                </div>
                <div className="space-y-1">
                  <Badge variant="outline" className="text-blue-600 border-blue-400">
                    React
                  </Badge>
                  <div className="text-2xl font-bold text-blue-600">
                    {reactTime}ms
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <div className="text-sm font-semibold text-gray-500 mb-2">DOM Operations</div>
              <div className="flex justify-center gap-4">
                <div className="space-y-1">
                  <Badge variant="outline" className="text-orange-600 border-orange-400">
                    Vanilla JS
                  </Badge>
                  <div className="text-2xl font-bold text-orange-600">
                    {vanillaDomOps} ops
                  </div>
                </div>
                <div className="space-y-1">
                  <Badge variant="outline" className="text-blue-600 border-blue-400">
                    React
                  </Badge>
                  <div className="text-2xl font-bold text-blue-600">
                    {reactDomOps} ops
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <div className="text-sm font-semibold text-gray-500 mb-2">Winner</div>
              <div className="mt-4">
                {reactDomOps > 0 && vanillaDomOps > 0 && (
                  <Badge
                    className={`text-lg px-4 py-2 ${
                      reactDomOps < vanillaDomOps
                        ? 'bg-blue-600 text-white'
                        : 'bg-orange-600 text-white'
                    }`}
                  >
                    {reactDomOps < vanillaDomOps ? '⚛️ React Wins!' : '📝 Vanilla JS Wins!'}
                  </Badge>
                )}
                {(reactDomOps === 0 || vanillaDomOps === 0) && (
                  <div className="text-gray-400 text-sm">Click buttons to compare</div>
                )}
              </div>
            </div>
          </div>
        </Card>

        {/* Master Control */}
        <div className="flex justify-center">
          <Button
            onClick={handleBothUpdate}
            disabled={isAnimating}
            size="lg"
            className="bg-gradient-to-r from-orange-500 to-blue-500 text-white text-lg px-8 py-6 shadow-xl hover:shadow-2xl transition-all"
          >
            {isAnimating ? (
              <>
                <FaBolt className="mr-2 animate-pulse" />
                Updating Both...
              </>
            ) : (
              <>
                <FaBolt className="mr-2" />
                ⚡ Update Both Simultaneously
              </>
            )}
          </Button>
        </div>

        {/* Split Comparison View */}
        <div className="grid grid-cols-2 gap-8">

          {/* Vanilla JS Side */}
          <Card className="p-6 border-4 border-orange-400 bg-orange-50 shadow-xl">
            <div className="space-y-4">
              {/* Header */}
              <div className="text-center space-y-2 pb-4 border-b-2 border-orange-300">
                <div className="flex items-center justify-center gap-2">
                  <FaCode className="text-orange-600 text-2xl" />
                  <h2 className="text-2xl font-bold text-orange-700">Vanilla JavaScript</h2>
                </div>
                <p className="text-sm text-orange-600">Manual DOM Manipulation</p>
              </div>

              {/* Flow Visualization */}
              <div className="bg-white p-4 rounded-lg border-2 border-orange-200 space-y-2">
                <div className="text-xs font-semibold text-orange-700 mb-3">Execution Flow:</div>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2 p-2 bg-orange-100 rounded">
                    <span className="font-mono">1.</span>
                    <code className="text-orange-800">document.querySelector('.bulb')</code>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-orange-100 rounded">
                    <span className="font-mono">2.</span>
                    <code className="text-orange-800">bulb.classList.add('on')</code>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-orange-100 rounded">
                    <span className="font-mono">3.</span>
                    <code className="text-orange-800">button.textContent = 'ON'</code>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-orange-100 rounded">
                    <span className="font-mono">4.</span>
                    <code className="text-orange-800">status.textContent = 'ON'</code>
                  </div>
                  <div className="text-center text-orange-600 font-semibold mt-2">
                    ❌ Multiple separate DOM updates
                  </div>
                </div>
              </div>

              {/* Interactive Bulb */}
              <div className="bg-white p-6 rounded-lg border-2 border-orange-200">
                <div className="flex justify-center mb-4">
                  <div ref={vanillaBulbRef} className="text-gray-300 transition-colors">
                    <FaLightbulb size={80} />
                  </div>
                </div>

                <button
                  ref={vanillaButtonRef}
                  type="button"
                  onClick={handleVanillaUpdate}
                  className="w-full px-6 py-3 text-lg font-semibold rounded-lg bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-all shadow-md"
                >
                  ⚫ OFF
                </button>

                <p ref={vanillaStatusRef} className="text-center text-gray-600 mt-3 font-semibold">
                  Status: OFF
                </p>

                <div className="mt-4 space-y-2">
                  <Badge variant="outline" className="text-sm w-full justify-center py-2 border-orange-400">
                    Clicks: {vanillaClicks}
                  </Badge>
                  <div className="text-xs text-orange-700 bg-orange-100 p-3 rounded-lg text-center">
                    ⚠️ Every click causes {vanillaDomOps} DOM operations
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* React Side */}
          <Card className="p-6 border-4 border-blue-400 bg-blue-50 shadow-xl">
            <div className="space-y-4">
              {/* Header */}
              <div className="text-center space-y-2 pb-4 border-b-2 border-blue-300">
                <div className="flex items-center justify-center gap-2">
                  <FaReact className="text-blue-600 text-2xl" />
                  <h2 className="text-2xl font-bold text-blue-700">React</h2>
                </div>
                <p className="text-sm text-blue-600">Virtual DOM + Reconciliation</p>
              </div>

              {/* Flow Visualization */}
              <div className="bg-white p-4 rounded-lg border-2 border-blue-200 space-y-2">
                <div className="text-xs font-semibold text-blue-700 mb-3">Execution Flow:</div>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2 p-2 bg-blue-100 rounded">
                    <span className="font-mono">1.</span>
                    <code className="text-blue-800">setState({'{ isOn: true }'})</code>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-blue-100 rounded">
                    <span className="font-mono">2.</span>
                    <code className="text-blue-800">Virtual DOM Diff</code>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-blue-100 rounded">
                    <span className="font-mono">3.</span>
                    <code className="text-blue-800">Reconciliation</code>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-blue-100 rounded">
                    <span className="font-mono">4.</span>
                    <code className="text-blue-800">Batched DOM Update</code>
                  </div>
                  <div className="text-center text-blue-600 font-semibold mt-2">
                    ✅ Single optimized DOM update
                  </div>
                </div>
              </div>

              {/* Interactive Bulb */}
              <div className="bg-white p-6 rounded-lg border-2 border-blue-200">
                <div className="flex justify-center mb-4">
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
                  onClick={handleReactUpdate}
                  size="lg"
                  variant={reactLightOn ? "default" : "outline"}
                  className="w-full text-lg font-semibold py-6 shadow-md"
                >
                  {reactLightOn ? '💡 ON' : '⚫ OFF'}
                </Button>

                <p className="text-center text-gray-600 mt-3 font-semibold">
                  Status: {reactLightOn ? 'ON' : 'OFF'}
                </p>

                <div className="mt-4 space-y-2">
                  <Badge variant="outline" className="text-sm w-full justify-center py-2 border-blue-400">
                    Clicks: {reactClicks}
                  </Badge>
                  <div className="text-xs text-blue-700 bg-blue-100 p-3 rounded-lg text-center">
                    ✨ Auto re-render with optimized {reactDomOps} DOM operations
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Educational Summary */}
        <Card className="p-6 bg-gradient-to-r from-orange-50 to-blue-50 border-2 border-gray-300">
          <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
            📚 Key Differences
          </h3>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <h4 className="font-semibold text-orange-700 flex items-center gap-2">
                <FaCode /> Vanilla JavaScript
              </h4>
              <ul className="text-sm space-y-1 text-gray-700">
                <li>• Manual querySelector for every element</li>
                <li>• Multiple separate DOM operations</li>
                <li>• Each change triggers browser reflow</li>
                <li>• More code to write and maintain</li>
                <li>• Harder to track state changes</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-blue-700 flex items-center gap-2">
                <FaReact /> React
              </h4>
              <ul className="text-sm space-y-1 text-gray-700">
                <li>• Single setState() call</li>
                <li>• Batched, optimized DOM updates</li>
                <li>• Virtual DOM minimizes real DOM changes</li>
                <li>• Declarative, easier to reason about</li>
                <li>• Built-in state management</li>
              </ul>
            </div>
          </div>
        </Card>

      </div>
    </div>
  );
}
