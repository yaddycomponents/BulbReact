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
        ? 'border-brand-500 bg-gray-50 shadow-sm '
        : 'border-gray-400 bg-gray-50'
    }`}>
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-brand-600" />

      <CardContent className="p-4">
        <div className="text-center">
          <div className="font-semibold text-gray-900 mb-2">{data.label}</div>
          <div className="text-xs text-gray-600 mb-3">Provides Execution Power</div>

          {/* Battery visualization */}
          <div className="flex justify-center items-center gap-1">
            <div className={`w-16 h-24 border-2 rounded transition-all ${
              data.isActive
                ? 'border-brand-500 bg-gray-50'
                : 'border-gray-400 bg-gray-200'
            }`}>
              <div className="h-full flex flex-col justify-center items-center">
                <div className="text-2xl font-semibold text-gray-900">+</div>
                <div className="h-1 w-10 bg-brand-600 my-1"></div>
                <div className="text-2xl font-semibold text-gray-900">−</div>
              </div>
            </div>
          </div>

          {data.isActive && (
            <div className="mt-2 text-xs font-semibold text-gray-900 ">
              Executing JavaScript...
            </div>
          )}
        </div>
      </CardContent>

      <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-brand-600" />
    </Card>
  );
}
