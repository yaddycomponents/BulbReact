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
import { CircuitTransformerNode } from '../nodes/CircuitTransformerNode';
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
      label: 'Step 1: setState × 10',
      code: 'setState(prev => ({...prev, [i]: true}))',
      isActive: false,
    },
  },
  {
    id: 'transformer',
    type: 'transformer',
    position: { x: 60, y: 540 },
    data: { label: '🔧 Virtual DOM Batching', isActive: false },
  },
  {
    id: 'wire2',
    type: 'wire',
    position: { x: 60, y: 760 },
    data: {
      label: 'Step 2: Commit the Changes',
      code: 'React writes only what changed to the DOM',
      isActive: false,
    },
  },
  {
    id: 'bulbs',
    type: 'multiBulb',
    position: { x: 50, y: 920 },
    data: {
      label: '💡 10 DOM Elements',
      bulbCount: 10,
      litBulbs: 0,
      counter: 0,
      counterLabel: 'Renders',
      counterTone: 'react',
      counterNote: 'React updated all 10 bulbs for you',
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
    style: { stroke: '#8b5cf6', strokeWidth: 3 },
    markerEnd: { type: 'arrowclosed', color: '#8b5cf6' },
  },
  {
    id: 'e3',
    source: 'wire1',
    target: 'transformer',
    animated: false,
    style: { stroke: '#8b5cf6', strokeWidth: 3 },
    markerEnd: { type: 'arrowclosed', color: '#8b5cf6' },
  },
  {
    id: 'e4',
    source: 'transformer',
    target: 'wire2',
    animated: false,
    style: { stroke: '#10b981', strokeWidth: 3 },
    markerEnd: { type: 'arrowclosed', color: '#10b981' },
  },
  {
    id: 'e5',
    source: 'wire2',
    target: 'bulbs',
    animated: false,
    style: { stroke: '#eab308', strokeWidth: 3 },
    markerEnd: { type: 'arrowclosed', color: '#eab308' },
  },
];

export function Week7Flow() {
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
    updateNode('transformer', { isActive: false });
    updateNode('wire2', { isActive: false });
    updateNode('bulbs', { litBulbs: 0, counter: 0 });

    // Wait a bit
    await new Promise(resolve => setTimeout(resolve, 300));

    // Step 1: Activate battery
    updateNode('battery', { isActive: true });
    updateEdge('e1', true);
    await new Promise(resolve => setTimeout(resolve, 500));

    // Step 2: setState × 10 (batched)
    updateNode('wire1', { isActive: true });
    updateEdge('e2', true);
    await new Promise(resolve => setTimeout(resolve, 600));

    // Step 3: Virtual DOM diff & batching
    updateNode('transformer', { isActive: true });
    updateEdge('e3', true);
    await new Promise(resolve => setTimeout(resolve, 800));

    // Step 4: Commit: React writes the changes to the DOM
    updateNode('wire2', { isActive: true });
    updateEdge('e4', true);
    await new Promise(resolve => setTimeout(resolve, 400));

    // Step 5: 10 state updates were batched into ONE render, so all bulbs light together
    updateEdge('e5', true);
    updateNode('bulbs', { litBulbs: 10, counter: 1 });
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Clear executing states
    updateNode('battery', { isActive: false });
    updateNode('wire1', { isActive: false });
    updateNode('transformer', { isActive: false });
    updateNode('wire2', { isActive: false });

    setIsAnimating(false);
  }, [updateNode, updateEdge, isAnimating]);

  const animateOff = useCallback(async () => {
    if (isAnimating) return;
    setIsAnimating(true);

    // Activate Virtual DOM batching
    updateNode('transformer', { isActive: true });
    await new Promise(resolve => setTimeout(resolve, 800));

    // One more state change, one more render: React turns off all 10 bulbs
    updateNode('bulbs', { litBulbs: 0, counter: 2 });
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Final reset
    updateNode('transformer', { isActive: false });
    setSwitchOn(false);
    await new Promise(resolve => setTimeout(resolve, 500));
    updateNode('bulbs', { litBulbs: 0, counter: 0 });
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
    transformer: CircuitTransformerNode,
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
        className="bg-gradient-to-br from-blue-50 via-purple-50 to-green-50"
      >
        <Background color="#e5e7eb" gap={16} />
        <Controls className="bg-white border shadow-md" />
        <MiniMap className="bg-white border shadow-md" />
      </ReactFlow>

      {/* Explanation Panel */}
      <div className="absolute top-4 right-4 bg-white p-4 rounded-lg shadow-lg max-w-sm border-2 border-green-400">
        <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
          <span>⚛️</span>
          React: The Solution
        </h3>
        <div className="space-y-3 text-sm text-gray-700">
          <div className="bg-purple-50 border border-purple-300 rounded p-3">
            <div className="font-bold text-purple-700 mb-2">🔧 Virtual DOM Batching</div>
            <div className="text-purple-600 space-y-1">
              <div>• 10 setState calls = queued updates</div>
              <div>• Virtual DOM diffs old vs new</div>
              <div>• Calculates minimal changes needed</div>
            </div>
          </div>

          <div className="bg-green-50 border border-green-300 rounded p-3">
            <div className="font-bold text-green-700 mb-2">✅ What You Get</div>
            <div className="text-green-600 space-y-1">
              <div>• React batches the 10 state changes into one render</div>
              <div>• You never touch the bulb elements yourself</div>
              <div>• UI = f(state): change the state, React updates the DOM</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded p-3 text-center font-bold">
            ✅ One state change, one render, and no element forgotten
          </div>

          <div className="text-xs text-gray-600 italic space-y-1">
            <div>👉 Click ON: ALL bulbs light up AT ONCE (one render)</div>
            <div>👉 Click OFF: ALL bulbs turn off AT ONCE (one more render)</div>
            <div className="font-bold text-green-600">Total: 2 state changes. React handles all 10 bulbs each time</div>
          </div>
        </div>
      </div>
    </div>
  );
}
