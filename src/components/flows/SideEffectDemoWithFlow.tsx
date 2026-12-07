import { FlowShell } from '../shared/FlowShell';
import { useEffect, useRef, useState, useCallback } from 'react';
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
import { BadEffectRoomNode } from '../nodes/BadEffectRoomNode';
import { GoodEffectRoomNode } from '../nodes/GoodEffectRoomNode';
import { TimerTriggerNode } from '../nodes/TimerTriggerNode';
import { LifecycleStageNode } from '../nodes/LifecycleStageNode';

const TRIGGER_RADIUS = 200;

// Lifecycle nodes for BAD path
const createBadLifecycleNodes = (): Node[] => [
  {
    id: 'bad-1',
    type: 'lifecycle',
    position: { x: 50, y: 600 },
    data: { label: '1. Render', stage: 'render', isActive: false, isCompleted: false },
  },
  {
    id: 'bad-2',
    type: 'lifecycle',
    position: { x: 50, y: 720 },
    data: { label: '2. setTimeout() ← IN RENDER!', stage: 'error', isActive: false, isCompleted: false },
  },
  {
    id: 'bad-3',
    type: 'lifecycle',
    position: { x: 50, y: 840 },
    data: { label: '3. setState()', stage: 'warning', isActive: false, isCompleted: false },
  },
  {
    id: 'bad-4',
    type: 'lifecycle',
    position: { x: 50, y: 960 },
    data: { label: '4. Re-render', stage: 'error', isActive: false, isCompleted: false },
  },
  {
    id: 'bad-loop',
    type: 'lifecycle',
    position: { x: 50, y: 1080 },
    data: { label: 'LOOP BACK!', stage: 'explosion', isActive: false, isCompleted: false },
  },
];

// Lifecycle nodes for GOOD path
const createGoodLifecycleNodes = (): Node[] => [
  {
    id: 'good-1',
    type: 'lifecycle',
    position: { x: 650, y: 600 },
    data: { label: '1. Render', stage: 'render', isActive: false, isCompleted: false },
  },
  {
    id: 'good-2',
    type: 'lifecycle',
    position: { x: 650, y: 700 },
    data: { label: '2. Commit DOM', stage: 'commit', isActive: false, isCompleted: false },
  },
  {
    id: 'good-3',
    type: 'lifecycle',
    position: { x: 650, y: 800 },
    data: { label: '3. useEffect runs', stage: 'success', isActive: false, isCompleted: false },
  },
  {
    id: 'good-4',
    type: 'lifecycle',
    position: { x: 650, y: 900 },
    data: { label: '4. setTimeout()', stage: 'success', isActive: false, isCompleted: false },
  },
  {
    id: 'good-5',
    type: 'lifecycle',
    position: { x: 650, y: 1000 },
    data: { label: '5. setState()', stage: 'success', isActive: false, isCompleted: false },
  },
  {
    id: 'good-6',
    type: 'lifecycle',
    position: { x: 650, y: 1100 },
    data: { label: '6. Cleanup', stage: 'cleanup', isActive: false, isCompleted: false },
  },
  {
    id: 'good-done',
    type: 'lifecycle',
    position: { x: 650, y: 1200 },
    data: { label: 'Done!', stage: 'complete', isActive: false, isCompleted: false },
  },
];

const createBadEdges = (): Edge[] => [
  { id: 'be1', source: 'bad-1', target: 'bad-2', animated: false, style: { stroke: '#F04438', strokeWidth: 3 }, markerEnd: { type: 'arrowclosed', color: '#F04438' } },
  { id: 'be2', source: 'bad-2', target: 'bad-3', animated: false, style: { stroke: '#F04438', strokeWidth: 3 }, markerEnd: { type: 'arrowclosed', color: '#F04438' } },
  { id: 'be3', source: 'bad-3', target: 'bad-4', animated: false, style: { stroke: '#F04438', strokeWidth: 3 }, markerEnd: { type: 'arrowclosed', color: '#F04438' } },
  { id: 'be4', source: 'bad-4', target: 'bad-loop', animated: false, style: { stroke: '#F04438', strokeWidth: 3 }, markerEnd: { type: 'arrowclosed', color: '#F04438' } },
  { id: 'be-loop', source: 'bad-loop', target: 'bad-2', animated: false, style: { stroke: '#F04438', strokeWidth: 4, strokeDasharray: '5,5' }, markerEnd: { type: 'arrowclosed', color: '#F04438' }, label: 'loops forever' },
];

const createGoodEdges = (): Edge[] => [
  { id: 'ge1', source: 'good-1', target: 'good-2', animated: false, style: { stroke: '#12B76A', strokeWidth: 3 }, markerEnd: { type: 'arrowclosed', color: '#12B76A' } },
  { id: 'ge2', source: 'good-2', target: 'good-3', animated: false, style: { stroke: '#12B76A', strokeWidth: 3 }, markerEnd: { type: 'arrowclosed', color: '#12B76A' } },
  { id: 'ge3', source: 'good-3', target: 'good-4', animated: false, style: { stroke: '#12B76A', strokeWidth: 3 }, markerEnd: { type: 'arrowclosed', color: '#12B76A' } },
  { id: 'ge4', source: 'good-4', target: 'good-5', animated: false, style: { stroke: '#12B76A', strokeWidth: 3 }, markerEnd: { type: 'arrowclosed', color: '#12B76A' } },
  { id: 'ge5', source: 'good-5', target: 'good-6', animated: false, style: { stroke: '#12B76A', strokeWidth: 3 }, markerEnd: { type: 'arrowclosed', color: '#12B76A' } },
  { id: 'ge6', source: 'good-6', target: 'good-done', animated: false, style: { stroke: '#12B76A', strokeWidth: 3 }, markerEnd: { type: 'arrowclosed', color: '#12B76A' } },
];

export function SideEffectDemoWithFlow() {
  const [activeRoom, setActiveRoom] = useState<'bad' | 'good' | 'none'>('none');
  const [loopCount, setLoopCount] = useState(0);
  const [badRenderCount, setBadRenderCount] = useState(0);
  const [goodRenderCount, setGoodRenderCount] = useState(0);

  const roomStates = useRef<{
    [key: string]: { triggerEffect: () => void; reset: () => void };
  }>({});

  const initialNodes: Node[] = [
    // Trigger
    { id: 'trigger', type: 'trigger', position: { x: 350, y: 50 }, data: { label: 'Drag Me!' }, draggable: true },
    // Rooms
    { id: 'bad-room', type: 'badRoom', position: { x: 50, y: 300 }, data: { label: 'Without useEffect', roomNumber: 'BAD' } },
    { id: 'good-room', type: 'goodRoom', position: { x: 600, y: 300 }, data: { label: 'With useEffect', roomNumber: 'GOOD' } },
    // Lifecycle nodes
    ...createBadLifecycleNodes(),
    ...createGoodLifecycleNodes(),
  ];

  const initialEdges: Edge[] = [
    ...createBadEdges(),
    ...createGoodEdges(),
  ];

  const nodeTypes: NodeTypes = {
    badRoom: (props: any) => (
      <BadEffectRoomNode
        {...props}
        onRegister={(triggerEffect: () => void, reset: () => void) => {
          roomStates.current[props.id] = { triggerEffect, reset };
        }}
        onRenderCountChange={setBadRenderCount}
      />
    ),
    goodRoom: (props: any) => (
      <GoodEffectRoomNode
        {...props}
        onRegister={(triggerEffect: () => void, reset: () => void) => {
          roomStates.current[props.id] = { triggerEffect, reset };
        }}
        onRenderCountChange={setGoodRenderCount}
      />
    ),
    trigger: TimerTriggerNode,
    lifecycle: LifecycleStageNode,
  };

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const updateLifecycleNode = useCallback((nodeId: string, isActive: boolean, isCompleted: boolean) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === nodeId) {
          return {
            ...node,
            data: { ...node.data, isActive, isCompleted },
          };
        }
        return node;
      })
    );
  }, [setNodes]);

  const updateEdgeAnimation = useCallback((edgeId: string, animated: boolean) => {
    setEdges((eds) =>
      eds.map((edge) => {
        if (edge.id === edgeId) {
          return { ...edge, animated };
        }
        return edge;
      })
    );
  }, [setEdges]);

  // Animate BAD lifecycle
  useEffect(() => {
    if (activeRoom !== 'bad') {
      // Reset bad nodes
      ['bad-1', 'bad-2', 'bad-3', 'bad-4', 'bad-loop'].forEach(id => {
        updateLifecycleNode(id, false, false);
      });
      setLoopCount(0);
      return;
    }

    let step = 0;
    let loops = 0;
    const badSteps = ['bad-1', 'bad-2', 'bad-3', 'bad-4', 'bad-loop'];

    const interval = setInterval(() => {
      // Update current step
      updateLifecycleNode(badSteps[step], true, false);

      // Mark previous as completed
      if (step > 0) {
        updateLifecycleNode(badSteps[step - 1], false, true);
      }

      // Animate edge
      updateEdgeAnimation(`be${step}`, true);

      step++;
      if (step >= badSteps.length) {
        step = 1; // Loop back to step 2
        loops++;
        setLoopCount(loops);
        updateEdgeAnimation('be-loop', true);
      }
    }, 400);

    return () => clearInterval(interval);
  }, [activeRoom, updateLifecycleNode, updateEdgeAnimation]);

  // Animate GOOD lifecycle
  useEffect(() => {
    if (activeRoom !== 'good') {
      // Reset good nodes
      ['good-1', 'good-2', 'good-3', 'good-4', 'good-5', 'good-6', 'good-done'].forEach(id => {
        updateLifecycleNode(id, false, false);
      });
      return;
    }

    let step = 0;
    const goodSteps = ['good-1', 'good-2', 'good-3', 'good-4', 'good-5', 'good-6', 'good-done'];

    const interval = setInterval(() => {
      if (step < goodSteps.length) {
        updateLifecycleNode(goodSteps[step], true, false);

        if (step > 0) {
          updateLifecycleNode(goodSteps[step - 1], false, true);
        }

        updateEdgeAnimation(`ge${step}`, true);
        step++;
      }
    }, 600);

    return () => clearInterval(interval);
  }, [activeRoom, updateLifecycleNode, updateEdgeAnimation]);

  // Detect trigger near rooms
  useEffect(() => {
    const triggerNode = nodes.find((n) => n.id === 'trigger');
    if (!triggerNode) return;

    const roomNodes = nodes.filter((n) => n.type === 'badRoom' || n.type === 'goodRoom');
    let nearestRoom: 'bad' | 'good' | 'none' = 'none';

    roomNodes.forEach((room) => {
      const distance = Math.sqrt(
        (triggerNode.position.x - room.position.x) ** 2 +
        (triggerNode.position.y - room.position.y) ** 2
      );

      const isNear = distance < TRIGGER_RADIUS;
      const roomState = roomStates.current[room.id];

      if (roomState) {
        if (isNear) {
          roomState.triggerEffect();
          nearestRoom = room.id === 'bad-room' ? 'bad' : 'good';
        } else {
          roomState.reset();
        }
      }
    });

    setActiveRoom(nearestRoom);
  }, [nodes]);

  return (
    <FlowShell
      panel={
        <>

      {/* Instructions */}
      <div>
        <h3 className="font-semibold text-lg mb-2">Drag Timer Trigger</h3>
        <ul className="text-sm space-y-1 text-gray-700">
          <li>• <strong className="text-red-700">Left:</strong> Bad room → loop that never ends</li>
          <li>• <strong className="text-green-700">Right:</strong> Good room → runs once</li>
          <li>• Watch lifecycle nodes light up below</li>
        </ul>
      </div>
      {/* Current State Indicator - Top Center */}
      <div>
        <div className="text-center rounded-lg border border-gray-200 p-4">
          <h3 className="font-semibold text-sm text-gray-900 mb-3">Timers started</h3>

          {activeRoom === 'none' && (
            <div className="bg-gray-50 border border-gray-200 rounded px-4 py-3 mb-3 ">
              <div className="text-gray-900 font-semibold text-sm mb-1">Drag the blue trigger near a room!</div>
              <div className="text-gray-600 text-xs">Watch how many timers each room starts</div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            {/* Bad Room State */}
            <div className={`p-3 rounded border-2 transition-all ${
              activeRoom === 'bad'
                ? 'bg-red-50 border-red-500 shadow-sm scale-105'
                : 'bg-gray-50 border-gray-300 opacity-50'
            }`}>
              <div className="text-xs font-semibold text-red-700 mb-1">WITHOUT useEffect</div>
              <div className="text-3xl font-semibold text-red-700">{badRenderCount}</div>
              <div className="text-[11px] text-red-700 mt-1">Timers {activeRoom === 'bad' && '(one per render, never stops)'}</div>
              {loopCount > 0 && activeRoom === 'bad' && (
                <div className="mt-2 bg-red-600 text-white px-2 py-1 rounded text-xs font-semibold ">
                  Loop #{loopCount}
                </div>
              )}
            </div>

            {/* Good Room State */}
            <div className={`p-3 rounded border-2 transition-all ${
              activeRoom === 'good'
                ? 'bg-green-50 border-green-500 shadow-sm scale-105'
                : 'bg-gray-50 border-gray-300 opacity-50'
            }`}>
              <div className="text-xs font-semibold text-green-700 mb-1">WITH useEffect</div>
              <div className="text-3xl font-semibold text-green-700">{goodRenderCount}</div>
              <div className="text-[11px] text-green-700 mt-1">Timers {activeRoom === 'good' && '(stays at 1)'}</div>
              {goodRenderCount > 0 && activeRoom === 'good' && (
                <div className="mt-2 bg-green-600 text-white px-2 py-1 rounded text-xs font-semibold">
                  Controlled
                </div>
              )}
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
