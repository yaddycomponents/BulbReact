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
        ? 'border-orange-500 bg-orange-50 shadow-lg shadow-orange-300 scale-105'
        : 'border-gray-400 bg-white'
    }`}>
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-orange-500" />

      <CardContent className="p-3">
        <div className="flex items-center gap-2 mb-2">
          {data.isActive && <span className="text-orange-500 animate-pulse">→</span>}
          <div className="font-semibold text-sm text-orange-700">{data.label}</div>
        </div>

        <div className="bg-gray-900 p-2 rounded text-xs font-mono text-orange-400">
          {data.code}
        </div>

        {data.isActive && (
          <div className="mt-2 text-xs text-orange-600 font-semibold animate-pulse">
            ⚡ Executing...
          </div>
        )}
      </CardContent>

      <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-orange-500" />
    </Card>
  );
}
