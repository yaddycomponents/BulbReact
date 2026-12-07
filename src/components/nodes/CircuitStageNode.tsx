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

const phaseClass = 'bg-gray-100 text-gray-700';

export function CircuitStageNode({ data }: CircuitStageNodeProps) {
  const getStageColor = () => {
    if (data.isActive) return 'bg-brand-25 border-brand-500 shadow-sm';
    if (data.isCompleted) return 'bg-green-50 border-green-200';

    return 'bg-white border-gray-200';
  };



  return (
    <Card className={`min-w-[250px] max-w-[300px] transition-all duration-300 ${getStageColor()}`}>
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-gray-400" />
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-center gap-2">
          <div className="flex-1">
            {data.phase && (
              <span className={`mb-1 block w-fit rounded-full px-2 py-0.5 text-[11px] font-semibold ${phaseClass}`}>
                {data.phase}
              </span>
            )}
            {data.label}
            {data.isActive && (
              <span className="ml-2 text-xs text-gray-600 ">← Current</span>
            )}
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-gray-700 mb-2">{data.description}</p>
        {data.code && (
          <pre className="text-[11px] bg-gray-900 text-gray-100 p-2 rounded overflow-x-auto">
            {data.code}
          </pre>
        )}
        <Badge
          variant={data.isCompleted ? "default" : "outline"}
          className={`mt-2 text-xs w-full justify-center ${data.isCompleted ? 'bg-green-600' : ''}`}
        >
          {data.isCompleted ? 'Completed' : 'Waiting...'}
        </Badge>
      </CardContent>
      <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-gray-400" />
    </Card>
  );
}
