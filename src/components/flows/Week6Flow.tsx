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
import { CircuitWireNode } from '../nodes/CircuitWireNode';
import { MultiBulbNode } from '../nodes/MultiBulbNode';

const createInitialNodes = (): Node[] => [
  {
    id: 'switch',
    type: 'switch',
    position: { x: 100, y: 30 },
    data: { label: '🎛️ Update 10 Elements' },
  },
  {
    id: 'battery',
    type: 'battery',
    position: { x: 90, y: 220 },
    data: { label: '🔋 JavaScript Engine', isActive: false },
  },
  {
    id: 'wire1',
    type: 'wire',
    position: { x: 60, y: 400 },
    data: {
      label: 'Loop: Update Each Element',
      code: 'elements.forEach(el => el.style.color = "yellow")',
      isActive: false,
    },
  },
  {
    id: 'bulbs',
    type: 'multiBulb',
    position: { x: 50, y: 560 },
    data: {
      label: '💡 10 DOM Elements',
      bulbCount: 10,
      litBulbs: 0,
      repaintCount: 0,
    },
  },
];

const createInitialEdges = (): Edge[] => [
  {
    id: 'e1',
    source: 'switch',
    target: 'battery',
    animated: false,
    style: { stroke: '#3b82f6', strokeWidth: 3 },
    markerEnd: { type: 'arrowclosed', color: '#3b82f6' },
  },
  {
    id: 'e2',
    source: 'battery',
    target: 'wire1',
    animated: false,
    style: { stroke: '#f97316', strokeWidth: 3 },
    markerEnd: { type: 'arrowclosed', color: '#f97316' },
  },
  {
    id: 'e3',
    source: 'wire1',
    target: 'bulbs',
    animated: false,
    style: { stroke: '#eab308', strokeWidth: 3 },
    markerEnd: { type: 'arrowclosed', color: '#eab308' },
  },
];

export function Week6Flow() {
  const [nodes, setNodes, onNodesChange] = useNodesState(createInitialNodes());
  const [edges, setEdges, onEdgesChange] = useEdgesState(createInitialEdges());
  const [isAnimating, setIsAnimating] = useState(false);
  const [switchOn, setSwitchOn] = useState(false);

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

  const animateFlow = useCallback(async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setSwitchOn(true);

    // Reset all
    updateNode('battery', { isActive: false });
    updateNode('wire1', { isActive: false });
    updateNode('bulbs', { litBulbs: 0, repaintCount: 0 });

    // Wait a bit
    await new Promise(resolve => setTimeout(resolve, 300));

    // Step 1: Activate battery
    updateNode('battery', { isActive: true });
    updateEdge('e1', true);
    await new Promise(resolve => setTimeout(resolve, 500));

    // Step 2: Start loop
    updateNode('wire1', { isActive: true });
    updateEdge('e2', true);
    await new Promise(resolve => setTimeout(resolve, 500));

    // Step 3: Light each bulb ONE BY ONE (showing individual repaints)
    updateEdge('e3', true);
    for (let i = 1; i <= 10; i++) {
      updateNode('bulbs', { litBulbs: i, repaintCount: i });
      await new Promise(resolve => setTimeout(resolve, 300)); // Slow, showing lag
    }

    await new Promise(resolve => setTimeout(resolve, 1000));

    // Clear executing states
    updateNode('battery', { isActive: false });
    updateNode('wire1', { isActive: false });

    setIsAnimating(false);
  }, [updateNode, updateEdge, isAnimating]);

  const animateOff = useCallback(async () => {
    if (isAnimating) return;
    setIsAnimating(true);

    // Turn off one by one (showing more repaints!)
    for (let i = 10; i > 0; i--) {
      updateNode('bulbs', { litBulbs: i - 1, repaintCount: 10 + (11 - i) });
      await new Promise(resolve => setTimeout(resolve, 300)); // Slow again
    }

    // Final reset
    setSwitchOn(false);
    await new Promise(resolve => setTimeout(resolve, 500));
    updateNode('bulbs', { litBulbs: 0, repaintCount: 0 });
    setIsAnimating(false);
  }, [updateNode, isAnimating]);

  const handleSwitchToggle = useCallback((newState: boolean) => {
    if (newState && !isAnimating) {
      animateFlow();
    } else if (!newState && !isAnimating) {
      animateOff();
    }
  }, [animateFlow, animateOff, isAnimating]);

  const nodeTypes: NodeTypes = {
    switch: (props: any) => (
      <CircuitSwitchNode {...props} data={{ ...props.data, onToggle: handleSwitchToggle, isOn: switchOn }} />
    ),
    battery: CircuitBatteryNode,
    wire: CircuitWireNode,
    multiBulb: MultiBulbNode,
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
        className="bg-gradient-to-br from-blue-50 via-orange-50 to-yellow-50"
      >
        <Background color="#e5e7eb" gap={16} />
        <Controls className="bg-white border shadow-md" />
        <MiniMap className="bg-white border shadow-md" />
      </ReactFlow>

      {/* Explanation Panel */}
      <div className="absolute top-4 right-4 bg-white p-4 rounded-lg shadow-lg max-w-sm border-2 border-red-400">
        <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
          <span>⚡</span>
          Vanilla JS: The Problem
        </h3>
        <div className="space-y-3 text-sm text-gray-700">
          <div className="bg-red-50 border border-red-300 rounded p-3">
            <div className="font-bold text-red-700 mb-2">❌ Direct DOM Updates</div>
            <div className="text-red-600 space-y-1">
              <div>• Update 10 elements = 10 separate DOM operations</div>
              <div>• Each operation triggers browser repaint</div>
              <div>• 10 repaints = SLOW & EXPENSIVE</div>
            </div>
          </div>

          <div className="bg-orange-50 border border-orange-300 rounded p-3">
            <div className="font-bold text-orange-700 mb-2">⏱️ Performance Cost</div>
            <div className="text-orange-600 space-y-1">
              <div>• Each repaint = ~16ms</div>
              <div>• 10 repaints = ~160ms</div>
              <div>• User sees visible lag!</div>
            </div>
          </div>

          <div className="text-xs text-gray-600 italic space-y-1">
            <div>👉 Click ON: Bulbs light up ONE BY ONE (10 repaints)</div>
            <div>👉 Click OFF: Bulbs turn off ONE BY ONE (10 MORE repaints!)</div>
            <div className="font-bold text-red-600">Total: 20 repaints for on+off cycle!</div>
          </div>
        </div>
      </div>
    </div>
  );
}
