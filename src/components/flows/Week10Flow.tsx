import { useCallback, useState } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  type NodeTypes,
  type Node,
  type Edge,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { CircuitSwitchNode } from '../nodes/CircuitSwitchNode';
import { CircuitBatteryNode } from '../nodes/CircuitBatteryNode';
import { CircuitInspectorNode } from '../nodes/CircuitInspectorNode';
import { CircuitLightBulbNode } from '../nodes/CircuitLightBulbNode';

const createInitialNodes = (): Node[] => [
  // useEffect path (left)
  {
    id: 'switch-effect',
    type: 'switch',
    position: { x: 50, y: 30 },
    data: { label: '⚠️ useEffect Path' },
  },
  {
    id: 'battery-effect',
    type: 'battery',
    position: { x: 40, y: 220 },
    data: { label: '🔋 JS Engine', isActive: false },
  },
  {
    id: 'bulb-effect',
    type: 'bulb',
    position: { x: 40, y: 400 },
    data: { label: '💡 Bulb', isLit: false, isWrong: false },
  },
  {
    id: 'inspector-effect',
    type: 'inspector',
    position: { x: 20, y: 600 },
    data: { label: '📏 Inspector (After)', isActive: false, timing: 'after' },
  },

  // useLayoutEffect path (right)
  {
    id: 'switch-layout',
    type: 'switch',
    position: { x: 450, y: 30 },
    data: { label: '✅ useLayoutEffect Path' },
  },
  {
    id: 'battery-layout',
    type: 'battery',
    position: { x: 440, y: 220 },
    data: { label: '🔋 JS Engine', isActive: false },
  },
  {
    id: 'inspector-layout',
    type: 'inspector',
    position: { x: 420, y: 400 },
    data: { label: '📏 Inspector (Before)', isActive: false, timing: 'before' },
  },
  {
    id: 'bulb-layout',
    type: 'bulb',
    position: { x: 440, y: 620 },
    data: { label: '💡 Bulb', isLit: false },
  },
];

const createInitialEdges = (): Edge[] => [
  // useEffect edges
  { id: 'e1', source: 'switch-effect', target: 'battery-effect', animated: false, style: { stroke: '#3b82f6', strokeWidth: 3 }, markerEnd: { type: 'arrowclosed', color: '#3b82f6' } },
  { id: 'e2', source: 'battery-effect', target: 'bulb-effect', animated: false, style: { stroke: '#ef4444', strokeWidth: 3 }, markerEnd: { type: 'arrowclosed', color: '#ef4444' } },
  { id: 'e3', source: 'bulb-effect', target: 'inspector-effect', animated: false, style: { stroke: '#f97316', strokeWidth: 3 }, markerEnd: { type: 'arrowclosed', color: '#f97316' } },

  // useLayoutEffect edges
  { id: 'e4', source: 'switch-layout', target: 'battery-layout', animated: false, style: { stroke: '#3b82f6', strokeWidth: 3 }, markerEnd: { type: 'arrowclosed', color: '#3b82f6' } },
  { id: 'e5', source: 'battery-layout', target: 'inspector-layout', animated: false, style: { stroke: '#8b5cf6', strokeWidth: 3 }, markerEnd: { type: 'arrowclosed', color: '#8b5cf6' } },
  { id: 'e6', source: 'inspector-layout', target: 'bulb-layout', animated: false, style: { stroke: '#10b981', strokeWidth: 3 }, markerEnd: { type: 'arrowclosed', color: '#10b981' } },
];

export function Week10Flow() {
  const [nodes, setNodes, onNodesChange] = useNodesState(createInitialNodes());
  const [edges, setEdges, onEdgesChange] = useEdgesState(createInitialEdges());
  const [isAnimating, setIsAnimating] = useState(false);
  const [switchOnEffect, setSwitchOnEffect] = useState(false);
  const [switchOnLayout, setSwitchOnLayout] = useState(false);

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

  const animateEffectPath = useCallback(async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setSwitchOnEffect(true);

    // Reset
    updateNode('battery-effect', { isActive: false });
    updateNode('bulb-effect', { isLit: false, isWrong: false, positionOffset: 0 });
    updateNode('inspector-effect', { isActive: false });

    await new Promise(resolve => setTimeout(resolve, 300));

    // Step 1: Battery activates
    updateNode('battery-effect', { isActive: true });
    updateEdge('e1', true);
    await new Promise(resolve => setTimeout(resolve, 500));

    // Step 2: Bulb lights at WRONG POSITION (user sees it!)
    updateNode('bulb-effect', { isLit: true, isWrong: true, positionOffset: -60 });
    updateEdge('e2', true);
    await new Promise(resolve => setTimeout(resolve, 800));

    // Step 3: Inspector measures AFTER paint
    updateNode('inspector-effect', { isActive: true });
    updateEdge('e3', true);
    await new Promise(resolve => setTimeout(resolve, 800));

    // Step 4: Bulb jumps to correct position (FLICKER VISIBLE!)
    updateNode('bulb-effect', { isLit: true, isWrong: false, positionOffset: 0 });
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Cleanup
    updateNode('battery-effect', { isActive: false });
    updateNode('inspector-effect', { isActive: false });

    setIsAnimating(false);
  }, [updateNode, updateEdge, isAnimating]);

  const animateLayoutPath = useCallback(async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setSwitchOnLayout(true);

    // Reset
    updateNode('battery-layout', { isActive: false });
    updateNode('inspector-layout', { isActive: false });
    updateNode('bulb-layout', { isLit: false });

    await new Promise(resolve => setTimeout(resolve, 300));

    // Step 1: Battery activates
    updateNode('battery-layout', { isActive: true });
    updateEdge('e4', true);
    await new Promise(resolve => setTimeout(resolve, 500));

    // Step 2: Inspector measures BEFORE paint
    updateNode('inspector-layout', { isActive: true });
    updateEdge('e5', true);
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Step 3: Bulb lights with CORRECT color immediately (no flicker!)
    updateNode('bulb-layout', { isLit: true });
    updateEdge('e6', true);
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Cleanup
    updateNode('battery-layout', { isActive: false });
    updateNode('inspector-layout', { isActive: false });

    setIsAnimating(false);
  }, [updateNode, updateEdge, isAnimating]);

  const handleEffectToggle = useCallback((newState: boolean) => {
    if (newState && !isAnimating) {
      animateEffectPath();
    } else if (!newState) {
      setSwitchOnEffect(false);
      updateNode('battery-effect', { isActive: false });
      updateNode('bulb-effect', { isLit: false, isWrong: false, positionOffset: 0 });
      updateNode('inspector-effect', { isActive: false });
    }
  }, [animateEffectPath, isAnimating, updateNode]);

  const handleLayoutToggle = useCallback((newState: boolean) => {
    if (newState && !isAnimating) {
      animateLayoutPath();
    } else if (!newState) {
      setSwitchOnLayout(false);
      updateNode('battery-layout', { isActive: false });
      updateNode('inspector-layout', { isActive: false });
      updateNode('bulb-layout', { isLit: false });
    }
  }, [animateLayoutPath, isAnimating, updateNode]);

  const nodeTypes: NodeTypes = {
    switch: (props: any) => {
      const isEffect = props.id === 'switch-effect';
      return (
        <CircuitSwitchNode
          {...props}
          data={{
            ...props.data,
            onToggle: isEffect ? handleEffectToggle : handleLayoutToggle,
            isOn: isEffect ? switchOnEffect : switchOnLayout,
          }}
        />
      );
    },
    battery: CircuitBatteryNode,
    inspector: CircuitInspectorNode,
    bulb: CircuitLightBulbNode,
  };

  return (
    <div className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        className="bg-gradient-to-br from-orange-50 via-purple-50 to-green-50"
      >
        <Background color="#e5e7eb" gap={16} />
        <Controls className="bg-white border shadow-md" />
        <MiniMap className="bg-white border shadow-md" />
      </ReactFlow>

      {/* Explanation Panel */}
      <div className="absolute top-4 right-4 bg-white p-4 rounded-lg shadow-lg max-w-md border-2 border-purple-400">
        <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
          <span>⏱️</span>
          Circuit Inspector = Measuring DOM
        </h3>

        <div className="space-y-3 text-sm">
          <div className="bg-blue-50 border border-blue-300 rounded p-3">
            <div className="font-bold text-blue-700 mb-2">🔌 The Electrical Metaphor</div>
            <div className="text-blue-600 space-y-1 text-xs">
              <div>• <strong>Inspector</strong> = Measuring DOM elements</div>
              <div>• <strong>Bulb wrong color</strong> = Element at wrong position/size</div>
              <div>• <strong>Color correction</strong> = Adjusting position/size</div>
              <div>• <strong>Flicker</strong> = User sees the jump!</div>
            </div>
          </div>

          <div className="bg-orange-50 border border-orange-300 rounded p-3">
            <div className="font-bold text-orange-700 mb-2">⚠️ useEffect: Measure AFTER</div>
            <div className="text-orange-600 space-y-1 text-xs">
              <div>1. Render with wrong values (red bulb)</div>
              <div>2. Paint → <strong>User sees wrong position!</strong></div>
              <div>3. Measure DOM in useEffect</div>
              <div>4. Update → Repaint = <strong>Flicker!</strong></div>
            </div>
          </div>

          <div className="bg-green-50 border border-green-300 rounded p-3">
            <div className="font-bold text-green-700 mb-2">✅ useLayoutEffect: Measure BEFORE</div>
            <div className="text-green-600 space-y-1 text-xs">
              <div>1. Render</div>
              <div>2. Measure DOM in useLayoutEffect</div>
              <div>3. Calculate correct values</div>
              <div>4. Paint → <strong>User sees correct position!</strong></div>
            </div>
          </div>

          <div className="bg-purple-100 border border-purple-400 rounded p-3">
            <div className="font-bold text-purple-700 mb-2">💡 Real-World Examples</div>
            <div className="text-purple-600 space-y-1 text-xs">
              <div>• <strong>Tooltips:</strong> Position before showing (no jump)</div>
              <div>• <strong>Animations:</strong> Measure start position (smooth)</div>
              <div>• <strong>Scroll restore:</strong> Set position before paint (no flash)</div>
            </div>
          </div>

          <div className="bg-red-50 border border-red-400 rounded p-2 text-xs">
            <strong className="text-red-700">⚠️ Warning:</strong>
            <div className="text-red-600 mt-1">
              useLayoutEffect blocks paint! Only use when you truly need to prevent flicker by measuring DOM.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
