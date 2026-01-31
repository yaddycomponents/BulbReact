import { Handle, Position } from '@xyflow/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FaDoorOpen } from 'react-icons/fa';

interface HallNodeProps {
  data: {
    label: string;
    isRerendering?: boolean;
  };
}

export function HallNode({ data }: HallNodeProps) {
  return (
    <Card className={`min-w-[160px] transition-all duration-300 ${
      data.isRerendering ? 'ring-4 ring-orange-400 ring-opacity-75 shadow-2xl scale-105 bg-orange-50' : 'bg-gray-100'
    }`}>
      <Handle type="target" position={Position.Top} className="w-2 h-2 bg-gray-400" />
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-center gap-2">
          <FaDoorOpen className="text-gray-600" size={18} />
          {data.label}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-xs text-gray-500 text-center">
          Hall Container
        </div>
      </CardContent>
      <Handle type="source" position={Position.Bottom} className="w-2 h-2 bg-gray-400" />
    </Card>
  );
}
