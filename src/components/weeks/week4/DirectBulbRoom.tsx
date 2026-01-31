import { useRef } from 'react';
import { FaLightbulb } from 'react-icons/fa';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface DirectBulbRoomProps {
  roomNumber: string;
  onShowCode?: () => void;
}

export function DirectBulbRoom({ roomNumber, onShowCode }: DirectBulbRoomProps) {
  const bulbRef = useRef<HTMLDivElement>(null);

  const changeBulbColor = (color: string) => {
    if (bulbRef.current) {
      bulbRef.current.style.color = color;
      bulbRef.current.style.filter = `drop-shadow(0 0 20px ${color})`;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm flex items-center gap-2">
          <div ref={bulbRef} className="transition-all duration-300">
            <FaLightbulb size={24} />
          </div>
          Room {roomNumber}
          <Badge variant="outline" className="ml-auto">Direct Control</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => changeBulbColor('#fbbf24')}
            className="text-xs"
          >
            💛 Yellow
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => changeBulbColor('#ef4444')}
            className="text-xs"
          >
            ❤️ Red
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => changeBulbColor('#3b82f6')}
            className="text-xs"
          >
            💙 Blue
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => changeBulbColor('#22c55e')}
            className="text-xs"
          >
            💚 Green
          </Button>
        </div>

        <Badge variant="secondary" className="text-xs w-full justify-center">
          useRef (no re-render!)
        </Badge>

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
