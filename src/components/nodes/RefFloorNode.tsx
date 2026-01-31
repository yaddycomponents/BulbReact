import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useRef } from "react";
import { FaBuilding, FaLightbulb } from "react-icons/fa";

interface RefFloorNodeProps {
  data: {
    label: string;
    floorNumber: number;
    bulbColor: string;
    onSelectFloor: (floorNumber: number) => void;
  };
}

export function RefFloorNode({ data }: RefFloorNodeProps) {
  const bulbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bulbRef.current && data.bulbColor) {
      bulbRef.current.style.color = data.bulbColor;
      bulbRef.current.style.filter = `drop-shadow(0 0 10px ${data.bulbColor})`;
    }
  }, [data.bulbColor]);

  return (
    <Card
      className="min-w-[280px] border-2 border-yellow-400 shadow-lg cursor-pointer hover:shadow-xl transition-all hover:scale-105"
      onClick={() => data.onSelectFloor(data.floorNumber)}
    >
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2">
          <FaBuilding className="text-blue-500" size={24} />
          {data.label}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex items-center justify-center p-4 bg-gray-50 rounded-lg">
          <div ref={bulbRef} className="transition-all duration-300">
            <FaLightbulb size={48} />
          </div>
        </div>
        <Badge
          variant="outline"
          className="w-full justify-center text-xs bg-yellow-50 text-yellow-700 border-yellow-300"
        >
          📝 Click to change bulb color
        </Badge>
        <Badge
          variant="outline"
          className="w-full justify-center text-xs bg-purple-50 text-purple-700"
        >
          useRef - Floor {data.floorNumber}
        </Badge>
      </CardContent>
    </Card>
  );
}
