import { useEffect, useState, useRef } from 'react';
import { Handle, Position } from '@xyflow/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FaLightbulb, FaExclamationTriangle } from 'react-icons/fa';

interface BadEffectRoomNodeProps {
  data: {
    label: string;
    roomNumber: string;
  };
  onRegister?: (triggerEffect: () => void, reset: () => void) => void;
  onRenderCountChange?: (count: number) => void;
}

export function BadEffectRoomNode({ data, onRegister, onRenderCountChange }: BadEffectRoomNodeProps) {
  const [isTriggered, setIsTriggered] = useState(false);
  const [renderCount, setRenderCount] = useState(0);
  const [isExploding, setIsExploding] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (onRegister) {
      onRegister(
        () => {
          setIsTriggered(true);
          setIsExploding(false);
        },
        () => {
          setIsTriggered(false);
          setIsExploding(false);
          setRenderCount(0);
          if (timerRef.current) {
            clearTimeout(timerRef.current);
          }
          if (onRenderCountChange) {
            onRenderCountChange(0);
          }
        }
      );
    }
  }, [onRegister, onRenderCountChange]);

  useEffect(() => {
    if (onRenderCountChange) {
      onRenderCountChange(renderCount);
    }
  }, [renderCount, onRenderCountChange]);

  // BAD: Simulating setTimeout WITHOUT cleanup - creates infinite loop!
  useEffect(() => {
    if (isTriggered && !isExploding) {
      console.log('BAD ROOM: Creating timer, current count:', renderCount);
      setTimeout(() => {
        console.log('BAD ROOM: Timer fired! Incrementing from', renderCount);
        setRenderCount(prev => {
          const newCount = prev + 1;
          console.log('BAD ROOM: New count:', newCount);

          if (newCount > 5) {
            setIsExploding(true);
          }

          return newCount;
        });
      }, 200);

      // NO cleanup function - this is the BAD pattern!
      // Timers keep running even after re-renders
    }
  }, [isTriggered, isExploding, renderCount]);

  return (
    <Card
      className={`min-w-[300px] border-4 transition-all duration-300 ${
        isExploding
          ? 'border-red-600 bg-red-100 animate-pulse shadow-2xl shadow-red-500'
          : isTriggered
          ? 'border-red-400 bg-red-50 shadow-lg'
          : 'border-red-300 bg-red-50'
      }`}
    >
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-red-500" />

      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-center gap-2">
          <FaExclamationTriangle className="text-red-600 text-xl" />
          <div className="flex-1">
            <div className="font-bold text-red-700">{data.label}</div>
            <div className="text-[10px] text-red-600">❌ WITHOUT useEffect</div>
          </div>
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        {/* Bulb */}
        <div className="flex justify-center">
          <FaLightbulb
            className={`text-5xl transition-all ${
              isTriggered ? 'text-red-400' : 'text-gray-300'
            }`}
          />
        </div>

        {/* Code */}
        <div className="bg-gray-900 p-2 rounded text-[9px] text-red-400 font-mono">
          <div>{'// 🚨 NO useEffect!'}</div>
          <div>{'setTimeout(() => {'}</div>
          <div className="pl-2">{'setState(x + 1);'}</div>
          <div>{'}, 200); // ← RUNS EVERY RENDER!'}</div>
        </div>

        {/* Status */}
        {!isTriggered && (
          <Badge variant="outline" className="w-full justify-center text-xs border-red-300">
            Waiting for trigger...
          </Badge>
        )}

        {isTriggered && !isExploding && (
          <div className="space-y-1">
            <Badge className="w-full justify-center text-xs bg-red-600 animate-pulse">
              ⚠️ A new timer every render!
            </Badge>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-700">{renderCount}</div>
              <div className="text-[10px] text-red-600">Timers started (one per render)</div>
            </div>
          </div>
        )}

        {isExploding && (
          <div className="bg-red-900 text-white p-3 rounded-lg text-center space-y-1">
            <div className="text-3xl animate-bounce">💥</div>
            <div className="font-bold">THE LOOP NEVER ENDS</div>
            <div className="text-[10px]">Every render starts a timer, and every timer causes a render. Stopped here for the demo.</div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
