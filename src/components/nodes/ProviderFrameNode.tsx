import { use } from 'react';
import { Handle, Position } from '@xyflow/react';
import { FaBolt } from 'react-icons/fa';
import { PowerContext } from '@/context/PowerContext';

/** Height of the panel at the top of the frame. The Context wires start at its bottom edge. */
export const PROVIDER_PANEL_HEIGHT = 148;

const MAX_SHOWN = 2;

/**
 * The Context provider, drawn as a distribution panel: the live value on top,
 * and a busbar below it that every card's wire plugs into.
 */
export function ProviderFrameNode({ data }: { data: { readers: number } }) {
  const power = use(PowerContext);
  if (!power) return null;

  const live = power.mainPowerOn;
  const switchedOff = Object.keys(power.off).filter((id) => power.off[id]);
  const hidden = switchedOff.length - MAX_SHOWN;

  return (
    <div className="h-full w-full rounded-2xl border border-brand-200 bg-brand-50/40">
      <Handle type="target" position={Position.Top} className="opacity-0" />

      <div
        className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md"
        style={{ height: PROVIDER_PANEL_HEIGHT }}
      >
        <div className="flex flex-1 items-center justify-between gap-8 px-8">
          <div className="flex items-center gap-4">
            <span
              className={`flex size-14 items-center justify-center rounded-xl transition-colors duration-500 ${
                live ? 'bg-brand-600 text-white' : 'bg-gray-100 text-gray-400'
              }`}
            >
              <FaBolt size={26} />
            </span>
            <div>
              <p className="text-2xl font-semibold text-gray-900">PowerContext</p>
              <p className="text-base whitespace-nowrap text-gray-500">Shared with every card</p>
            </div>
          </div>

          {/* The real value in Context right now. The key restarts the flash when it changes. */}
          <code
            key={JSON.stringify([live, switchedOff])}
            className="context-value-flash flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-5 py-3 text-lg whitespace-nowrap text-gray-500"
          >
            value = {'{'}
            <span>
              mainPowerOn:{' '}
              <b className={`font-semibold ${live ? 'text-brand-700' : 'text-gray-900'}`}>{String(live)}</b>,
            </span>
            <span>
              off: {'{'}
              <b className="font-semibold text-gray-900">
                {switchedOff.length > 0 && ` ${switchedOff.slice(0, MAX_SHOWN).map((id) => `${id}: true`).join(', ')} `}
              </b>
              {hidden > 0 && `+${hidden} more `}
              {'}'}
            </span>
            {'}'}
          </code>

          <div className="text-right">
            <p className="text-2xl font-semibold text-gray-900">{data.readers} cards</p>
            <p className="text-base text-gray-500">read it with use()</p>
          </div>
        </div>

        <div className={`h-5 ${live ? 'busbar-live' : 'bg-gray-300'}`} />
      </div>

      <Handle type="source" position={Position.Bottom} className="opacity-0" />
    </div>
  );
}
