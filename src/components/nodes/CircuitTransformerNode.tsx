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
        ? 'border-purple-500 bg-purple-50 shadow-2xl shadow-purple-300'
        : 'border-gray-400 bg-gray-50'
    }`}>
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-purple-500" />

      <CardContent className="p-4">
        <div className="text-center">
          <div className="font-bold text-purple-700 mb-2">{data.label}</div>
          <div className="text-xs text-purple-600 mb-3">Power Optimizer / Diff Engine</div>

          {/* Transformer visualization */}
          <div className="relative">
            <div className={`mx-auto w-32 h-24 border-4 rounded-lg transition-all ${
              data.isActive
                ? 'border-purple-600 bg-purple-200'
                : 'border-gray-400 bg-gray-200'
            }`}>
              <div className="h-full flex flex-col justify-center items-center">
                <div className="text-xs font-bold text-purple-700 mb-1">VIRTUAL DOM</div>
                <div className="flex gap-1 mb-1">
                  <div className={`w-3 h-3 rounded ${data.isActive ? 'bg-purple-500 animate-pulse' : 'bg-gray-400'}`}></div>
                  <div className={`w-3 h-3 rounded ${data.isActive ? 'bg-purple-500 animate-pulse' : 'bg-gray-400'}`} style={{ animationDelay: '0.1s' }}></div>
                  <div className={`w-3 h-3 rounded ${data.isActive ? 'bg-purple-500 animate-pulse' : 'bg-gray-400'}`} style={{ animationDelay: '0.2s' }}></div>
                </div>
                <div className="text-[10px] text-purple-600">⚡ Diffing...</div>
              </div>
            </div>
            {data.isActive && (
              <div className="absolute -right-2 top-1/2 transform -translate-y-1/2">
                <div className="bg-green-500 text-white px-2 py-1 rounded text-xs font-bold animate-pulse">
                  Optimized!
                </div>
              </div>
            )}
          </div>

          {data.isActive && (
            <div className="mt-3 bg-purple-100 border border-purple-300 rounded p-2 text-xs">
              <div className="font-semibold text-purple-700 mb-1">🔧 Processing:</div>
              <div className="text-purple-600 space-y-1">
                <div>1. Compare old vs new Virtual DOM</div>
                <div>2. Calculate minimal changes</div>
                <div>3. Batch updates together</div>
              </div>
            </div>
          )}
        </div>
      </CardContent>

      <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-purple-500" />
    </Card>
  );
}
