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
import { MultiBulbNode } from '../nodes/MultiBulbNode';
import { DomLogNode } from '../nodes/DomLogNode';
import type { DomLogEntry } from '../shared/DomWriteLog';

type NewLogEntry = { kind: DomLogEntry['kind']; text?: string };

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
    position: { x: 60, y: 560 },
    data: {
      label: 'Loop: Update Each Element',
      code: 'elements.forEach(el => el.style.color = "yellow")',
      isActive: false,
    },
  },
  {
    id: 'bulbs',
    type: 'multiBulb',
    position: { x: 50, y: 720 },
    data: {
      label: '10 DOM Elements',
      bulbCount: 10,
      litBulbs: 0,
      counter: 0,
      counterLabel: 'Elements updated by hand',
      counterTone: 'manual',
    },
  },
  {
    id: 'domlog',
    type: 'domLog',
    position: { x: 460, y: 560 },
    data: {
      title: 'DOM updates',
      subtitle: 'Every line your loop runs, and each time the browser paints',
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
    target: 'bulbs',
    animated: false,
    style: { stroke: '#7F56D9', strokeWidth: 3 },
    markerEnd: { type: 'arrowclosed', color: '#7F56D9' },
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
    updateNode('bulbs', { litBulbs: 0, counter: 0 });
    clearLog();
    appendLog([{ kind: 'step', text: 'Switch ON: your loop runs' }]);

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
      appendLog([
        ...Array.from({ length: 10 }, (_, i) => ({ kind: 'write' as const, text: `bulbs[${i}].style.color = "yellow"` })),
        { kind: 'paint', text: 'browser paints once' },
      ]);
    } else {
      // Slowed down on purpose so you can watch each manual update.
      // Each write lands in its own task, so the browser paints after each one.
      for (let i = 1; i <= 10; i++) {
        updateNode('bulbs', { litBulbs: i, counter: i, counterNote: slowNote });
        appendLog([{ kind: 'write', text: `bulbs[${i - 1}].style.color = "yellow"` }, { kind: 'paint' }]);
        await new Promise(resolve => setTimeout(resolve, 300));
      }
    }

    await new Promise(resolve => setTimeout(resolve, 1000));

    // Clear executing states
    updateNode('battery', { isActive: false });
    updateNode('wire1', { isActive: false });

    setIsAnimating(false);
  }, [updateNode, updateEdge, isAnimating, doneRight, appendLog, clearLog]);

  const animateOff = useCallback(async () => {
    if (isAnimating) return;
    setIsAnimating(true);

    // Again, your code must turn off every bulb itself.
    appendLog([{ kind: 'step', text: 'Switch OFF: your loop runs again' }]);
    if (doneRight) {
      updateNode('bulbs', { litBulbs: 0, counter: 10, counterNote: fastNote });
      appendLog([
        ...Array.from({ length: 10 }, (_, i) => ({ kind: 'write' as const, text: `bulbs[${i}].style.color = "gray"` })),
        { kind: 'paint', text: 'browser paints once' },
      ]);
    } else {
      for (let i = 10; i > 0; i--) {
        updateNode('bulbs', { litBulbs: i - 1, counter: 11 - i, counterNote: slowNote });
        appendLog([{ kind: 'write', text: `bulbs[${i - 1}].style.color = "gray"` }, { kind: 'paint' }]);
        await new Promise(resolve => setTimeout(resolve, 300));
      }
    }

    // Final reset
    setSwitchOn(false);
    await new Promise(resolve => setTimeout(resolve, 500));
    updateNode('bulbs', { litBulbs: 0, counter: 0 });
    setIsAnimating(false);
  }, [updateNode, isAnimating, doneRight, appendLog]);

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
    domLog: DomLogNode,
  };

  return (
    <FlowShell
      panel={
        <>

      {/* Explanation Panel */}
      <div>
        <h3 className="font-semibold text-lg flex items-center gap-2">
          <span></span>
          Vanilla JS: The Problem
        </h3>
        <p className="text-sm text-gray-500 mb-3">The problem is bookkeeping, not speed</p>
        <div className="space-y-3 text-sm text-gray-700">
          <div className="bg-red-50 border border-red-200 rounded p-3">
            <div className="font-semibold text-red-700 mb-2">Direct DOM Updates</div>
            <div className="text-red-700 space-y-1">
              <div>• Update 10 elements = 10 separate DOM operations</div>
              <div>• Your code must find and update every element by hand</div>
              <div>• Forget one element and the UI shows stale data</div>
            </div>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded p-3">
            <div className="font-semibold text-gray-900 mb-2">The Real Cost</div>
            <div className="text-gray-600 space-y-1">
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
              <span className="font-semibold text-gray-800">Vanilla, done right</span>
              <span className="block text-xs text-gray-600">
                Update all 10 bulbs in one go. The browser batches the writes and paints once, with no virtual DOM.
              </span>
            </span>
          </label>

          <div className="text-xs text-gray-600 space-y-1">
            {doneRight ? (
              <div>Click ON or OFF: your loop writes all 10 bulbs in one go, so you see one paint. You still had to write the code that touches every bulb.</div>
            ) : (
              <div>Click ON: this demo updates bulbs one at a time, slowed down so you can see each manual update. Real code would update them in one go.</div>
            )}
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
