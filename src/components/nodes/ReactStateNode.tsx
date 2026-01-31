import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Handle, Position } from "@xyflow/react";
import { useContext, useState } from "react";
import { FaLightbulb, FaReact } from "react-icons/fa";
import { ReactUpdateContext } from "../flows/Week7Flow";

interface ReactStateNodeProps {
  data: {
    label: string;
    roomNumber: string;
  };
}

export function ReactStateNode({ data }: ReactStateNodeProps) {
  const [isLightOn, setIsLightOn] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [isHighlighted, setIsHighlighted] = useState(false);
  const { triggerUpdate } = useContext(ReactUpdateContext);

  const handleToggle = () => {
    setIsLightOn(!isLightOn);
    setClickCount((prev) => prev + 1);

    // Trigger targeted React update visualization
    triggerUpdate();

    // DevTools-style highlight effect
    setIsHighlighted(true);
    setTimeout(() => setIsHighlighted(false), 600);
  };

  return (
    <Card
      className={`min-w-[200px] border-blue-300 transition-all duration-300 ${
        isLightOn ? "bg-blue-50 shadow-lg" : "bg-white"
      } ${
        isHighlighted
          ? "ring-4 ring-blue-400 ring-opacity-75 shadow-2xl scale-105"
          : ""
      }`}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="w-2 h-2 bg-blue-400"
      />
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-center gap-2">
          <FaReact className="text-blue-500" size={20} />
          {data.label}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex justify-center">
          <FaLightbulb
            className={`transition-colors ${isLightOn ? "text-yellow-400" : "text-gray-300"}`}
            size={40}
          />
        </div>

        <Button
          size="sm"
          variant={isLightOn ? "default" : "outline"}
          className="w-full"
          onClick={handleToggle}
        >
          {isLightOn ? "💡 ON" : "⚫ OFF"}
        </Button>

        <p className="text-xs text-center text-gray-600">
          Status: {isLightOn ? "ON" : "OFF"}
        </p>

        <Badge variant="outline" className="text-xs w-full justify-center">
          React State • Clicks: {clickCount}
        </Badge>

        <div className="text-xs text-blue-700 bg-blue-100 p-2 rounded">
          ✨ Auto re-render on state change
        </div>
      </CardContent>
    </Card>
  );
}
