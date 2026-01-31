import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Handle, Position } from "@xyflow/react";
import { useEffect, useReducer, useState } from "react";
import { FaHandPaper, FaLightbulb, FaMicrophone } from "react-icons/fa";

interface VoiceControlNodeProps {
  data: {
    label: string;
    roomNumber: string;
  };
}

type LightState = {
  isOn: boolean;
  brightness: number;
  color: string;
  commandHistory: string[];
};

type LightAction =
  | { type: "TOGGLE" }
  | { type: "TURN_ON" }
  | { type: "TURN_OFF" }
  | { type: "CLAP" }
  | { type: "VOICE_COMMAND"; command: string }
  | { type: "SET_BRIGHTNESS"; value: number }
  | { type: "SET_COLOR"; color: string };

function lightReducer(state: LightState, action: LightAction): LightState {
  switch (action.type) {
    case "TOGGLE":
      return {
        ...state,
        isOn: !state.isOn,
        commandHistory: [...state.commandHistory, "Toggle"].slice(-3),
      };

    case "TURN_ON":
      return {
        ...state,
        isOn: true,
        commandHistory: [...state.commandHistory, "Voice: ON"].slice(-3),
      };

    case "TURN_OFF":
      return {
        ...state,
        isOn: false,
        commandHistory: [...state.commandHistory, "Voice: OFF"].slice(-3),
      };

    case "CLAP":
      return {
        ...state,
        isOn: !state.isOn,
        commandHistory: [...state.commandHistory, "👏 Clap"].slice(-3),
      };

    case "VOICE_COMMAND":
      return {
        ...state,
        commandHistory: [...state.commandHistory, `🎤 ${action.command}`].slice(
          -3,
        ),
      };

    case "SET_BRIGHTNESS":
      return {
        ...state,
        brightness: action.value,
        commandHistory: [
          ...state.commandHistory,
          `Brightness: ${action.value}%`,
        ].slice(-3),
      };

    case "SET_COLOR":
      return {
        ...state,
        color: action.color,
        commandHistory: [
          ...state.commandHistory,
          `Color: ${action.color}`,
        ].slice(-3),
      };

    default:
      return state;
  }
}

export function VoiceControlNode({ data }: VoiceControlNodeProps) {
  const [state, dispatch] = useReducer(lightReducer, {
    isOn: false,
    brightness: 100,
    color: "yellow",
    commandHistory: [],
  });

  const [isListening, setIsListening] = useState(false);
  const [isHighlighted, setIsHighlighted] = useState(false);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "c" || e.key === "C") {
        dispatch({ type: "CLAP" });
      }
    };

    window.addEventListener("keypress", handleKeyPress);
    return () => window.removeEventListener("keypress", handleKeyPress);
  }, []);

  const handleVoiceCommand = (command: string) => {
    setIsListening(true);
    dispatch({ type: "VOICE_COMMAND", command });

    // DevTools-style highlight effect
    setIsHighlighted(true);
    setTimeout(() => setIsHighlighted(false), 600);

    setTimeout(() => {
      if (
        command.toLowerCase().includes("on") ||
        command.toLowerCase().includes("turn on")
      ) {
        dispatch({ type: "TURN_ON" });
      } else if (
        command.toLowerCase().includes("off") ||
        command.toLowerCase().includes("turn off")
      ) {
        dispatch({ type: "TURN_OFF" });
      } else if (command.toLowerCase().includes("bright")) {
        dispatch({ type: "SET_BRIGHTNESS", value: 100 });
      } else if (command.toLowerCase().includes("dim")) {
        dispatch({ type: "SET_BRIGHTNESS", value: 30 });
      }
      setIsListening(false);
    }, 500);
  };

  const getBulbColor = () => {
    if (!state.isOn) return "text-gray-300";
    return state.color === "yellow"
      ? `text-yellow-400`
      : state.color === "blue"
        ? `text-blue-400`
        : `text-red-400`;
  };

  return (
    <Card
      className={`min-w-[240px] border-purple-300 transition-all duration-300 ${
        state.isOn ? "bg-purple-50 shadow-lg" : "bg-white"
      } ${
        isHighlighted
          ? "ring-4 ring-purple-400 ring-opacity-75 shadow-2xl scale-105"
          : ""
      }`}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="w-2 h-2 bg-purple-400"
      />
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-center gap-2">
          <FaMicrophone
            className={`${isListening ? "text-red-500 animate-pulse" : "text-purple-500"}`}
            size={20}
          />
          {data.label}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex justify-center">
          <FaLightbulb
            className={`transition-all ${getBulbColor()}`}
            size={40}
            style={{ opacity: state.isOn ? state.brightness / 100 : 0.3 }}
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Button
            size="sm"
            variant="outline"
            className="text-xs"
            onClick={() => handleVoiceCommand("Turn on")}
          >
            🎤 ON
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="text-xs"
            onClick={() => handleVoiceCommand("Turn off")}
          >
            🎤 OFF
          </Button>
        </div>

        <Button
          size="sm"
          variant="secondary"
          className="w-full text-xs"
          onClick={() => {
            dispatch({ type: "CLAP" });
            setIsHighlighted(true);
            setTimeout(() => setIsHighlighted(false), 600);
          }}
        >
          <FaHandPaper className="mr-2" />
          👏 Clap (or press C)
        </Button>

        <div className="grid grid-cols-2 gap-2">
          <Button
            size="sm"
            variant="outline"
            className="text-xs"
            onClick={() => handleVoiceCommand("Bright")}
          >
            ☀️ Bright
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="text-xs"
            onClick={() => handleVoiceCommand("Dim")}
          >
            🌙 Dim
          </Button>
        </div>

        <Badge variant="outline" className="text-xs w-full justify-center">
          useReducer • Room {data.roomNumber}
        </Badge>

        <div className="text-xs bg-purple-100 p-2 rounded space-y-1">
          <div className="font-semibold text-purple-700">Command History:</div>
          {state.commandHistory.length > 0 ? (
            state.commandHistory.map((cmd, i) => (
              <div key={`${cmd}-${i}`} className="text-purple-600">
                • {cmd}
              </div>
            ))
          ) : (
            <div className="text-purple-400 italic">No commands yet</div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
