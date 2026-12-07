import { Handle, Position } from '@xyflow/react';
import { Card, CardContent } from '@/components/ui/card';
import { FaLightbulb } from 'react-icons/fa';

interface MultiBulbNodeProps {
  data: {
    label: string;
    bulbCount: number;
    litBulbs: number;
    /** The number shown under the bulbs. Each page decides what it counts. */
    counter: number;
    counterLabel: string;
    /** 'manual' = work you did by hand (orange), 'react' = work React did (green). */
    counterTone?: 'manual' | 'react';
    /** Optional one-line explanation under the counter. */
    counterNote?: string;
  };
}

export function MultiBulbNode({ data }: MultiBulbNodeProps) {
  const bulbs = Array.from({ length: data.bulbCount }, (_, i) => i);
  const isLit = (index: number) => index < data.litBulbs;

  const toneClass =
    data.counter === 0
      ? 'bg-gray-100 border-gray-300'
      : data.counterTone === 'react'
        ? 'bg-green-100 border-green-500'
        : 'bg-orange-100 border-orange-500';

  return (
    <Card className="min-w-[320px] border-2 border-gray-400 bg-white">
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-yellow-500" />

      <CardContent className="p-4">
        <div className="text-center mb-3">
          <div className="font-bold text-gray-700 mb-1">{data.label}</div>
          <div className="text-xs text-gray-600">{data.bulbCount} DOM Elements</div>
        </div>

        {/* Grid of bulbs */}
        <div className="grid grid-cols-5 gap-2 mb-3">
          {bulbs.map((index) => (
            <div key={index} className="flex justify-center">
              <FaLightbulb
                className={`text-2xl transition-all duration-300 ${
                  isLit(index)
                    ? 'text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.9)]'
                    : 'text-gray-300'
                }`}
              />
            </div>
          ))}
        </div>

        {/* Counter */}
        <div className={`rounded px-3 py-2 border-2 ${toneClass}`}>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-700">{data.counter}</div>
            <div className="text-xs text-gray-600">{data.counterLabel}</div>
            {data.counterNote && data.counter > 0 && (
              <div className="text-xs text-gray-700 font-semibold mt-1">{data.counterNote}</div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
