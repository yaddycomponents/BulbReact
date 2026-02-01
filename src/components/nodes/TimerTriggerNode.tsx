import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FaClock } from 'react-icons/fa';

interface TimerTriggerNodeProps {
  data: {
    label: string;
  };
}

export function TimerTriggerNode({ data }: TimerTriggerNodeProps) {
  return (
    <Card className="min-w-[180px] border-4 border-blue-500 bg-blue-50 shadow-xl cursor-grab active:cursor-grabbing">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-center gap-2 justify-center">
          <FaClock className="text-blue-600 text-2xl animate-pulse" />
          <span className="font-bold text-blue-700">{data.label}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="text-center">
        <div className="text-xs text-blue-600 font-semibold mb-2">
          ⏱️ Timer Trigger
        </div>
        <div className="text-[10px] text-gray-600 bg-white p-2 rounded border border-blue-200">
          Drag near a room to start setTimeout()
        </div>
      </CardContent>
    </Card>
  );
}
