import { Handle, Position } from '@xyflow/react';
import { FaBuilding } from 'react-icons/fa';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface FloorNodeProps {
  data: {
    label: string;
    floorNumber: number;
    hasPower: boolean;
  };
}

export function FloorNode({ data }: FloorNodeProps) {
  return (
    <Card className={`min-w-[200px] ${data.hasPower ? 'border-blue-400 shadow-blue-200 shadow-md' : 'border-gray-300'}`}>
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-yellow-400" />
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2">
          <FaBuilding className={data.hasPower ? 'text-blue-400' : 'text-gray-400'} />
          {data.label}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="bg-yellow-50 border border-yellow-200 rounded p-2">
          <p className="text-xs font-semibold text-yellow-700">⬇️ Receives:</p>
          <code className="text-xs text-yellow-900">mainPowerOn={data.hasPower ? 'true' : 'false'}</code>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded p-2">
          <p className="text-xs font-semibold text-blue-700">⬇️ Passes Down:</p>
          <code className="text-xs text-blue-900">canOperate={data.hasPower ? 'true' : 'false'}</code>
        </div>
        <Badge variant="outline" className="text-xs w-full justify-center">
          Intermediate Layer
        </Badge>
      </CardContent>
      <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-blue-400" />
    </Card>
  );
}
