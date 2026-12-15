import { createContext, useMemo, useState } from 'react';

/** The building's power: the main breaker, plus the breakers that are switched off. */
export interface Power {
  mainPowerOn: boolean;
  /** Switched-off breakers by id, e.g. { floor1: true }. Everything starts on. */
  off: Record<string, boolean>;
  toggleMain: () => void;
  toggleBreaker: (id: string) => void;
}

/** Any component under <PowerContext value={power}> can read it with use(PowerContext). */
export const PowerContext = createContext<Power | null>(null);

/** Used by both pages: Power Flow passes it down as props, Global Power puts it in Context. */
export function usePowerState(): Power {
  const [mainPowerOn, setMainPowerOn] = useState(true);
  const [off, setOff] = useState<Record<string, boolean>>({});

  return useMemo(
    () => ({
      mainPowerOn,
      off,
      toggleMain: () => setMainPowerOn((on) => !on),
      toggleBreaker: (id) => setOff((prev) => ({ ...prev, [id]: !prev[id] })),
    }),
    [mainPowerOn, off],
  );
}

/** Power gets through only if the main breaker and every breaker on the path are on. */
export const hasPowerAt = (power: Power, path: string[]) =>
  power.mainPowerOn && path.every((id) => !power.off[id]);
