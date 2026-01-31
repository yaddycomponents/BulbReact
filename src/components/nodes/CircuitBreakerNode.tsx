import { Handle, Position } from '@xyflow/react';
import { FaBolt } from 'react-icons/fa';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface CircuitBreakerNodeProps {
  data: {
    label: string;
    powerOn: boolean;
    onToggle: () => void;
    week: number;
  };
}

export function CircuitBreakerNode({ data }: CircuitBreakerNodeProps) {
  return (
    <Card className={`min-w-[200px] ${data.powerOn ? 'border-yellow-400 shadow-yellow-200 shadow-lg' : 'border-gray-400'}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <FaBolt className={data.powerOn ? 'text-yellow-400' : 'text-gray-400'} />
            {data.label}
          </CardTitle>
          <Badge variant={data.powerOn ? "default" : "secondary"}>
            {data.powerOn ? 'ON' : 'OFF'}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Main Power</span>
          <Switch checked={data.powerOn} onCheckedChange={data.onToggle} />
        </div>
        {data.week >= 5 && (
          <p className="text-xs text-muted-foreground mt-2">
            Context Provider
          </p>
        )}
      </CardContent>
      <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-yellow-400" />
    </Card>
  );
}
