import { use, useState } from 'react';
import { hasPowerAt, PowerContext } from '@/context/PowerContext';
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
    /** The breakers above this room. Set: read power from PowerContext, not the canOperate prop. */
    path?: string[];
    onClick?: () => void;
  };
}

export function RoomNode({ data }: RoomNodeProps) {
  const [isLightOn, setIsLightOn] = useState(false);

  // `use` (unlike useContext) may be called inside a condition.
  const power = data.path ? use(PowerContext) : null;
  const canOperate = power && data.path ? hasPowerAt(power, data.path) : (data.canOperate ?? true);
  const effectiveLightOn = isLightOn && canOperate;

  return (
    <Card
      className={`min-w-[160px] cursor-pointer hover:shadow-lg transition-shadow ${
        effectiveLightOn ? 'border-gray-200 ' : 'border-gray-200'
      }`}
      onClick={data.onClick}
    >
      <Handle type="target" position={Position.Top} className={data.path ? 'opacity-0' : 'w-2 h-2 bg-gray-400'} />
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
          {effectiveLightOn ? 'ON' : 'OFF'}
        </Button>
        <Badge variant="outline" className="text-xs w-full justify-center">
          Room {data.roomNumber}
        </Badge>
        {data.path && (
          <code className="block rounded bg-green-50 px-2 py-1 text-center text-[11px] text-green-700">
            use(PowerContext)
          </code>
        )}
        {!canOperate && (
          <p className="text-xs text-destructive">No Power</p>
        )}
      </CardContent>
    </Card>
  );
}
