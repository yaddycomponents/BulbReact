import { Handle, Position } from '@xyflow/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface CircuitStageNodeProps {
  data: {
    label: string;
    stage: 'click' | 'handler' | 'setState' | 'render' | 'virtualDOM' | 'reconcile' | 'commit' | 'cleanup' | 'effect' | 'result';
    description: string;
    /** Which phase of React's update this step belongs to (react.dev's Trigger → Render → Commit). */
    phase?: 'Trigger' | 'Render' | 'Commit' | 'After commit';
    code?: string;
    isActive?: boolean;
    isCompleted?: boolean;
  };
}

const phaseClass = {
  Trigger: 'bg-blue-100 text-blue-800',
  Render: 'bg-brand-100 text-brand-800',
  Commit: 'bg-emerald-100 text-emerald-800',
  'After commit': 'bg-amber-100 text-amber-800',
} as const;

export function CircuitStageNode({ data }: CircuitStageNodeProps) {
  const getStageColor = () => {
    if (data.isActive) return 'bg-yellow-100 border-yellow-500 border-2 shadow-lg shadow-yellow-200';
    if (data.isCompleted) return 'bg-green-100 border-green-400';

    switch (data.stage) {
      case 'click':
        return 'bg-blue-50 border-blue-300';
      case 'handler':
        return 'bg-purple-50 border-purple-300';
      case 'setState':
        return 'bg-pink-50 border-pink-300';
      case 'render':
        return 'bg-indigo-50 border-indigo-300';
      case 'virtualDOM':
        return 'bg-cyan-50 border-cyan-300';
      case 'reconcile':
        return 'bg-teal-50 border-teal-300';
      case 'commit':
        return 'bg-emerald-50 border-emerald-300';
      case 'cleanup':
        return 'bg-orange-50 border-orange-300';
      case 'effect':
        return 'bg-amber-50 border-amber-300';
      case 'result':
        return 'bg-green-50 border-green-300';
      default:
        return 'bg-gray-50 border-gray-300';
    }
  };

  const getStageIcon = () => {
    switch (data.stage) {
      case 'click':
        return '👆';
      case 'handler':
        return '⚡';
      case 'setState':
        return '📝';
      case 'render':
        return '🔄';
      case 'virtualDOM':
        return '🌳';
      case 'reconcile':
        return '🔍';
      case 'commit':
        return '✍️';
      case 'cleanup':
        return '🧹';
      case 'effect':
        return '⚙️';
      case 'result':
        return '💡';
      default:
        return '•';
    }
  };

  return (
    <Card className={`min-w-[250px] max-w-[300px] transition-all duration-300 ${getStageColor()}`}>
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-gray-400" />
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-center gap-2">
          <span className="text-2xl">{getStageIcon()}</span>
          <div className="flex-1">
            {data.phase && (
              <span className={`mb-1 block w-fit rounded-full px-2 py-0.5 text-[10px] font-semibold ${phaseClass[data.phase]}`}>
                {data.phase}
              </span>
            )}
            {data.label}
            {data.isActive && (
              <span className="ml-2 text-xs text-yellow-600 animate-pulse">← Current</span>
            )}
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-gray-700 mb-2">{data.description}</p>
        {data.code && (
          <pre className="text-[10px] bg-gray-900 text-green-400 p-2 rounded overflow-x-auto">
            {data.code}
          </pre>
        )}
        <Badge
          variant={data.isCompleted ? "default" : "outline"}
          className={`mt-2 text-xs w-full justify-center ${data.isCompleted ? 'bg-green-600' : ''}`}
        >
          {data.isCompleted ? '✓ Completed' : 'Waiting...'}
        </Badge>
      </CardContent>
      <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-gray-400" />
    </Card>
  );
}
