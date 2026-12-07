import { Handle, Position } from '@xyflow/react';
import { Card, CardContent } from '@/components/ui/card';

interface CircuitTransformerNodeProps {
  data: {
    label: string;
    isActive?: boolean;
  };
}

export function CircuitTransformerNode({ data }: CircuitTransformerNodeProps) {
  return (
    <Card className={`min-w-[280px] border-2 transition-all ${
      data.isActive
        ? 'border-brand-500 bg-gray-50 shadow-sm '
        : 'border-gray-400 bg-gray-50'
    }`}>
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-brand-600" />

      <CardContent className="p-4">
        <div className="text-center">
          <div className="font-semibold text-gray-900 mb-2">{data.label}</div>
          <div className="text-xs text-gray-600 mb-3">Power Optimizer / Diff Engine</div>

          {/* Transformer visualization */}
          <div className="relative">
            <div className={`mx-auto w-32 h-24 border-2 rounded-lg transition-all ${
              data.isActive
                ? 'border-brand-500 bg-gray-50'
                : 'border-gray-400 bg-gray-200'
            }`}>
              <div className="h-full flex flex-col justify-center items-center">
                <div className="text-xs font-semibold text-gray-900 mb-1">VIRTUAL DOM</div>
                <div className="flex gap-1 mb-1">
                  <div className={`w-3 h-3 rounded ${data.isActive ? 'bg-brand-600 ' : 'bg-gray-400'}`}></div>
                  <div className={`w-3 h-3 rounded ${data.isActive ? 'bg-brand-600 ' : 'bg-gray-400'}`} style={{ animationDelay: '0.1s' }}></div>
                  <div className={`w-3 h-3 rounded ${data.isActive ? 'bg-brand-600 ' : 'bg-gray-400'}`} style={{ animationDelay: '0.2s' }}></div>
                </div>
                <div className="text-[11px] text-gray-600">Diffing...</div>
              </div>
            </div>
            {data.isActive && (
              <div className="absolute -right-2 top-1/2 transform -translate-y-1/2">
                <div className="bg-green-600 text-white px-2 py-1 rounded text-xs font-semibold ">
                  Optimized!
                </div>
              </div>
            )}
          </div>

          {data.isActive && (
            <div className="mt-3 bg-gray-50 border border-gray-200 rounded p-2 text-xs">
              <div className="font-semibold text-gray-900 mb-1">Processing:</div>
              <div className="text-gray-600 space-y-1">
                <div>1. Compare old vs new Virtual DOM</div>
                <div>2. Calculate minimal changes</div>
                <div>3. Batch updates together</div>
              </div>
            </div>
          )}
        </div>
      </CardContent>

      <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-brand-600" />
    </Card>
  );
}
