import { Handle, Position } from '@xyflow/react';
import { FaDoorOpen } from 'react-icons/fa';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface HallwayNodeProps {
  data: {
    label: string;
    hallwayId: string;
    hasPower: boolean;
  };
}

export function HallwayNode({ data }: HallwayNodeProps) {
  return (
    <Card className={`min-w-[160px] ${data.hasPower ? 'border-purple-400 shadow-purple-100' : 'border-gray-300'}`}>
      <Handle type="target" position={Position.Top} className="w-2 h-2 bg-blue-400" />
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-center gap-2">
          <FaDoorOpen className={data.hasPower ? 'text-purple-400' : 'text-gray-400'} size={16} />
          {data.label}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-1">
        <Badge variant="outline" className="text-xs w-full justify-center">
          {data.hallwayId}
        </Badge>
        <div className="text-xs text-center text-gray-500">
          ⬇️ Pass through only
        </div>
      </CardContent>
      <Handle type="source" position={Position.Bottom} className="w-2 h-2 bg-purple-400" />
    </Card>
  );
}
