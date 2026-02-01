import { Handle, Position } from '@xyflow/react';
import { Card, CardContent } from '@/components/ui/card';

interface CircuitMeterNodeProps {
  data: {
    label: string;
    isCalculating?: boolean;
    calculationCount: number;
    cachedValue?: number;
    usesMemo: boolean;
  };
}

export function CircuitMeterNode({ data }: CircuitMeterNodeProps) {
  return (
    <Card className={`min-w-[240px] border-2 transition-all ${
      data.isCalculating
        ? 'border-purple-500 bg-purple-50 shadow-lg shadow-purple-300'
        : 'border-gray-400 bg-gray-50'
    }`}>
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-purple-500" />

      <CardContent className="p-4">
        <div className="text-center">
          <div className="font-bold text-purple-700 mb-2">{data.label}</div>
          <div className="text-xs text-purple-600 mb-3">
            {data.usesMemo ? 'WITH useMemo' : 'WITHOUT useMemo'}
          </div>

          <div className="flex justify-center items-center mb-3">
            <div className={`relative w-20 h-20 rounded-lg border-4 transition-all ${
              data.isCalculating
                ? 'border-purple-600 bg-purple-100'
                : 'border-gray-400 bg-gray-100'
            }`}>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-3xl">🔢</span>
              </div>
              {data.isCalculating && (
                <div className="absolute inset-0 border-4 border-purple-400 rounded-lg animate-ping"></div>
              )}
            </div>
          </div>

          <div className={`rounded px-3 py-2 mb-2 ${
            data.usesMemo
              ? 'bg-green-100 border border-green-400'
              : 'bg-red-100 border border-red-400'
          }`}>
            <div className={`text-xs font-semibold ${
              data.usesMemo ? 'text-green-700' : 'text-red-700'
            }`}>
              {data.usesMemo ? '✅ Cached Result' : '⚠️ Recalculating...'}
            </div>
            <div className={`text-[10px] mt-1 ${
              data.usesMemo ? 'text-green-600' : 'text-red-600'
            }`}>
              Calculations: {data.calculationCount}
            </div>
          </div>

          {data.cachedValue !== undefined && (
            <div className="text-xs text-gray-600 font-mono">
              Total Power: {data.cachedValue}W
            </div>
          )}
        </div>
      </CardContent>

      <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-purple-500" />
    </Card>
  );
}
