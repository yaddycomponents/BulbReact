import { FlowShell } from '../shared/FlowShell';
import { useCallback, useRef, useState } from 'react';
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
import { CircuitWireNode } from '../nodes/CircuitWireNode';
import { CircuitTransformerNode } from '../nodes/CircuitTransformerNode';
import { MultiBulbNode } from '../nodes/MultiBulbNode';
import { DomLogNode } from '../nodes/DomLogNode';
import type { DomLogEntry } from '../shared/DomWriteLog';

type NewLogEntry = { kind: DomLogEntry['kind']; text?: string };

const commitWrites = (value: 'on' | 'off'): NewLogEntry[] =>
  Array.from({ length: 10 }, (_, i) => ({ kind: 'write', text: `bulbs[${i}].className = "${value}"` }));

const createInitialNodes = (): Node[] => [
  {
    id: 'switch',
    type: 'switch',
    position: { x: 100, y: 0 },
    data: { label: 'Update 10 Elements' },
  },
  {
    id: 'battery',
    type: 'battery',
    position: { x: 90, y: 300 },
    data: { label: 'JavaScript Engine', isActive: false },
  },
  {
    id: 'wire1',
    type: 'wire',
    position: { x: 60, y: 580 },
    data: {
      label: 'Step 1: setState × 10',
      code: 'setState(prev => ({...prev, [i]: true}))',
      isActive: false,
    },
  },
  {
    id: 'transformer',
    type: 'transformer',
    position: { x: 60, y: 760 },
    data: { label: 'Virtual DOM Batching', isActive: false },
  },
  {
    id: 'wire2',
    type: 'wire',
    position: { x: 60, y: 1010 },
    data: {
      label: 'Step 2: Commit the Changes',
      code: 'React writes only what changed to the DOM',
      isActive: false,
    },
  },
  {
    id: 'bulbs',
    type: 'multiBulb',
    position: { x: 50, y: 1170 },
    data: {
      label: '10 DOM Elements',
      bulbCount: 10,
      litBulbs: 0,
      counter: 0,
      counterLabel: 'Renders',
      counterTone: 'react',
      counterNote: 'React updated all 10 bulbs for you',
    },
  },
  {
    id: 'domlog',
    type: 'domLog',
    position: { x: 460, y: 1010 },
    data: {
      title: 'DOM updates',
      subtitle: "React's steps in grey, then the writes React makes for you",
      entries: [],
    },
  },
];

const createInitialEdges = (): Edge[] => [
  {
    id: 'e1',
    source: 'switch',
    target: 'battery',
    animated: false,
    style: { stroke: '#7F56D9', strokeWidth: 3 },
    markerEnd: { type: 'arrowclosed', color: '#7F56D9' },
  },
  {
    id: 'e2',
    source: 'battery',
    target: 'wire1',
    animated: false,
    style: { stroke: '#7F56D9', strokeWidth: 3 },
    markerEnd: { type: 'arrowclosed', color: '#7F56D9' },
  },
  {
    id: 'e3',
    source: 'wire1',
    target: 'transformer',
    animated: false,
    style: { stroke: '#7F56D9', strokeWidth: 3 },
    markerEnd: { type: 'arrowclosed', color: '#7F56D9' },
  },
  {
    id: 'e4',
    source: 'transformer',
    target: 'wire2',
    animated: false,
    style: { stroke: '#7F56D9', strokeWidth: 3 },
    markerEnd: { type: 'arrowclosed', color: '#7F56D9' },
  },
  {
    id: 'e5',
    source: 'wire2',
    target: 'bulbs',
    animated: false,
    style: { stroke: '#7F56D9', strokeWidth: 3 },
    markerEnd: { type: 'arrowclosed', color: '#7F56D9' },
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

  // The DOM log beside the bulbs: append rows, or start a fresh run.
  const logId = useRef(0);
  const appendLog = useCallback((items: NewLogEntry[]) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === 'domlog'
          ? {
              ...node,
              data: {
                ...node.data,
                entries: [
                  ...(node.data.entries as DomLogEntry[]),
                  ...items.map((item) => ({ ...item, id: ++logId.current }) as DomLogEntry),
                ],
              },
            }
          : node,
      ),
    );
  }, [setNodes]);
  const clearLog = useCallback(() => updateNode('domlog', { entries: [] }), [updateNode]);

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
    clearLog();

    // Wait a bit
    await new Promise(resolve => setTimeout(resolve, 300));

    // Step 1: Activate battery
    updateNode('battery', { isActive: true });
    updateEdge('e1', true);
    await new Promise(resolve => setTimeout(resolve, 500));

    // Step 2: setState × 10 (batched)
    updateNode('wire1', { isActive: true });
    appendLog([{ kind: 'step', text: 'Switch ON: setState × 10. Updates are queued, nothing is written yet' }]);
    updateEdge('e2', true);
    await new Promise(resolve => setTimeout(resolve, 600));

    // Step 3: Virtual DOM diff & batching
    updateNode('transformer', { isActive: true });
    appendLog([
      { kind: 'step', text: 'React renders once, with all 10 changes' },
      { kind: 'step', text: 'Diff against the last render: 10 bulbs changed' },
    ]);
    updateEdge('e3', true);
    await new Promise(resolve => setTimeout(resolve, 800));

    // Step 4: Commit: React writes the changes to the DOM
    updateNode('wire2', { isActive: true });
    updateEdge('e4', true);
    await new Promise(resolve => setTimeout(resolve, 400));

    // Step 5: 10 state updates were batched into ONE render, so all bulbs light together
    updateEdge('e5', true);
    updateNode('bulbs', { litBulbs: 10, counter: 1 });
    appendLog([...commitWrites('on'), { kind: 'paint', text: 'browser paints once' }]);
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Clear executing states
    updateNode('battery', { isActive: false });
    updateNode('wire1', { isActive: false });
    updateNode('transformer', { isActive: false });
    updateNode('wire2', { isActive: false });

    setIsAnimating(false);
  }, [updateNode, updateEdge, isAnimating, appendLog, clearLog]);

  const animateOff = useCallback(async () => {
    if (isAnimating) return;
    setIsAnimating(true);

    // Activate Virtual DOM batching
    updateNode('transformer', { isActive: true });
    appendLog([
      { kind: 'step', text: 'Switch OFF: setState. React renders and diffs: 10 bulbs changed' },
    ]);
    await new Promise(resolve => setTimeout(resolve, 800));

    // One more state change, one more render: React turns off all 10 bulbs
    updateNode('bulbs', { litBulbs: 0, counter: 2 });
    appendLog([...commitWrites('off'), { kind: 'paint', text: 'browser paints once' }]);
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Final reset
    updateNode('transformer', { isActive: false });
    setSwitchOn(false);
    await new Promise(resolve => setTimeout(resolve, 500));
    updateNode('bulbs', { litBulbs: 0, counter: 0 });
    setIsAnimating(false);
  }, [updateNode, isAnimating, appendLog]);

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
    domLog: DomLogNode,
  };

  return (
    <FlowShell
      panel={
        <>

      {/* Explanation Panel */}
      <div>
        <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
          <span></span>
          React: The Solution
        </h3>
        <div className="space-y-3 text-sm text-gray-700">
          <div className="bg-gray-50 border border-gray-200 rounded p-3">
            <div className="font-semibold text-gray-900 mb-2">Virtual DOM Batching</div>
            <div className="text-gray-600 space-y-1">
              <div>• 10 setState calls = queued updates</div>
              <div>• Virtual DOM diffs old vs new</div>
              <div>• Calculates minimal changes needed</div>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded p-3">
            <div className="font-semibold text-green-700 mb-2">What You Get</div>
            <div className="text-green-700 space-y-1">
              <div>• React batches the 10 state changes into one render</div>
              <div>• You never touch the bulb elements yourself</div>
              <div>• UI = f(state): change the state, React updates the DOM</div>
            </div>
          </div>

          <div className="bg-brand-600 text-white rounded p-3 text-center font-semibold">
            One state change, one render, and no element forgotten
          </div>

          <div className="text-xs text-gray-600 space-y-1">
            <div>Click ON: ALL bulbs light up AT ONCE (one render)</div>
            <div>Click OFF: ALL bulbs turn off AT ONCE (one more render)</div>
            <div className="font-semibold text-green-700">Total: 2 state changes. React handles all 10 bulbs each time</div>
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
