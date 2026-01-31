import { createContext, useContext, useState, type ReactNode } from 'react';

interface PowerContextType {
  mainPowerOn: boolean;
  toggleMainPower: () => void;
  emergencyMode: boolean;
  setEmergencyMode: (mode: boolean) => void;
}

const PowerContext = createContext<PowerContextType | undefined>(undefined);

export function usePower() {
  const context = useContext(PowerContext);
  if (!context) {
    throw new Error('usePower must be used within PowerProvider');
  }
  return context;
}

export function PowerProvider({ children }: { children: ReactNode }) {
  const [mainPowerOn, setMainPowerOn] = useState(true);
  const [emergencyMode, setEmergencyMode] = useState(false);

  const toggleMainPower = () => setMainPowerOn(!mainPowerOn);

  return (
    <PowerContext.Provider
      value={{ mainPowerOn, toggleMainPower, emergencyMode, setEmergencyMode }}
    >
      {children}
    </PowerContext.Provider>
  );
}
