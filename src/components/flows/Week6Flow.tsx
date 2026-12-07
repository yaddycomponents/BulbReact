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
      counter: 0,
      counterLabel: 'Elements updated by hand',
      counterTone: 'manual',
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
  // "Vanilla, done right": update all 10 bulbs in one go, so the browser paints once.
  const [doneRight, setDoneRight] = useState(false);

  const slowNote = 'Spread over 10 steps on purpose, so 10 paints';
  const fastNote = 'All 10 written in one go, so 1 paint';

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
    updateNode('bulbs', { litBulbs: 0, counter: 0 });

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

    // Step 3: Your code updates every bulb itself.
    updateEdge('e3', true);
    if (doneRight) {
      // Real code: all writes in one task, so the browser paints once.
      updateNode('bulbs', { litBulbs: 10, counter: 10, counterNote: fastNote });
    } else {
      // Slowed down on purpose so you can watch each manual update.
      for (let i = 1; i <= 10; i++) {
        updateNode('bulbs', { litBulbs: i, counter: i, counterNote: slowNote });
        await new Promise(resolve => setTimeout(resolve, 300));
      }
    }

    await new Promise(resolve => setTimeout(resolve, 1000));

    // Clear executing states
    updateNode('battery', { isActive: false });
    updateNode('wire1', { isActive: false });

    setIsAnimating(false);
  }, [updateNode, updateEdge, isAnimating, doneRight]);

  const animateOff = useCallback(async () => {
    if (isAnimating) return;
    setIsAnimating(true);

    // Again, your code must turn off every bulb itself.
    if (doneRight) {
      updateNode('bulbs', { litBulbs: 0, counter: 10, counterNote: fastNote });
    } else {
      for (let i = 10; i > 0; i--) {
        updateNode('bulbs', { litBulbs: i - 1, counter: 11 - i, counterNote: slowNote });
        await new Promise(resolve => setTimeout(resolve, 300));
      }
    }

    // Final reset
    setSwitchOn(false);
    await new Promise(resolve => setTimeout(resolve, 500));
    updateNode('bulbs', { litBulbs: 0, counter: 0 });
    setIsAnimating(false);
  }, [updateNode, isAnimating, doneRight]);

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
        <h3 className="font-bold text-lg flex items-center gap-2">
          <span>⚡</span>
          Vanilla JS: The Problem
        </h3>
        <p className="text-sm text-gray-500 mb-3">The problem is bookkeeping, not speed</p>
        <div className="space-y-3 text-sm text-gray-700">
          <div className="bg-red-50 border border-red-300 rounded p-3">
            <div className="font-bold text-red-700 mb-2">❌ Direct DOM Updates</div>
            <div className="text-red-600 space-y-1">
              <div>• Update 10 elements = 10 separate DOM operations</div>
              <div>• Your code must find and update every element by hand</div>
              <div>• Forget one element and the UI shows stale data</div>
            </div>
          </div>

          <div className="bg-orange-50 border border-orange-300 rounded p-3">
            <div className="font-bold text-orange-700 mb-2">📋 The Real Cost</div>
            <div className="text-orange-600 space-y-1">
              <div>• The more places that show the same data, the more code you write to keep them in sync</div>
            </div>
          </div>

          <label className="flex items-start gap-2 bg-gray-50 border border-gray-300 rounded p-3 cursor-pointer">
            <input
              type="checkbox"
              className="mt-1"
              checked={doneRight}
              disabled={isAnimating}
              onChange={(e) => setDoneRight(e.target.checked)}
            />
            <span>
              <span className="font-bold text-gray-800">Vanilla, done right</span>
              <span className="block text-xs text-gray-600">
                Update all 10 bulbs in one go. The browser batches the writes and paints once, with no virtual DOM.
              </span>
            </span>
          </label>

          <div className="text-xs text-gray-600 italic space-y-1">
            {doneRight ? (
              <div>👉 Click ON or OFF: your loop writes all 10 bulbs in one go, so you see one paint. You still had to write the code that touches every bulb.</div>
            ) : (
              <div>👉 Click ON: this demo updates bulbs one at a time, slowed down so you can see each manual update. Real code would update them in one go.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
