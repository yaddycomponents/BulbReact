import { useState, useEffect } from 'react';
import { Handle, Position } from '@xyflow/react';
import { FaLightbulb, FaCheckCircle } from 'react-icons/fa';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface GoodSideEffectNodeProps {
  data: {
    label: string;
  };
}

export function GoodSideEffectNode({ data }: GoodSideEffectNodeProps) {
  const [count, setCount] = useState(0);
  const [renderCount, setRenderCount] = useState(0);

  // GOOD: Side effect WITH useEffect and dependency array
  // Only runs when 'count' changes, not on every render
  useEffect(() => {
    setRenderCount(prev => prev + 1);
    console.log('Effect ran! Count is:', count);
    
    // Cleanup function (optional)
    return () => {
      console.log('Cleanup before next effect or unmount');
    };
  }, [count]); // Dependency array - only re-run when count changes

  return (
    <Card className="min-w-[220px] border-green-400 bg-green-50">
      <Handle type="target" position={Position.Top} className="w-2 h-2 bg-green-400" />
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-center gap-2">
          <FaCheckCircle className="text-green-600" size={20} />
          {data.label}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex justify-center">
          <FaLightbulb className="text-yellow-400" size={40} />
        </div>
        
        <Button
          size="sm"
          variant="default"
          className="w-full text-xs bg-green-600 hover:bg-green-700"
          onClick={() => setCount(count + 1)}
        >
          Click Me: {count}
        </Button>
        
        <div className="bg-green-100 border-2 border-green-400 p-2 rounded">
          <div className="text-xs font-bold text-green-800 mb-1">✅ WITH useEffect:</div>
          <code className="text-xs text-green-700 block mb-1">
            useEffect(() =&gt; {'{'}...{'}'}, [count])
          </code>
          <div className="text-xs text-green-600">
            ✓ Runs only when count changes
          </div>
        </div>

        <Badge variant="outline" className="text-xs w-full justify-center bg-green-100">
          Renders: {renderCount} (Controlled!)
        </Badge>
      </CardContent>
    </Card>
  );
}
