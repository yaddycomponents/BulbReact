import { Handle, Position } from '@xyflow/react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface LifecycleStageNodeProps {
  data: {
    label: string;
    stage: 'render' | 'error' | 'warning' | 'explosion' | 'commit' | 'success' | 'cleanup' | 'complete';
    isActive?: boolean;
    isCompleted?: boolean;
  };
}

export function LifecycleStageNode({ data }: LifecycleStageNodeProps) {
  const getStageColor = () => {
    if (data.isActive) {
      return data.stage === 'error' || data.stage === 'explosion'
        ? 'bg-red-50 border-red-500 shadow-sm '
        : 'bg-gray-50 border-brand-500 shadow-sm ';
    }

    if (data.isCompleted) {
      return data.stage === 'error' || data.stage === 'explosion'
        ? 'bg-red-50 border-red-200'
        : 'bg-green-50 border-green-200';
    }

    switch (data.stage) {
      case 'render':
        return 'bg-gray-50 border-gray-200';
      case 'error':
      case 'explosion':
        return 'bg-red-50 border-red-200';
      case 'warning':
        return 'bg-gray-50 border-gray-200';
      case 'commit':
        return 'bg-gray-50 border-gray-200';
      case 'success':
        return 'bg-green-50 border-green-200';
      case 'cleanup':
        return 'bg-gray-50 border-gray-200';
      case 'complete':
        return 'bg-green-50 border-green-200';
      default:
        return 'bg-gray-50 border-gray-300';
    }
  };

  const getIcon = () => {
    if (data.isActive) return '→';
    if (data.stage === 'explosion') return '';
    if (data.stage === 'complete') return '';
    if (data.stage === 'error') return '';
    return '•';
  };

  return (
    <Card className={`min-w-[250px] border transition-all duration-300 ${getStageColor()}`}>
      <Handle type="target" position={Position.Top} className="w-2 h-2 bg-gray-400" />

      <CardContent className="p-3">
        <div className="flex items-center gap-2">
          <span className={`text-xl ${data.isActive ? '' : ''}`}>
            {getIcon()}
          </span>
          <span className={`text-sm ${data.isActive ? 'font-semibold' : ''}`}>
            {data.label}
          </span>
        </div>

        {data.isActive && (
          <Badge className="mt-2 w-full justify-center text-xs bg-brand-600">
            Current Step
          </Badge>
        )}

        {data.isCompleted && (
          <Badge variant="outline" className="mt-2 w-full justify-center text-xs border-green-500">
            Done
          </Badge>
        )}
      </CardContent>

      <Handle type="source" position={Position.Bottom} className="w-2 h-2 bg-gray-400" />
    </Card>
  );
}
