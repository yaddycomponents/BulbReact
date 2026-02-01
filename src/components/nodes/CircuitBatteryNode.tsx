import { Handle, Position } from '@xyflow/react';
import { Card, CardContent } from '@/components/ui/card';

interface CircuitBatteryNodeProps {
  data: {
    label: string;
    isActive?: boolean;
  };
}

export function CircuitBatteryNode({ data }: CircuitBatteryNodeProps) {
  return (
    <Card className={`min-w-[220px] border-2 transition-all ${
      data.isActive
        ? 'border-yellow-500 bg-yellow-50 shadow-lg shadow-yellow-300'
        : 'border-gray-400 bg-gray-50'
    }`}>
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-yellow-500" />

      <CardContent className="p-4">
        <div className="text-center">
          <div className="font-bold text-yellow-700 mb-2">{data.label}</div>
          <div className="text-xs text-yellow-600 mb-3">Provides Execution Power</div>

          {/* Battery visualization */}
          <div className="flex justify-center items-center gap-1">
            <div className={`w-16 h-24 border-4 rounded transition-all ${
              data.isActive
                ? 'border-yellow-600 bg-yellow-200'
                : 'border-gray-400 bg-gray-200'
            }`}>
              <div className="h-full flex flex-col justify-center items-center">
                <div className="text-2xl font-bold text-yellow-700">+</div>
                <div className="h-1 w-10 bg-yellow-700 my-1"></div>
                <div className="text-2xl font-bold text-yellow-700">−</div>
              </div>
            </div>
            {data.isActive && (
              <div className="text-yellow-600 animate-pulse text-xl">⚡</div>
            )}
          </div>

          {data.isActive && (
            <div className="mt-2 text-xs font-semibold text-yellow-700 animate-pulse">
              Executing JavaScript...
            </div>
          )}
        </div>
      </CardContent>

      <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-yellow-500" />
    </Card>
  );
}
