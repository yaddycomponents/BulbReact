import { use } from 'react';
import { Handle, Position } from '@xyflow/react';
import { FaBolt } from 'react-icons/fa';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PowerContext } from '@/context/PowerContext';

interface CircuitBreakerNodeProps {
  data: {
    label: string;
    /** Left out on the Context page, where this card reads PowerContext. */
    powerOn?: boolean;
    onToggle?: () => void;
    week: number;
  };
}

export function CircuitBreakerNode({ data }: CircuitBreakerNodeProps) {
  const power = use(PowerContext);
  const powerOn = data.powerOn ?? power?.mainPowerOn ?? false;
  const onToggle = data.onToggle ?? power?.toggleMain;

  return (
    <Card className={`min-w-[200px] ${powerOn ? 'border-gray-200 shadow-sm' : 'border-gray-400'}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <FaBolt className={powerOn ? 'text-yellow-400' : 'text-gray-400'} />
            {data.label}
          </CardTitle>
          <Badge variant={powerOn ? "default" : "secondary"}>
            {powerOn ? 'ON' : 'OFF'}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Main Power</span>
          <Switch checked={powerOn} onCheckedChange={onToggle} />
        </div>
        {data.week >= 5 && (
          <p className="text-xs text-muted-foreground mt-2">
            Changes the value in PowerContext
          </p>
        )}
      </CardContent>
      <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-gray-200" />
    </Card>
  );
}
