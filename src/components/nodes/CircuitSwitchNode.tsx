import { Handle, Position } from '@xyflow/react';
import { Card, CardContent } from '@/components/ui/card';

interface CircuitSwitchNodeProps {
  data: {
    label: string;
    onToggle?: (isOn: boolean) => void;
    isOn?: boolean;
  };
}

export function CircuitSwitchNode({ data }: CircuitSwitchNodeProps) {
  const isOn = data.isOn || false;

  const handleToggle = () => {
    if (data.onToggle) {
      data.onToggle(!isOn);
    }
  };

  return (
    <Card className="min-w-[200px] border border-gray-300 bg-white">
      <CardContent className="p-4">
        <div className="text-center mb-3">
          <div className="font-semibold text-gray-900 mb-1">{data.label}</div>
          <div className="text-xs text-gray-600">User Interaction</div>
        </div>

        <div
          onClick={handleToggle}
          className={`relative w-16 h-32 mx-auto border-2 rounded-lg cursor-pointer transition-all ${
            isOn ? 'bg-brand-600 border-brand-600' : 'bg-gray-200 border-gray-300'
          }`}
        >
          <div
            className={`absolute w-8 h-12 bg-white rounded shadow-md transition-all ${
              isOn ? 'top-2 left-3' : 'bottom-2 left-3'
            }`}
          >
            <div className="text-center mt-3 font-semibold text-xs">
              {isOn ? 'ON' : 'OFF'}
            </div>
          </div>
        </div>

        <div className="text-xs text-center mt-2 text-gray-900 font-semibold">
          {isOn ? 'Circuit Active!' : 'Click to start'}
        </div>
      </CardContent>

      <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-brand-600" />
    </Card>
  );
}
