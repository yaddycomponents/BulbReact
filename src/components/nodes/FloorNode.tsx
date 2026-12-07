import { Handle, Position } from '@xyflow/react';
import { FaBuilding } from 'react-icons/fa';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface FloorNodeProps {
  data: {
    label: string;
    floorNumber: number;
    hasPower: boolean;
    /** On the Context page floors no longer pass power down. */
    mode?: 'props' | 'context';
  };
}

export function FloorNode({ data }: FloorNodeProps) {
  return (
    <Card className={`min-w-[200px] ${data.hasPower ? 'border-gray-200 shadow-sm' : 'border-gray-300'}`}>
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-gray-200" />
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2">
          <FaBuilding className={data.hasPower ? 'text-gray-600' : 'text-gray-400'} />
          {data.label}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {data.mode === 'context' ? (
          <div className="rounded border border-gray-200 bg-gray-50 p-2 text-xs text-gray-600">
            <p className="font-semibold text-gray-700">No power props</p>
            <p>Just renders its rooms. They read the power from Context.</p>
          </div>
        ) : (
        <>
        <div className="bg-gray-50 border border-gray-200 rounded p-2">
          <p className="text-xs font-semibold text-gray-900">Receives:</p>
          <code className="text-xs text-gray-900">mainPowerOn={data.hasPower ? 'true' : 'false'}</code>
        </div>
        <div className="bg-gray-50 border border-gray-200 rounded p-2">
          <p className="text-xs font-semibold text-gray-900">Passes Down:</p>
          <code className="text-xs text-gray-900">canOperate={data.hasPower ? 'true' : 'false'}</code>
        </div>
        </>
        )}
        <Badge variant="outline" className="text-xs w-full justify-center">
          {data.mode === 'context' ? 'Not involved' : 'Intermediate Layer'}
        </Badge>
      </CardContent>
      <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-gray-200" />
    </Card>
  );
}
