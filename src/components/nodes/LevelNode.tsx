import { use } from 'react';
import { Handle, Position } from '@xyflow/react';
import { FaBuilding, FaDoorOpen, FaHome } from 'react-icons/fa';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { hasPowerAt, PowerContext } from '@/context/PowerContext';

const icons = { floor: FaBuilding, hallway: FaDoorOpen, apartment: FaHome };

/** Power Flow: everything this level needs arrives as props from the level above. */
interface LevelBreaker {
  inProp: string;
  powerIn: boolean;
  outProp: string;
  breakerOn: boolean;
  onToggle: () => void;
}

interface LevelNodeProps {
  id: string;
  data: {
    label: string;
    level: keyof typeof icons;
    breaker?: LevelBreaker;
    /** Global Power: no power props, just this level's place in the building. */
    path?: string[];
  };
}

/** A floor, hallway or apartment: a breaker between the main one and the rooms. */
export function LevelNode({ id, data }: LevelNodeProps) {
  const { label, level, breaker, path } = data;
  // `use` (unlike useContext) may be called inside a condition.
  const power = path ? use(PowerContext) : null;

  // Power arriving from above: a prop on Power Flow, worked out from Context on Global Power.
  const powerIn = breaker ? breaker.powerIn : !!power && !!path && hasPowerAt(power, path.slice(0, -1));
  const breakerOn = breaker ? breaker.breakerOn : !power?.off[id];
  const hasPower = powerIn && breakerOn;
  const toggle = () => (breaker ? breaker.onToggle() : power?.toggleBreaker(id));
  const Icon = icons[level];

  return (
    <Card className={hasPower ? 'border-gray-200 shadow-sm' : 'border-gray-300'}>
      <Handle type="target" position={Position.Top} className={path ? 'opacity-0' : 'w-2 h-2 bg-gray-200'} />
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-sm">
          <Icon className={hasPower ? 'text-brand-600' : 'text-gray-400'} size={15} />
          {label}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-xs">
        {breaker && <PropRow label="Receives" name={breaker.inProp} value={breaker.powerIn} />}
        {/* No power from above: the breaker is dead too, but it remembers its own setting. */}
        <label
          className={`nodrag flex items-center justify-between font-medium ${
            powerIn ? 'cursor-pointer text-gray-700' : 'text-gray-400'
          }`}
        >
          {powerIn ? 'Breaker' : 'No power'}
          <Switch checked={hasPower} disabled={!powerIn} onCheckedChange={toggle} aria-label={`${label} breaker`} />
        </label>
        {breaker && <PropRow label="Passes down" name={breaker.outProp} value={hasPower} />}
        {path && (
          <>
            <code className="block rounded bg-green-50 px-2 py-1 text-center text-[11px] text-green-700">
              use(PowerContext)
            </code>
            <p className="text-center text-gray-500">No power props</p>
          </>
        )}
      </CardContent>
      {/* Only Power Flow passes anything on to the next card. */}
      {breaker && <Handle type="source" position={Position.Bottom} className="w-2 h-2 bg-gray-200" />}
    </Card>
  );
}

function PropRow({ label, name, value }: { label: string; name: string; value: boolean }) {
  return (
    <div className="rounded border border-gray-200 bg-gray-50 px-2 py-1.5">
      <p className="text-gray-500">{label}</p>
      <code className={value ? 'text-brand-700' : 'text-gray-400'}>
        {name}={String(value)}
      </code>
    </div>
  );
}
