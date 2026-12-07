import { useEffect, useState } from 'react';
import { Handle, Position } from '@xyflow/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FaLightbulb, FaCheckCircle } from 'react-icons/fa';

interface GoodEffectRoomNodeProps {
  data: {
    label: string;
    roomNumber: string;
  };
  onRegister?: (triggerEffect: () => void, reset: () => void) => void;
  onRenderCountChange?: (count: number) => void;
}

export function GoodEffectRoomNode({ data, onRegister, onRenderCountChange }: GoodEffectRoomNodeProps) {
  const [isTriggered, setIsTriggered] = useState(false);
  const [lightOn, setLightOn] = useState(false);
  const [renderCount, setRenderCount] = useState(0);

  useEffect(() => {
    if (onRegister) {
      onRegister(
        () => {
          setIsTriggered(true);
        },
        () => {
          setIsTriggered(false);
          setLightOn(false);
          setRenderCount(0);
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

  // GOOD: the side effect lives in useEffect, so it runs after a render
  // and only when `isTriggered` changes - not on every render.
  // `renderCount` here counts timers started, which stays at 1.
  useEffect(() => {
    if (!isTriggered) return;

    const timer = setTimeout(() => {
      setLightOn(true);
      setRenderCount(1);
    }, 500);

    // Cleanup: if `isTriggered` changes or the room unmounts before the
    // timer fires, the pending timer is cancelled.
    return () => clearTimeout(timer);
  }, [isTriggered]);

  return (
    <Card
      className={`min-w-[300px] border-2 transition-all duration-300 ${
        lightOn
          ? 'border-green-500 bg-green-50 shadow-sm '
          : isTriggered
          ? 'border-green-200 bg-green-50 shadow-sm'
          : 'border-green-200 bg-green-50'
      }`}
    >
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-green-600" />

      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-center gap-2">
          <FaCheckCircle className="text-green-700 text-xl" />
          <div className="flex-1">
            <div className="font-semibold text-green-700">{data.label}</div>
            <div className="text-[11px] text-green-700">WITH useEffect</div>
          </div>
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        {/* Bulb */}
        <div className="flex justify-center">
          <FaLightbulb
            className={`text-5xl transition-all duration-500 ${
              lightOn
                ? 'text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.8)]'
                : isTriggered
                ? 'text-green-500'
                : 'text-gray-300'
            }`}
          />
        </div>

        {/* Code */}
        <div className="bg-gray-900 p-2 rounded text-[11px] text-gray-100 font-mono">
          <div>{'useEffect(() => {'}</div>
          <div className="pl-2">{'const timer = setTimeout(() => {'}</div>
          <div className="pl-4">{'setState(x + 1);'}</div>
          <div className="pl-2">{'}, 500);'}</div>
          <div className="pl-2">{'return () => clearTimeout(timer);'}</div>
          <div>{'}, [trigger]); // ← Only when trigger changes!'}</div>
        </div>

        {/* Status */}
        {!isTriggered && (
          <Badge variant="outline" className="w-full justify-center text-xs border-green-200">
            Waiting for trigger...
          </Badge>
        )}

        {isTriggered && !lightOn && (
          <Badge className="w-full justify-center text-xs bg-green-600">
            ⏳ Timer running (once)...
          </Badge>
        )}

        {lightOn && (
          <div className="space-y-1">
            <Badge className="w-full justify-center text-xs bg-green-600">
              Effect completed successfully!
            </Badge>
            <div className="text-center">
              <div className="text-2xl font-semibold text-green-700">{renderCount}</div>
              <div className="text-[11px] text-green-700">
                Timers started (stays at 1)
              </div>
            </div>
            <div className="bg-green-50 border border-green-200 p-2 rounded text-[11px] text-green-700 text-center">
              No loop! The effect ran once, because trigger changed once.<br/>
              Cleanup cancels the timer if trigger changes again first.
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
