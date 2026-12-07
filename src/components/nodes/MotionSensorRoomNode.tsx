import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { FaLightbulb, FaWalking } from "react-icons/fa";

interface MotionSensorRoomNodeProps {
  data: {
    label: string;
    roomNumber: string;
  };
  onRegister?: (setMotionDetected: (detected: boolean) => void) => void;
}

export function MotionSensorRoomNode({
  data,
  onRegister,
}: MotionSensorRoomNodeProps) {
  const [isLightOn, setIsLightOn] = useState(false);
  const [motionDetected, setMotionDetected] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [showPerson, setShowPerson] = useState(false);

  useEffect(() => {
    if (onRegister) {
      onRegister(setMotionDetected);
    }
  }, [onRegister]);

  useEffect(() => {
    if (motionDetected) {
      setShowPerson(true);
      setIsLightOn(true);
      setCountdown(5);

      const countdownInterval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(countdownInterval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      const timer = setTimeout(() => {
        setIsLightOn(false);
        setMotionDetected(false);
        setShowPerson(false);
      }, 5000);

      return () => {
        clearTimeout(timer);
        clearInterval(countdownInterval);
      };
    }
  }, [motionDetected]);

  return (
    <Card className="min-w-[240px] border border-gray-200 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2">
          <div className="relative">
            <FaLightbulb
              className={`transition-all duration-300 ${isLightOn ? "text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.8)]" : "text-gray-400"}`}
              size={40}
            />
          </div>
          {data.label}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="relative h-16 bg-gray-100 rounded-lg border border-dashed border-gray-300 flex items-center justify-center">
          {showPerson && (
            <FaWalking className="text-gray-600 " size={32} />
          )}
          {!showPerson && (
            <p className="text-xs text-gray-400">Motion Detection Zone</p>
          )}
        </div>

        <Badge
          variant="outline"
          className="w-full justify-center text-xs bg-gray-50 text-gray-900 border-gray-200"
        >
          Drag person node near this room
        </Badge>

        {motionDetected && (
          <div className="space-y-1">
            <Badge
              variant="outline"
              className="w-full justify-center bg-gray-50 text-gray-900 border-gray-200 "
            >
              Motion Detected!
            </Badge>
            <Badge
              variant="outline"
              className="w-full justify-center bg-green-50 text-green-700 border-green-200"
            >
              Auto OFF in {countdown}s
            </Badge>
          </div>
        )}

        <Badge
          variant="outline"
          className="w-full justify-center text-xs bg-gray-50 text-gray-900"
        >
          useEffect Hook
        </Badge>
      </CardContent>
    </Card>
  );
}
