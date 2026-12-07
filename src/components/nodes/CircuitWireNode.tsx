import { Handle, Position } from '@xyflow/react';
import { Card, CardContent } from '@/components/ui/card';

interface CircuitWireNodeProps {
  data: {
    label: string;
    code: string;
    isActive?: boolean;
  };
}

export function CircuitWireNode({ data }: CircuitWireNodeProps) {
  return (
    <Card className={`min-w-[280px] border-2 transition-all ${
      data.isActive
        ? 'border-brand-500 bg-gray-50 shadow-sm scale-105'
        : 'border-gray-400 bg-white'
    }`}>
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-brand-600" />

      <CardContent className="p-3">
        <div className="flex items-center gap-2 mb-2">
          {data.isActive && <span className="text-gray-600 ">→</span>}
          <div className="font-semibold text-sm text-gray-900">{data.label}</div>
        </div>

        <div className="bg-gray-900 p-2 rounded text-xs font-mono text-gray-100">
          {data.code}
        </div>

        {data.isActive && (
          <div className="mt-2 text-xs text-gray-600 font-semibold ">
            Executing...
          </div>
        )}
      </CardContent>

      <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-brand-600" />
    </Card>
  );
}
