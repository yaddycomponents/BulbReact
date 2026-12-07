import { useRef, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FaLightbulb } from 'react-icons/fa';

/**
 * useRef job 1: reach a real DOM node to use a browser API that React
 * doesn't cover (animate, measure, focus, scroll). React never sets these,
 * so touching them through the ref can't fight React.
 */
export function RefDomNode() {
  const bulbRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState<number | null>(null);

  const flash = () => {
    bulbRef.current?.animate(
      [
        { transform: 'scale(1)', filter: 'drop-shadow(0 0 0 rgba(250,204,21,0))' },
        { transform: 'scale(1.3)', filter: 'drop-shadow(0 0 18px rgba(250,204,21,0.95))' },
        { transform: 'scale(1)', filter: 'drop-shadow(0 0 0 rgba(250,204,21,0))' },
      ],
      { duration: 700, easing: 'ease-out' },
    );
  };

  const measure = () => {
    // offsetWidth ignores the canvas zoom, so it reports the real CSS size.
    if (bulbRef.current) setWidth(bulbRef.current.offsetWidth);
  };

  return (
    <Card className="w-[320px] border-gray-200 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-semibold text-gray-900">1. Reach a DOM node</CardTitle>
        <p className="text-xs text-gray-500">For browser APIs React doesn't handle</p>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-center rounded-lg bg-gray-50 py-5">
          <div ref={bulbRef} className="text-yellow-400">
            <FaLightbulb size={56} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Button size="sm" onClick={flash}>⚡ Flash</Button>
          <Button size="sm" variant="outline" onClick={measure}>📏 Measure</Button>
        </div>

        <div className="min-h-5 text-center text-xs text-gray-600">
          {width !== null && <>The bulb is <strong>{width}px</strong> wide</>}
        </div>

        <pre className="rounded-lg bg-gray-900 p-3 text-[10px] leading-relaxed text-gray-100">
{`const bulbRef = useRef(null);
<div ref={bulbRef}>💡</div>

// in an event handler:
bulbRef.current.animate(...);
bulbRef.current.offsetWidth;`}
        </pre>
      </CardContent>
    </Card>
  );
}
