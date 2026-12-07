import { createContext } from 'react';

/**
 * Is the building's main power on? Any component under <PowerContext value={...}>
 * can read it with use(PowerContext), however deep it is.
 * The default (true) is used only when there is no provider above.
 */
export const PowerContext = createContext(true);
