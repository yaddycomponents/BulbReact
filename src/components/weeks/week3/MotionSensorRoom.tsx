import { useState, useEffect } from 'react';
import { FaLightbulb, FaWalking } from 'react-icons/fa';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface MotionSensorRoomProps {
  roomNumber: string;
  onShowCode?: () => void;
}

export function MotionSensorRoom({ roomNumber, onShowCode }: MotionSensorRoomProps) {
  const [isLightOn, setIsLightOn] = useState(false);
  const [motionDetected, setMotionDetected] = useState(false);
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    if (motionDetected) {
      setIsLightOn(true);
      setCountdown(5);

      const timer = setTimeout(() => {
        setIsLightOn(false);
        setMotionDetected(false);
        setCountdown(0);
      }, 5000);

      const interval = setInterval(() => {
        setCountdown((prev) => Math.max(0, prev - 1));
      }, 1000);

      return () => {
        clearTimeout(timer);
        clearInterval(interval);
      };
    }
  }, [motionDetected]);

  return (
    <Card className={`${isLightOn ? 'border-yellow-300 shadow-yellow-100' : ''}`}>
      <CardHeader>
        <CardTitle className="text-sm flex items-center gap-2">
          <FaLightbulb className={isLightOn ? 'text-yellow-400' : 'text-gray-300'} size={24} />
          Room {roomNumber}
          <Badge variant="outline" className="ml-auto">Motion Sensor</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Button
          size="sm"
          variant="outline"
          className="w-full"
          onClick={() => setMotionDetected(true)}
          disabled={motionDetected}
        >
          <FaWalking className="mr-2" />
          Simulate Motion
        </Button>

        {motionDetected && (
          <div className="text-center space-y-1">
            <p className="text-xs text-muted-foreground">Auto OFF in {countdown}s</p>
            <Badge variant="secondary" className="text-xs">
              useEffect Running
            </Badge>
          </div>
        )}

        <Button
          size="sm"
          variant="ghost"
          className="w-full text-xs"
          onClick={onShowCode}
        >
          View Code
        </Button>
      </CardContent>
    </Card>
  );
}
