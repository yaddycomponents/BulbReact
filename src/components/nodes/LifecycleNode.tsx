import { Handle, Position } from '@xyflow/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface LifecycleNodeProps {
  data: {
    label: string;
    phase: 'mount' | 'update' | 'unmount';
    description: string;
  };
}

export function LifecycleNode({ data }: LifecycleNodeProps) {
  const getPhaseColor = () => {
    switch (data.phase) {
      case 'mount':
        return 'bg-green-50 border-green-300';
      case 'update':
        return 'bg-blue-50 border-blue-300';
      case 'unmount':
        return 'bg-red-50 border-red-300';
    }
  };

  const getPhaseIcon = () => {
    switch (data.phase) {
      case 'mount':
        return '🌱';
      case 'update':
        return '🔄';
      case 'unmount':
        return '💀';
    }
  };

  return (
    <Card className={`min-w-[200px] ${getPhaseColor()}`}>
      <Handle type="target" position={Position.Top} className="w-2 h-2 bg-gray-400" />
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-center gap-2">
          <span className="text-xl">{getPhaseIcon()}</span>
          {data.label}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-gray-600">{data.description}</p>
        <Badge variant="outline" className="mt-2 text-xs w-full justify-center">
          {data.phase.toUpperCase()} Phase
        </Badge>
      </CardContent>
      <Handle type="source" position={Position.Bottom} className="w-2 h-2 bg-gray-400" />
    </Card>
  );
}
