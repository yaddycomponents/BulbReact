import { useState } from 'react';
import { Handle, Position } from '@xyflow/react';
import { FaLightbulb } from 'react-icons/fa';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface RoomNodeProps {
  data: {
    label: string;
    roomNumber: string;
    canOperate?: boolean;
    onClick?: () => void;
  };
}

export function RoomNode({ data }: RoomNodeProps) {
  const [isLightOn, setIsLightOn] = useState(false);

  const canOperate = data.canOperate !== undefined ? data.canOperate : true;
  const effectiveLightOn = isLightOn && canOperate;

  return (
    <Card
      className={`min-w-[160px] cursor-pointer hover:shadow-lg transition-shadow ${
        effectiveLightOn ? 'border-yellow-300 shadow-yellow-100' : 'border-gray-200'
      }`}
      onClick={data.onClick}
    >
      <Handle type="target" position={Position.Top} className="w-2 h-2 bg-gray-400" />
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-center gap-2">
          <FaLightbulb
            className={`transition-colors ${
              effectiveLightOn ? 'text-yellow-400' : 'text-gray-300'
            }`}
            size={24}
          />
          {data.label}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <Button
          size="sm"
          variant={effectiveLightOn ? "default" : "outline"}
          className="w-full text-xs"
          onClick={(e) => {
            e.stopPropagation();
            if (canOperate) setIsLightOn(!isLightOn);
          }}
          disabled={!canOperate}
        >
          {effectiveLightOn ? '💡 ON' : '⚫ OFF'}
        </Button>
        <Badge variant="outline" className="text-xs w-full justify-center">
          Room {data.roomNumber}
        </Badge>
        {!canOperate && (
          <p className="text-xs text-destructive">No Power</p>
        )}
      </CardContent>
    </Card>
  );
}
