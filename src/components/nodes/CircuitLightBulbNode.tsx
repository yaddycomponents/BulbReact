import { Handle, Position } from '@xyflow/react';
import { Card, CardContent } from '@/components/ui/card';
import { FaLightbulb } from 'react-icons/fa';

interface CircuitLightBulbNodeProps {
  data: {
    label: string;
    isLit?: boolean;
    isWrong?: boolean;
    positionOffset?: number;
  };
}

export function CircuitLightBulbNode({ data }: CircuitLightBulbNodeProps) {
  const offset = data.positionOffset || 0;

  return (
    <Card className={`min-w-[220px] border-2 transition-all ${
      data.isLit
        ? 'border-brand-500 bg-gray-50 shadow-sm '
        : 'border-gray-400 bg-gray-50'
    }`}>
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-brand-600" />

      <CardContent className="p-4">
        <div className="text-center">
          <div className="font-semibold text-gray-700 mb-2">{data.label}</div>
          <div className="text-xs text-gray-600 mb-3">DOM Element (Visual Output)</div>

          {/* Position indicator */}
          <div className="relative h-32 mb-3 flex items-center justify-center">
            {/* Target position (correct) - green circle */}
            <div className="relative w-24 h-24 border border-dashed border-green-200 rounded-full flex items-center justify-center">
              <span className="text-xs text-green-700 font-semibold">Target</span>

              {/* Actual bulb (moves when wrong position) */}
              <div
                className="absolute left-1/2 top-1/2 transition-all duration-300"
                style={{
                  transform: `translate(calc(-50% + ${offset}px), -50%)`,
                }}
              >
                <FaLightbulb
                  className={`text-6xl transition-all duration-500 ${
                    data.isWrong
                      ? 'text-red-500 drop-shadow-[0_0_20px_rgba(239,68,68,0.9)]'
                      : data.isLit
                      ? 'text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.9)] '
                      : 'text-gray-400'
                  }`}
                />
              </div>

              {/* Wrong position indicator */}
              {offset !== 0 && (
                <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 whitespace-nowrap z-10">
                  <div className="bg-red-600 text-white px-2 py-1 rounded text-xs font-semibold ">
                    ← Wrong position!
                  </div>
                </div>
              )}
            </div>
          </div>

          {data.isLit ? (
            <div className="bg-gray-50 border border-gray-200 rounded px-3 py-2">
              <div className="font-semibold text-gray-900 mb-1">Browser Repaint!</div>
              <div className="text-xs text-gray-600">DOM updated & visible</div>
            </div>
          ) : (
            <div className="bg-gray-100 border border-gray-300 rounded px-3 py-2">
              <div className="text-xs text-gray-600">Waiting for update...</div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
