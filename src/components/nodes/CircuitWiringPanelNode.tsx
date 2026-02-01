import { Handle, Position } from '@xyflow/react';
import { Card, CardContent } from '@/components/ui/card';

interface CircuitWiringPanelNodeProps {
  data: {
    label: string;
    isRewiring?: boolean;
    rewireCount: number;
    usesCallback: boolean;
  };
}

export function CircuitWiringPanelNode({ data }: CircuitWiringPanelNodeProps) {
  return (
    <Card className={`min-w-[240px] border-2 transition-all ${
      data.isRewiring
        ? 'border-orange-500 bg-orange-50 shadow-lg shadow-orange-300'
        : 'border-gray-400 bg-gray-50'
    }`}>
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-orange-500" />

      <CardContent className="p-4">
        <div className="text-center">
          <div className="font-bold text-orange-700 mb-2">{data.label}</div>
          <div className="text-xs text-orange-600 mb-3">
            {data.usesCallback ? 'WITH useCallback' : 'WITHOUT useCallback'}
          </div>

          <div className="flex justify-center items-center mb-3">
            <div className={`relative w-20 h-20 rounded-lg border-4 transition-all ${
              data.isRewiring
                ? 'border-orange-600 bg-orange-100'
                : 'border-gray-400 bg-gray-100'
            }`}>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-3xl">🔌</span>
              </div>
              {data.isRewiring && (
                <div className="absolute inset-0 border-4 border-orange-400 rounded-lg animate-ping"></div>
              )}
            </div>
          </div>

          <div className={`rounded px-3 py-2 ${
            data.usesCallback
              ? 'bg-green-100 border border-green-400'
              : 'bg-red-100 border border-red-400'
          }`}>
            <div className={`text-xs font-semibold ${
              data.usesCallback ? 'text-green-700' : 'text-red-700'
            }`}>
              {data.usesCallback ? '✅ Stable Reference' : '⚠️ Rewiring...'}
            </div>
            <div className={`text-[10px] mt-1 ${
              data.usesCallback ? 'text-green-600' : 'text-red-600'
            }`}>
              Function Creates: {data.rewireCount}
            </div>
            <div className={`text-[9px] mt-1 ${
              data.usesCallback ? 'text-green-500' : 'text-red-500'
            }`}>
              {data.usesCallback
                ? 'Same function reused'
                : 'New function every render'}
            </div>
          </div>
        </div>
      </CardContent>

      <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-orange-500" />
    </Card>
  );
}
