import { FlowShell } from '../shared/FlowShell';
import { useCallback, useState } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  useNodesState,
  useEdgesState,
  type NodeTypes,
  type Node,
  type Edge,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { CircuitSwitchNode } from '../nodes/CircuitSwitchNode';
import { CircuitBatteryNode } from '../nodes/CircuitBatteryNode';
import { CircuitMeterNode } from '../nodes/CircuitMeterNode';
import { CircuitWiringPanelNode } from '../nodes/CircuitWiringPanelNode';
import { CircuitLightBulbNode } from '../nodes/CircuitLightBulbNode';

const createInitialNodes = (): Node[] => [
  // Without optimization path (left)
  {
    id: 'switch-without',
    type: 'switch',
    position: { x: 50, y: 30 },
    data: { label: '⚠️ No Optimization' },
  },
  {
    id: 'battery-without',
    type: 'battery',
    position: { x: 40, y: 220 },
    data: { label: '🔋 Re-render Trigger', isActive: false },
  },
  {
    id: 'meter-without',
    type: 'meter',
    position: { x: 20, y: 400 },
    data: {
      label: '🔢 Power Calculator',
      isCalculating: false,
      calculationCount: 0,
      cachedValue: 0,
      usesMemo: false,
    },
  },
  {
    id: 'wiring-without',
    type: 'wiring',
    position: { x: 20, y: 620 },
    data: {
      label: '🔌 Control Function',
      isRewiring: false,
      rewireCount: 0,
      usesCallback: false,
    },
  },
  {
    id: 'bulb-without',
    type: 'bulb',
    position: { x: 40, y: 840 },
    data: { label: '💡 Child Component', isLit: false },
  },

  // With optimization path (right)
  {
    id: 'switch-with',
    type: 'switch',
    position: { x: 450, y: 30 },
    data: { label: '✅ Optimized' },
  },
  {
    id: 'battery-with',
    type: 'battery',
    position: { x: 440, y: 220 },
    data: { label: '🔋 Re-render Trigger', isActive: false },
  },
  {
    id: 'meter-with',
    type: 'meter',
    position: { x: 420, y: 400 },
    data: {
      label: '🔢 Power Calculator',
      isCalculating: false,
      calculationCount: 0,
      cachedValue: 0,
      usesMemo: true,
    },
  },
  {
    id: 'wiring-with',
    type: 'wiring',
    position: { x: 420, y: 620 },
    data: {
      label: '🔌 Control Function',
      isRewiring: false,
      rewireCount: 0,
      usesCallback: true,
    },
  },
  {
    id: 'bulb-with',
    type: 'bulb',
    position: { x: 440, y: 840 },
    data: { label: '💡 Child Component', isLit: false },
  },
];

const createInitialEdges = (): Edge[] => [
  // Without optimization edges
  { id: 'e1', source: 'switch-without', target: 'battery-without', animated: false, style: { stroke: '#3b82f6', strokeWidth: 3 }, markerEnd: { type: 'arrowclosed', color: '#3b82f6' } },
  { id: 'e2', source: 'battery-without', target: 'meter-without', animated: false, style: { stroke: '#a855f7', strokeWidth: 3 }, markerEnd: { type: 'arrowclosed', color: '#a855f7' } },
  { id: 'e3', source: 'meter-without', target: 'wiring-without', animated: false, style: { stroke: '#f97316', strokeWidth: 3 }, markerEnd: { type: 'arrowclosed', color: '#f97316' } },
  { id: 'e4', source: 'wiring-without', target: 'bulb-without', animated: false, style: { stroke: '#eab308', strokeWidth: 3 }, markerEnd: { type: 'arrowclosed', color: '#eab308' } },

  // With optimization edges
  { id: 'e5', source: 'switch-with', target: 'battery-with', animated: false, style: { stroke: '#3b82f6', strokeWidth: 3 }, markerEnd: { type: 'arrowclosed', color: '#3b82f6' } },
  { id: 'e6', source: 'battery-with', target: 'meter-with', animated: false, style: { stroke: '#10b981', strokeWidth: 3 }, markerEnd: { type: 'arrowclosed', color: '#10b981' } },
  { id: 'e7', source: 'meter-with', target: 'wiring-with', animated: false, style: { stroke: '#10b981', strokeWidth: 3 }, markerEnd: { type: 'arrowclosed', color: '#10b981' } },
  { id: 'e8', source: 'wiring-with', target: 'bulb-with', animated: false, style: { stroke: '#10b981', strokeWidth: 3 }, markerEnd: { type: 'arrowclosed', color: '#10b981' } },
];

export function Week11Flow() {
  const [nodes, setNodes, onNodesChange] = useNodesState(createInitialNodes());
  const [edges, setEdges, onEdgesChange] = useEdgesState(createInitialEdges());
  const [isAnimating, setIsAnimating] = useState(false);
  const [switchOnWithout, setSwitchOnWithout] = useState(false);
  const [switchOnWith, setSwitchOnWith] = useState(false);

  const updateNode = useCallback((nodeId: string, data: any) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === nodeId) {
          return { ...node, data: { ...node.data, ...data } };
        }
        return node;
      })
    );
  }, [setNodes]);

  const updateEdge = useCallback((edgeId: string, animated: boolean) => {
    setEdges((eds) =>
      eds.map((edge) => {
        if (edge.id === edgeId) {
          return { ...edge, animated };
        }
        return edge;
      })
    );
  }, [setEdges]);

  const animateWithoutPath = useCallback(async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setSwitchOnWithout(true);

    // Reset
    updateNode('battery-without', { isActive: false });
    updateNode('meter-without', { isCalculating: false, calculationCount: 0, cachedValue: 0 });
    updateNode('wiring-without', { isRewiring: false, rewireCount: 0 });
    updateNode('bulb-without', { isLit: false });

    await new Promise(resolve => setTimeout(resolve, 300));

    // Render 1: Battery activates
    updateNode('battery-without', { isActive: true });
    updateEdge('e1', true);
    await new Promise(resolve => setTimeout(resolve, 500));

    // Render 1: Calculate power (first time)
    updateNode('meter-without', { isCalculating: true, calculationCount: 1, cachedValue: 150 });
    updateEdge('e2', true);
    await new Promise(resolve => setTimeout(resolve, 800));

    // Render 1: Create function (first time)
    updateNode('wiring-without', { isRewiring: true, rewireCount: 1 });
    updateEdge('e3', true);
    await new Promise(resolve => setTimeout(resolve, 800));

    // Render 1: Light bulb
    updateNode('bulb-without', { isLit: true });
    updateEdge('e4', true);
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Clear active states
    updateNode('meter-without', { isCalculating: false });
    updateNode('wiring-without', { isRewiring: false });

    // Render 2: Another state change (color, unrelated to calculation)
    await new Promise(resolve => setTimeout(resolve, 800));
    updateNode('battery-without', { isActive: true });
    await new Promise(resolve => setTimeout(resolve, 500));

    // Render 2: RECALCULATE (unnecessary! dependencies didn't change)
    updateNode('meter-without', { isCalculating: true, calculationCount: 2, cachedValue: 150 });
    await new Promise(resolve => setTimeout(resolve, 800));

    // Render 2: RECREATE function (unnecessary! dependencies didn't change)
    updateNode('wiring-without', { isRewiring: true, rewireCount: 2 });
    await new Promise(resolve => setTimeout(resolve, 800));

    // Render 2: Child re-renders (function reference changed!)
    updateNode('bulb-without', { isLit: true });
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Cleanup
    updateNode('battery-without', { isActive: false });
    updateNode('meter-without', { isCalculating: false });
    updateNode('wiring-without', { isRewiring: false });

    setIsAnimating(false);
  }, [updateNode, updateEdge, isAnimating]);

  const animateWithPath = useCallback(async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setSwitchOnWith(true);

    // Reset
    updateNode('battery-with', { isActive: false });
    updateNode('meter-with', { isCalculating: false, calculationCount: 0, cachedValue: 0 });
    updateNode('wiring-with', { isRewiring: false, rewireCount: 0 });
    updateNode('bulb-with', { isLit: false });

    await new Promise(resolve => setTimeout(resolve, 300));

    // Render 1: Battery activates
    updateNode('battery-with', { isActive: true });
    updateEdge('e5', true);
    await new Promise(resolve => setTimeout(resolve, 500));

    // Render 1: Calculate power (first time only)
    updateNode('meter-with', { isCalculating: true, calculationCount: 1, cachedValue: 150 });
    updateEdge('e6', true);
    await new Promise(resolve => setTimeout(resolve, 800));

    // Render 1: Create function (first time only)
    updateNode('wiring-with', { isRewiring: true, rewireCount: 1 });
    updateEdge('e7', true);
    await new Promise(resolve => setTimeout(resolve, 800));

    // Render 1: Light bulb
    updateNode('bulb-with', { isLit: true });
    updateEdge('e8', true);
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Clear active states
    updateNode('meter-with', { isCalculating: false });
    updateNode('wiring-with', { isRewiring: false });

    // Render 2: Another state change (color, unrelated to calculation)
    await new Promise(resolve => setTimeout(resolve, 800));
    updateNode('battery-with', { isActive: true });
    await new Promise(resolve => setTimeout(resolve, 500));

    // Render 2: SKIP recalculation (useMemo returns cached value!)
    updateNode('meter-with', { calculationCount: 1, cachedValue: 150 });
    await new Promise(resolve => setTimeout(resolve, 800));

    // Render 2: a new function is still created, but useCallback hands back the cached one,
    // so the reference is the same and a memoized child can skip re-rendering
    updateNode('wiring-with', { rewireCount: 1 });
    await new Promise(resolve => setTimeout(resolve, 800));

    // Render 2: Child SKIPS re-render (React.memo + stable props!)
    updateNode('bulb-with', { isLit: true });
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Cleanup
    updateNode('battery-with', { isActive: false });

    setIsAnimating(false);
  }, [updateNode, updateEdge, isAnimating]);

  const handleWithoutToggle = useCallback((newState: boolean) => {
    if (newState && !isAnimating) {
      animateWithoutPath();
    } else if (!newState) {
      setSwitchOnWithout(false);
      updateNode('battery-without', { isActive: false });
      updateNode('meter-without', { isCalculating: false, calculationCount: 0, cachedValue: 0 });
      updateNode('wiring-without', { isRewiring: false, rewireCount: 0 });
      updateNode('bulb-without', { isLit: false });
    }
  }, [animateWithoutPath, isAnimating, updateNode]);

  const handleWithToggle = useCallback((newState: boolean) => {
    if (newState && !isAnimating) {
      animateWithPath();
    } else if (!newState) {
      setSwitchOnWith(false);
      updateNode('battery-with', { isActive: false });
      updateNode('meter-with', { isCalculating: false, calculationCount: 0, cachedValue: 0 });
      updateNode('wiring-with', { isRewiring: false, rewireCount: 0 });
      updateNode('bulb-with', { isLit: false });
    }
  }, [animateWithPath, isAnimating, updateNode]);

  const nodeTypes: NodeTypes = {
    switch: (props: any) => {
      const isWithout = props.id === 'switch-without';
      return (
        <CircuitSwitchNode
          {...props}
          data={{
            ...props.data,
            onToggle: isWithout ? handleWithoutToggle : handleWithToggle,
            isOn: isWithout ? switchOnWithout : switchOnWith,
          }}
        />
      );
    },
    battery: CircuitBatteryNode,
    meter: CircuitMeterNode,
    wiring: CircuitWiringPanelNode,
    bulb: CircuitLightBulbNode,
  };

  return (
    <FlowShell
      panel={
        <>

      {/* Explanation Panel */}
      <div>
        <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
          <span>⚡</span>
          useMemo + useCallback = Performance Boost
        </h3>

        <div className="space-y-3 text-sm">
          <div className="bg-blue-50 border border-blue-300 rounded p-3">
            <div className="font-bold text-blue-700 mb-2">🔌 The Electrical Metaphor</div>
            <div className="text-blue-600 space-y-1 text-xs">
              <div>• <strong>Power Meter</strong> = Expensive calculation</div>
              <div>• <strong>Wiring Panel</strong> = Function reference</div>
              <div>• <strong>Recalculating</strong> = Wasting CPU cycles</div>
              <div>• <strong>Rewiring</strong> = Creating new functions</div>
            </div>
          </div>

          <div className="bg-red-50 border border-red-300 rounded p-3">
            <div className="font-bold text-red-700 mb-2">⚠️ Without Optimization</div>
            <div className="text-red-600 space-y-1 text-xs">
              <div>1. Render 1: Calculate + create function</div>
              <div>2. <strong>Render 2:</strong> Recalculate same value!</div>
              <div>3. <strong>Render 2:</strong> Recreate same function!</div>
              <div>4. Child component re-renders unnecessarily!</div>
            </div>
          </div>

          <div className="bg-green-50 border border-green-300 rounded p-3">
            <div className="font-bold text-green-700 mb-2">✅ With Optimization</div>
            <div className="text-green-600 space-y-1 text-xs">
              <div>1. Render 1: Calculate + create function</div>
              <div>2. <strong>Render 2:</strong> Return cached value! (useMemo)</div>
              <div>3. <strong>Render 2:</strong> Return same function! (useCallback)</div>
              <div>4. Child component skips re-render! (React.memo)</div>
            </div>
          </div>

          <div className="bg-purple-100 border border-purple-400 rounded p-3">
            <div className="font-bold text-purple-700 mb-2">💡 When to Use</div>
            <div className="text-purple-600 space-y-1 text-xs">
              <div>• <strong>useMemo:</strong> Expensive calculations, filtering, sorting</div>
              <div>• <strong>useCallback:</strong> Props to memoized child components</div>
              <div>• <strong>Together:</strong> Passing callbacks to optimized children</div>
              <div>• <strong>React Compiler:</strong> can add this memoization automatically, so reach for useMemo and useCallback for problems you've measured, not out of habit</div>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-400 rounded p-2 text-xs">
            <strong className="text-yellow-700">💡 Pro Tip:</strong>
            <div className="text-yellow-600 mt-1">
              useMemo caches VALUES and skips the calculation. useCallback caches FUNCTIONS: it can't skip creating one, but it returns the same reference, so a React.memo child sees unchanged props. Both only change when their dependencies change.
            </div>
          </div>
        </div>
      </div>
        </>
      }
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
      >
        <Background color="#D0D5DD" gap={20} />
        <Controls showInteractive={false} />
      </ReactFlow>
    </FlowShell>
  );
}
