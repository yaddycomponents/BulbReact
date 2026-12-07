import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FaClock } from 'react-icons/fa';

interface TimerTriggerNodeProps {
  data: {
    label: string;
  };
}

export function TimerTriggerNode({ data }: TimerTriggerNodeProps) {
  return (
    <Card className="min-w-[180px] border border-gray-300 bg-white shadow-sm cursor-grab active:cursor-grabbing">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-center gap-2 justify-center">
          <FaClock className="text-gray-600 text-2xl " />
          <span className="font-semibold text-gray-900">{data.label}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="text-center">
        <div className="text-xs text-gray-600 font-semibold mb-2">
          ⏱Timer Trigger
        </div>
        <div className="text-[11px] text-gray-600 bg-white p-2 rounded border border-gray-200">
          Drag near a room to start setTimeout()
        </div>
      </CardContent>
    </Card>
  );
}
