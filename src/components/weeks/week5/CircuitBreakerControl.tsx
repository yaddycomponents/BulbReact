import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { FaBolt } from "react-icons/fa";
import { usePower } from "./PowerContext";

export function CircuitBreakerControl() {
  const { mainPowerOn, toggleMainPower, emergencyMode, setEmergencyMode } =
    usePower();

  return (
    <Card
      className={`border-2 ${mainPowerOn ? "border-yellow-400 shadow-lg" : "border-gray-400"}`}
    >
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FaBolt
            className={mainPowerOn ? "text-yellow-400" : "text-gray-400"}
            size={28}
          />
          Main Circuit Breaker
          <Badge
            variant={mainPowerOn ? "default" : "secondary"}
            className="ml-auto"
          >
            {mainPowerOn ? "ON" : "OFF"}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="font-medium">Main Power</span>
          <Switch checked={mainPowerOn} onCheckedChange={toggleMainPower} />
        </div>

        <div className="flex items-center justify-between">
          <span className="font-medium">Emergency Mode</span>
          <Switch
            checked={emergencyMode}
            onCheckedChange={setEmergencyMode}
            disabled={!mainPowerOn}
          />
        </div>

        <Badge variant="outline" className="w-full justify-center text-xs">
          Context Provider - Controls ALL rooms
        </Badge>

        <p className="text-xs text-muted-foreground text-center">
          No prop drilling! All rooms access this directly via useContext
        </p>
      </CardContent>
    </Card>
  );
}
