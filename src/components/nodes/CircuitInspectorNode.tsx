import { ScanSearch } from 'lucide-react';
import { Handle, Position } from '@xyflow/react';
import { Card, CardContent } from '@/components/ui/card';

interface CircuitInspectorNodeProps {
  data: {
    label: string;
    isActive?: boolean;
    timing: 'before' | 'after';
  };
}

export function CircuitInspectorNode({ data }: CircuitInspectorNodeProps) {
  return (
    <Card className={`min-w-[240px] border-2 transition-all ${
      data.isActive
        ? 'border-brand-500 bg-gray-50 shadow-sm '
        : 'border-gray-400 bg-gray-50'
    }`}>
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-brand-600" />

      <CardContent className="p-4">
        <div className="text-center">
          <div className="font-semibold text-gray-900 mb-2">{data.label}</div>
          <div className="text-xs text-gray-600 mb-3">
            Measures {data.timing === 'before' ? 'BEFORE' : 'AFTER'} paint
          </div>

          {/* Inspector visualization */}
          <div className="flex justify-center items-center mb-3">
            <div className={`relative w-20 h-20 rounded-full border-2 transition-all ${
              data.isActive
                ? 'border-brand-500 bg-gray-50'
                : 'border-gray-400 bg-gray-100'
            }`}>
              <div className="absolute inset-0 flex items-center justify-center">
                <ScanSearch className="size-8 text-gray-600" strokeWidth={1.75} />
              </div>
              {data.isActive && (
                <div className="absolute inset-0 border border-gray-200 rounded-full "></div>
              )}
            </div>
          </div>

          {data.isActive ? (
            <div className={`rounded px-3 py-2 ${
              data.timing === 'before'
                ? 'bg-green-50 border border-green-200'
                : 'bg-gray-50 border border-gray-200'
            }`}>
              <div className={`text-xs font-semibold ${
                data.timing === 'before' ? 'text-green-700' : 'text-gray-900'
              }`}>
                {data.timing === 'before' ? 'useLayoutEffect' : 'useEffect'}
              </div>
              <div className={`text-[10px] mt-1 ${
                data.timing === 'before' ? 'text-green-700' : 'text-gray-600'
              }`}>
                {data.timing === 'before'
                  ? 'Measuring before user sees'
                  : 'Measuring after user sees'}
              </div>
            </div>
          ) : (
            <div className="text-xs text-gray-600">Waiting...</div>
          )}
        </div>
      </CardContent>

      <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-brand-600" />
    </Card>
  );
}
