import { useState, useEffect } from 'react';
import { FaBolt } from 'react-icons/fa';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface PowerMeterProps {
  activeRooms: number;
}

export function PowerMeter({ activeRooms }: PowerMeterProps) {
  const [totalUsage, setTotalUsage] = useState(0);
  const [usageHistory, setUsageHistory] = useState<number[]>([]);

  useEffect(() => {
    const usage = activeRooms * 60;
    setTotalUsage(usage);

    const interval = setInterval(() => {
      setUsageHistory((prev) => [...prev, usage].slice(-10));
    }, 1000);

    return () => clearInterval(interval);
  }, [activeRooms]);

  return (
    <Card className="border-gray-200">
      <CardHeader>
        <CardTitle className="text-sm flex items-center gap-2">
          <FaBolt className="text-gray-600" />
          Power Consumption Meter
          <Badge variant="outline" className="ml-auto">Live Monitoring</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div>
          <p className="text-2xl font-semibold">{totalUsage}W</p>
          <p className="text-xs text-muted-foreground">
            {activeRooms} room{activeRooms !== 1 ? 's' : ''} active
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold mb-1">Usage History (last 10s)</p>
          <div className="flex gap-1 flex-wrap">
            {usageHistory.map((w, i) => (
              <Badge key={i} variant="secondary" className="text-xs">
                {w}W
              </Badge>
            ))}
          </div>
        </div>

        <Badge variant="outline" className="text-xs">
          useEffect: Reacts to activeRooms changes
        </Badge>
      </CardContent>
    </Card>
  );
}
