import { Cable } from 'lucide-react';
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
        ? 'border-brand-500 bg-gray-50 shadow-sm '
        : 'border-gray-400 bg-gray-50'
    }`}>
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-brand-600" />

      <CardContent className="p-4">
        <div className="text-center">
          <div className="font-semibold text-gray-900 mb-2">{data.label}</div>
          <div className="text-xs text-gray-600 mb-3">
            {data.usesCallback ? 'WITH useCallback' : 'WITHOUT useCallback'}
          </div>

          <div className="flex justify-center items-center mb-3">
            <div className={`relative w-20 h-20 rounded-lg border-2 transition-all ${
              data.isRewiring
                ? 'border-brand-500 bg-gray-50'
                : 'border-gray-400 bg-gray-100'
            }`}>
              <div className="absolute inset-0 flex items-center justify-center">
                <Cable className="size-8 text-gray-600" strokeWidth={1.75} />
              </div>
              {data.isRewiring && (
                <div className="absolute inset-0 border border-gray-200 rounded-lg "></div>
              )}
            </div>
          </div>

          <div className={`rounded px-3 py-2 ${
            data.usesCallback
              ? 'bg-green-50 border border-green-200'
              : 'bg-red-50 border border-red-200'
          }`}>
            <div className={`text-xs font-semibold ${
              data.usesCallback ? 'text-green-700' : 'text-red-700'
            }`}>
              {data.usesCallback ? 'Stable Reference' : 'Rewiring...'}
            </div>
            <div className={`text-[10px] mt-1 ${
              data.usesCallback ? 'text-green-700' : 'text-red-700'
            }`}>
              Function Creates: {data.rewireCount}
            </div>
            <div className={`text-[9px] mt-1 ${
              data.usesCallback ? 'text-green-700' : 'text-red-700'
            }`}>
              {data.usesCallback
                ? 'Same function reused'
                : 'New function every render'}
            </div>
          </div>
        </div>
      </CardContent>

      <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-brand-600" />
    </Card>
  );
}
