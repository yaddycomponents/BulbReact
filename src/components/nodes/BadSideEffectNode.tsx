import { useState, useEffect } from 'react';
import { Handle, Position } from '@xyflow/react';
import { FaLightbulb, FaExclamationTriangle } from 'react-icons/fa';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface BadSideEffectNodeProps {
  data: {
    label: string;
  };
}

export function BadSideEffectNode({ data }: BadSideEffectNodeProps) {
  const [count, setCount] = useState(0);
  const [renderCount, setRenderCount] = useState(0);

  // BAD: Side effect WITHOUT useEffect - causes infinite loop!
  // This runs on EVERY render, which triggers a state update, which causes another render...
  // setRenderCount(renderCount + 1); // COMMENTED OUT to prevent actual infinite loop
  
  useEffect(() => {
    // Track renders safely
    setRenderCount(prev => prev + 1);
  });

  return (
    <Card className="min-w-[220px] border-red-400 bg-red-50">
      <Handle type="target" position={Position.Top} className="w-2 h-2 bg-red-400" />
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-center gap-2">
          <FaExclamationTriangle className="text-red-600" size={20} />
          {data.label}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex justify-center">
          <FaLightbulb className="text-gray-300" size={40} />
        </div>
        
        <Button
          size="sm"
          variant="destructive"
          className="w-full text-xs"
          onClick={() => setCount(count + 1)}
        >
          Click Me: {count}
        </Button>
        
        <div className="bg-red-100 border-2 border-red-400 p-2 rounded">
          <div className="text-xs font-bold text-red-800 mb-1">❌ WITHOUT useEffect:</div>
          <code className="text-xs text-red-700 block mb-1">
            setRenderCount(renderCount + 1)
          </code>
          <div className="text-xs text-red-600">
            ⚠️ Runs on EVERY render → Infinite loop!
          </div>
        </div>

        <Badge variant="destructive" className="text-xs w-full justify-center">
          Renders: {renderCount} (Growing!)
        </Badge>
      </CardContent>
    </Card>
  );
}
