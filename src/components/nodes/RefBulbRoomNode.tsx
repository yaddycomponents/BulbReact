import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useRef } from "react";
import { FaLightbulb } from "react-icons/fa";

interface RefBulbRoomNodeProps {
  data: {
    label: string;
    roomNumber: string;
  };
}

export function RefBulbRoomNode({ data }: RefBulbRoomNodeProps) {
  const bulbRef = useRef<HTMLDivElement>(null);

  const changeBulbColor = (color: string) => {
    if (bulbRef.current) {
      bulbRef.current.style.color = color;
      bulbRef.current.style.filter = `drop-shadow(0 0 10px ${color})`;
    }
  };

  return (
    <Card className="min-w-[280px] border-2 border-yellow-300 shadow-lg">
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2">
          <div
            ref={bulbRef}
            style={{ color: "#facc15", transition: "all 0.3s" }}
          >
            <FaLightbulb size={32} />
          </div>
          {data.label}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <Button
            onClick={() => changeBulbColor("#facc15")}
            className="bg-yellow-400 hover:bg-yellow-500 text-black"
            size="sm"
          >
            💛 Yellow
          </Button>
          <Button
            onClick={() => changeBulbColor("#ef4444")}
            className="bg-red-500 hover:bg-red-600"
            size="sm"
          >
            ❤️ Red
          </Button>
          <Button
            onClick={() => changeBulbColor("#3b82f6")}
            className="bg-blue-500 hover:bg-blue-600"
            size="sm"
          >
            💙 Blue
          </Button>
          <Button
            onClick={() => changeBulbColor("#22c55e")}
            className="bg-green-500 hover:bg-green-600"
            size="sm"
          >
            💚 Green
          </Button>
        </div>
        <Badge
          variant="outline"
          className="w-full justify-center text-xs bg-purple-50 text-purple-700 border-purple-300"
        >
          📝 useRef - No re-render!
        </Badge>
        <Badge variant="outline" className="w-full justify-center text-xs">
          Room {data.roomNumber}
        </Badge>
      </CardContent>
    </Card>
  );
}
