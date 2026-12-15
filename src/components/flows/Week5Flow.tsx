import { ReactFlow, Background, Controls, useNodesState, type EdgeTypes, type NodeTypes, type Node, type Edge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { hasPowerAt, PowerContext, usePowerState } from '@/context/PowerContext';
import { CircuitBreakerNode } from '../nodes/CircuitBreakerNode';
import { LevelNode } from '../nodes/LevelNode';
import { PROVIDER_PANEL_HEIGHT, ProviderFrameNode } from '../nodes/ProviderFrameNode';
import { RoomNode } from '../nodes/RoomNode';
import { buildingCards, CARD_WIDTH, MAIN_WIDTH, mainPosition, rowY, type BuildingCard } from '../shared/building';
import { ContextWire, type ContextWireData } from '../shared/ContextWire';
import { FlowShell } from '../shared/FlowShell';

const nodeTypes: NodeTypes = {
  circuitBreaker: CircuitBreakerNode,
  level: LevelNode,
  room: RoomNode,
  provider: ProviderFrameNode,
};

const edgeTypes: EdgeTypes = { context: ContextWire };

const FRAME_PADDING = 45;
const xs = buildingCards.map((card) => card.position.x);
const frameLeft = Math.min(...xs) - FRAME_PADDING;
const frameTop = rowY.floor - PROVIDER_PANEL_HEIGHT - 100;

// The same building as Power Flow, but no card is given any power values:
// compare the data objects here with the ones in Week2Flow.
const initialNodes: Node[] = [
  {
    id: 'provider',
    type: 'provider',
    position: { x: frameLeft, y: frameTop },
    style: {
      width: Math.max(...xs) + CARD_WIDTH + FRAME_PADDING - frameLeft,
      height: rowY.room + 260 - frameTop,
      pointerEvents: 'none',
    },
    zIndex: -1,
    draggable: false,
    selectable: false,
    data: { readers: buildingCards.length },
  },
  {
    id: 'main',
    type: 'circuitBreaker',
    position: { x: mainPosition.x, y: frameTop - 190 },
    style: { width: MAIN_WIDTH },
    data: { label: 'Main Circuit Breaker', week: 5 },
  },
  ...buildingCards.map(({ id, level, label, number, path, position }) => ({
    id,
    type: level === 'room' ? 'room' : 'level',
    position,
    style: { width: CARD_WIDTH },
    data: level === 'room' ? { label, roomNumber: number, path } : { label, level, path },
  })),
];

/** Where each card's own wire plugs in, so that no wire runs behind another card. */
function plug({ level, number }: BuildingCard): Pick<ContextWireData, 'side' | 'offset'> {
  const isFirst = number.endsWith('1'); // apartments and rooms come in pairs: 101, 102
  if (level === 'floor') return { side: 'top' };
  if (level === 'hallway') return { side: 'left' };
  if (level === 'apartment') return { side: 'top', offset: isFirst ? -45 : 45 };
  return { side: isFirst ? 'left' : 'right' };
}

const wireStyle = (live: boolean) => ({ stroke: live ? '#7F56D9' : '#98A2B3', strokeWidth: 2.5 });

export function Week5Flow() {
  const power = usePowerState();
  const [nodes, , onNodesChange] = useNodesState(initialNodes);

  const edges: Edge[] = [
    {
      id: 'e-main-provider',
      source: 'main',
      target: 'provider',
      animated: power.mainPowerOn,
      style: wireStyle(power.mainPowerOn),
    },
    // Context: one wire per card, straight from the provider. No card feeds another.
    ...buildingCards.map((card) => {
      const live = hasPowerAt(power, card.level === 'room' ? card.path : card.path.slice(0, -1));
      return {
        id: `e-context-${card.id}`,
        type: 'context',
        source: 'provider',
        target: card.id,
        animated: live,
        style: wireStyle(live),
        data: { ...plug(card), barY: frameTop + PROVIDER_PANEL_HEIGHT, live },
      };
    }),
  ];

  return (
    <FlowShell
      panel={
        <>
          <h3 className="text-lg font-semibold">Context: power without the wiring</h3>

          <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs text-gray-900">
            <div className="mb-1 font-semibold">The problem (Power Flow page)</div>
            Same building, same breakers. But there the power was handed down four times, under four names:{' '}
            <code>mainPowerOn</code>, <code>floorPower</code>, <code>hallwayPower</code>, <code>canOperate</code>. Forget
            one and every room below goes dark. That's prop drilling.
          </div>

          <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-xs text-green-700">
            <div className="mb-2 font-semibold">The fix: three steps</div>
            <pre className="whitespace-pre-wrap rounded bg-gray-900 p-2 text-[11px] leading-relaxed text-gray-100">{`// 1. Create it once
const PowerContext = createContext(null);

// 2. Provide it near the top (React 19)
<PowerContext value={power}>
  <Building />
</PowerContext>

// 3. Read it in any card, however deep
const { mainPowerOn, off } = use(PowerContext);

// the Bedroom checks its own breakers
const canOperate = mainPowerOn
  && !off.floor1
  && !off.hallway1
  && !off.apt102;`}</pre>
          </div>

          <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs text-gray-900">
            <div className="mb-1 font-semibold">If you know Spring or Flask</div>
            Like injecting a Spring bean, or using Flask's <code>current_app</code>: you ask for the shared thing where you
            need it, instead of passing it through every call.
          </div>

          <div className="space-y-1 rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs text-gray-700">
            <div className="font-semibold text-gray-900">Try it</div>
            <div>• Turn off Floor 1 here and on Power Flow: the same rooms go dark, but here every card has its own wire to the Context.</div>
            <div>• Older code writes <code>&lt;PowerContext.Provider&gt;</code> and <code>useContext()</code>. Both still work.</div>
            <div>• Context re-renders every reader when the value changes, so keep it for data many components need.</div>
          </div>
        </>
      }
    >
      {/* Real Context: every card inside reads this value with use(PowerContext). */}
      <PowerContext value={power}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          minZoom={0.3}
          fitView
        >
          <Background color="#D0D5DD" gap={20} />
          <Controls showInteractive={false} />
        </ReactFlow>
      </PowerContext>
    </FlowShell>
  );
}
