import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Handle, Position } from "@xyflow/react";
import { useContext, useEffect, useRef, useState } from "react";
import { FaCode, FaLightbulb } from "react-icons/fa";
import { VanillaUpdateContext } from "../flows/Week6Flow";

interface VanillaJSNodeProps {
  data: {
    label: string;
    roomNumber: string;
  };
}

export function VanillaJSNode({ data }: VanillaJSNodeProps) {
  const bulbRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const clickCountRef = useRef(0);
  const [isHighlighted, setIsHighlighted] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const { triggerUpdate } = useContext(VanillaUpdateContext);

  useEffect(() => {
    // Simulate vanilla JS approach - manual DOM manipulation
    const handleClick = () => {
      clickCountRef.current++;

      // Trigger full DOM re-render visualization
      triggerUpdate();

      // DevTools-style highlight effect
      setIsHighlighted(true);
      setTimeout(() => setIsHighlighted(false), 600);

      // Step 1: Find elements (like document.querySelector)
      const bulb = bulbRef.current;
      const button = buttonRef.current;
      const status = statusRef.current;
      const counter = counterRef.current;

      if (!bulb || !button || !status || !counter) return;

      // Step 2: Manually update each element's properties
      const isOn = bulb.classList.contains("text-yellow-400");

      if (isOn) {
        // Turn OFF
        bulb.classList.remove("text-yellow-400");
        bulb.classList.add("text-gray-300");
        button.textContent = "⚫ OFF";
        button.classList.remove("bg-blue-600", "text-white");
        button.classList.add("bg-white", "border", "text-gray-700");
        status.textContent = "Status: OFF";
      } else {
        // Turn ON
        bulb.classList.remove("text-gray-300");
        bulb.classList.add("text-yellow-400");
        button.textContent = "💡 ON";
        button.classList.remove("bg-white", "border", "text-gray-700");
        button.classList.add("bg-blue-600", "text-white");
        status.textContent = "Status: ON";
      }

      // Update counter
      counter.textContent = clickCountRef.current.toString();
    };

    const button = buttonRef.current;
    if (button) {
      button.addEventListener("click", handleClick);
    }

    return () => {
      if (button) {
        button.removeEventListener("click", handleClick);
      }
    };
  }, []);

  return (
    <Card
      ref={cardRef}
      className={`min-w-[200px] border-orange-300 bg-orange-50 transition-all duration-300 ${
        isHighlighted
          ? "ring-4 ring-orange-400 ring-opacity-75 shadow-2xl scale-105"
          : ""
      }`}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="w-2 h-2 bg-orange-400"
      />
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-center gap-2">
          <FaCode className="text-orange-500" size={20} />
          {data.label}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex justify-center">
          <div ref={bulbRef} className="text-gray-300 transition-colors">
            <FaLightbulb size={40} />
          </div>
        </div>

        <button
          ref={buttonRef}
          type="button"
          className="w-full px-4 py-2 text-sm rounded-md bg-white border text-gray-700 hover:bg-gray-50 transition-colors"
        >
          ⚫ OFF
        </button>

        <p ref={statusRef} className="text-xs text-center text-gray-600">
          Status: OFF
        </p>

        <Badge variant="outline" className="text-xs w-full justify-center">
          Vanilla JS • Clicks: <span ref={counterRef}>0</span>
        </Badge>

        <div className="text-xs text-orange-700 bg-orange-100 p-2 rounded">
          ⚠️ Manual DOM updates
        </div>
      </CardContent>
    </Card>
  );
}
