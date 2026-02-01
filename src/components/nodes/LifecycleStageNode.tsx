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
        ? 'bg-red-200 border-red-600 shadow-2xl shadow-red-500 animate-pulse'
        : 'bg-yellow-200 border-yellow-600 shadow-2xl shadow-yellow-500';
    }

    if (data.isCompleted) {
      return data.stage === 'error' || data.stage === 'explosion'
        ? 'bg-red-100 border-red-400'
        : 'bg-green-100 border-green-400';
    }

    switch (data.stage) {
      case 'render':
        return 'bg-blue-50 border-blue-300';
      case 'error':
      case 'explosion':
        return 'bg-red-50 border-red-300';
      case 'warning':
        return 'bg-orange-50 border-orange-300';
      case 'commit':
        return 'bg-purple-50 border-purple-300';
      case 'success':
        return 'bg-green-50 border-green-300';
      case 'cleanup':
        return 'bg-amber-50 border-amber-300';
      case 'complete':
        return 'bg-emerald-50 border-emerald-300';
      default:
        return 'bg-gray-50 border-gray-300';
    }
  };

  const getIcon = () => {
    if (data.isActive) return '→';
    if (data.stage === 'explosion') return '💥';
    if (data.stage === 'complete') return '✅';
    if (data.stage === 'error') return '⚠️';
    return '•';
  };

  return (
    <Card className={`min-w-[250px] border-2 transition-all duration-300 ${getStageColor()}`}>
      <Handle type="target" position={Position.Top} className="w-2 h-2 bg-gray-400" />

      <CardContent className="p-3">
        <div className="flex items-center gap-2">
          <span className={`text-xl ${data.isActive ? 'animate-bounce' : ''}`}>
            {getIcon()}
          </span>
          <span className={`text-sm ${data.isActive ? 'font-bold' : ''}`}>
            {data.label}
          </span>
        </div>

        {data.isActive && (
          <Badge className="mt-2 w-full justify-center text-xs bg-yellow-600">
            Current Step
          </Badge>
        )}

        {data.isCompleted && (
          <Badge variant="outline" className="mt-2 w-full justify-center text-xs border-green-500">
            ✓ Done
          </Badge>
        )}
      </CardContent>

      <Handle type="source" position={Position.Bottom} className="w-2 h-2 bg-gray-400" />
    </Card>
  );
}
