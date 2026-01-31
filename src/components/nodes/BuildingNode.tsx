import { Handle, Position } from '@xyflow/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FaBuilding } from 'react-icons/fa';

interface BuildingNodeProps {
  data: {
    label: string;
    isRerendering?: boolean;
  };
}

export function BuildingNode({ data }: BuildingNodeProps) {
  return (
    <Card className={`min-w-[180px] transition-all duration-300 ${
      data.isRerendering ? 'ring-4 ring-red-400 ring-opacity-75 shadow-2xl scale-105 bg-red-50' : 'bg-gray-50'
    }`}>
      <Handle type="target" position={Position.Top} className="w-2 h-2 bg-gray-400" />
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-center gap-2">
          <FaBuilding className="text-gray-600" size={20} />
          {data.label}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-xs text-gray-500 text-center">
          Building Container
        </div>
      </CardContent>
      <Handle type="source" position={Position.Bottom} className="w-2 h-2 bg-gray-400" />
    </Card>
  );
}
