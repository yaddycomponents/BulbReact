import { Handle, Position } from '@xyflow/react';
import { FaHome } from 'react-icons/fa';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ApartmentNodeProps {
  data: {
    label: string;
    apartmentId: string;
    hasPower: boolean;
  };
}

export function ApartmentNode({ data }: ApartmentNodeProps) {
  return (
    <Card className={`min-w-[140px] ${data.hasPower ? 'border-green-400 shadow-green-100' : 'border-gray-300'}`}>
      <Handle type="target" position={Position.Top} className="w-2 h-2 bg-purple-400" />
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-center gap-2">
          <FaHome className={data.hasPower ? 'text-green-400' : 'text-gray-400'} size={14} />
          {data.label}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Badge variant="outline" className="text-xs w-full justify-center">
          Apt {data.apartmentId}
        </Badge>
        <p className="text-xs text-center text-gray-500 mt-1">
          ⬇️ Still passing...
        </p>
      </CardContent>
      <Handle type="source" position={Position.Bottom} className="w-2 h-2 bg-green-400" />
    </Card>
  );
}
