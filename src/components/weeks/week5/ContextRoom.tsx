import { useState } from 'react';
import { FaLightbulb } from 'react-icons/fa';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { usePower } from './PowerContext';

interface ContextRoomProps {
  roomNumber: string;
  onShowCode?: () => void;
}

export function ContextRoom({ roomNumber, onShowCode }: ContextRoomProps) {
  const { mainPowerOn, emergencyMode } = usePower();
  const [isLightOn, setIsLightOn] = useState(false);

  const canOperate = mainPowerOn && !emergencyMode;
  const effectiveLightOn = isLightOn && canOperate;

  return (
    <Card className={`${effectiveLightOn ? 'border-yellow-300' : emergencyMode ? 'border-red-400' : ''}`}>
      <CardHeader>
        <CardTitle className="text-sm flex items-center gap-2">
          <FaLightbulb
            className={effectiveLightOn ? 'text-yellow-400' : emergencyMode ? 'text-red-400' : 'text-gray-300'}
            size={24}
          />
          Room {roomNumber}
          <Badge variant="outline" className="ml-auto">Context Connected</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Button
          size="sm"
          variant={effectiveLightOn ? 'default' : 'outline'}
          className="w-full"
          onClick={() => setIsLightOn(!isLightOn)}
          disabled={!canOperate}
        >
          {effectiveLightOn ? '💡 ON' : '⚫ OFF'}
        </Button>

        {emergencyMode && (
          <Badge variant="destructive" className="text-xs w-full justify-center">
            🚨 Emergency Mode
          </Badge>
        )}

        {!mainPowerOn && (
          <p className="text-xs text-destructive text-center">No Power</p>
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
