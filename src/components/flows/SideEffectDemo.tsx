import { useEffect, useRef } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  type NodeTypes,
  type Node
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { BadEffectRoomNode } from '../nodes/BadEffectRoomNode';
import { GoodEffectRoomNode } from '../nodes/GoodEffectRoomNode';
import { TimerTriggerNode } from '../nodes/TimerTriggerNode';

const TRIGGER_RADIUS = 200;

export function SideEffectDemo() {
  const roomStates = useRef<{
    [key: string]: {
      triggerEffect: () => void;
      reset: () => void;
    }
  }>({});

  const nodeTypes: NodeTypes = {
    badRoom: (props: any) => (
      <BadEffectRoomNode
        {...props}
        onRegister={(triggerEffect: () => void, reset: () => void) => {
          roomStates.current[props.id] = { triggerEffect, reset };
        }}
      />
    ),
    goodRoom: (props: any) => (
      <GoodEffectRoomNode
        {...props}
        onRegister={(triggerEffect: () => void, reset: () => void) => {
          roomStates.current[props.id] = { triggerEffect, reset };
        }}
      />
    ),
    trigger: TimerTriggerNode,
  };

  const initialNodes: Node[] = [
    // Trigger (draggable)
    {
      id: 'trigger',
      type: 'trigger',
      position: { x: 450, y: 50 },
      data: { label: 'Drag Me!' },
      draggable: true,
    },

    // Bad Room (WITHOUT useEffect)
    {
      id: 'bad-room',
      type: 'badRoom',
      position: { x: 100, y: 300 },
      data: {
        label: 'Without useEffect',
        roomNumber: 'BAD',
      },
    },

    // Good Room (WITH useEffect)
    {
      id: 'good-room',
      type: 'goodRoom',
      position: { x: 600, y: 300 },
      data: {
        label: 'With useEffect',
        roomNumber: 'GOOD',
      },
    },
  ];

  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, , onEdgesChange] = useEdgesState([]);

  // Detect when trigger is near rooms
  useEffect(() => {
    const triggerNode = nodes.find((n) => n.id === 'trigger');
    if (!triggerNode) return;

    const roomNodes = nodes.filter((n) => n.type === 'badRoom' || n.type === 'goodRoom');

    roomNodes.forEach((room) => {
      const distance = Math.sqrt(
        Math.pow(triggerNode.position.x - room.position.x, 2) +
          Math.pow(triggerNode.position.y - room.position.y, 2)
      );

      const isNear = distance < TRIGGER_RADIUS;
      const roomState = roomStates.current[room.id];

      if (roomState) {
        if (isNear) {
          roomState.triggerEffect();
        } else {
          roomState.reset();
        }
      }
    });
  }, [nodes]);

  return (
    <div className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        className="bg-gradient-to-br from-red-50 to-green-50"
        defaultViewport={{ x: 0, y: 0, zoom: 0.9 }}
      >
        <Background color="#e5e7eb" gap={16} />
        <Controls className="bg-white border shadow-md" />
        <MiniMap
          className="bg-white border shadow-md"
          nodeColor={(node) => {
            if (node.id === 'trigger') return '#3b82f6';
            if (node.type === 'badRoom') return '#ef4444';
            if (node.type === 'goodRoom') return '#10b981';
            return '#6b7280';
          }}
        />
      </ReactFlow>

      {/* Instructions */}
      <div className="absolute top-4 left-4 bg-white p-4 rounded-lg shadow-lg max-w-md border-2 border-blue-400">
        <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
          <span className="text-2xl">👆</span>
          How to Use
        </h3>
        <ul className="text-sm space-y-2 text-gray-700">
          <li className="flex items-start gap-2">
            <span className="text-blue-600 font-bold">1.</span>
            <span><strong>Drag the blue "Timer Trigger"</strong> node near a room</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-red-600 font-bold">2.</span>
            <span><strong>Red room (WITHOUT useEffect)</strong> → Infinite loop! 💥</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-600 font-bold">3.</span>
            <span><strong>Green room (WITH useEffect)</strong> → Controlled! ✅</span>
          </li>
        </ul>
      </div>

      {/* Lifecycle Diagram */}
      <div className="absolute bottom-4 left-4 bg-white p-4 rounded-lg shadow-xl border-2 border-purple-400 max-w-3xl">
        <h3 className="font-bold text-sm mb-3 text-purple-700 flex items-center gap-2">
          <span className="text-xl">🔄</span>
          React Lifecycle: Where Things Break
        </h3>

        <div className="grid grid-cols-2 gap-4">
          {/* Without useEffect - Broken */}
          <div className="space-y-2">
            <div className="font-semibold text-xs text-red-700 mb-1">❌ WITHOUT useEffect</div>
            <div className="space-y-1 text-[10px]">
              <div className="flex items-center gap-2 p-1 bg-blue-50 border-l-4 border-blue-400">
                <span className="font-bold">1.</span>
                <span>Component Renders</span>
              </div>
              <div className="flex items-center gap-2 p-1 bg-red-100 border-l-4 border-red-600">
                <span className="font-bold text-red-600">2.</span>
                <span className="text-red-700"><strong>setTimeout() runs</strong> ← RUNS IN RENDER!</span>
              </div>
              <div className="flex items-center gap-2 p-1 bg-orange-100 border-l-4 border-orange-500">
                <span className="font-bold">3.</span>
                <span>Timer fires → setState()</span>
              </div>
              <div className="flex items-center gap-2 p-1 bg-red-100 border-l-4 border-red-600">
                <span className="font-bold text-red-600">4.</span>
                <span className="text-red-700"><strong>Re-render triggered!</strong></span>
              </div>
              <div className="flex items-center gap-2 p-1 bg-red-200 border-l-4 border-red-800 animate-pulse">
                <span className="font-bold text-red-800">5.</span>
                <span className="text-red-900"><strong>NEW setTimeout() created</strong> ← LOOP!</span>
              </div>
              <div className="flex items-center gap-2 p-1 bg-gray-900 text-red-400">
                <span className="font-bold">∞</span>
                <span>Steps 2-5 repeat forever 💥</span>
              </div>
            </div>
          </div>

          {/* With useEffect - Fixed */}
          <div className="space-y-2">
            <div className="font-semibold text-xs text-green-700 mb-1">✅ WITH useEffect</div>
            <div className="space-y-1 text-[10px]">
              <div className="flex items-center gap-2 p-1 bg-blue-50 border-l-4 border-blue-400">
                <span className="font-bold">1.</span>
                <span>Component Renders</span>
              </div>
              <div className="flex items-center gap-2 p-1 bg-green-100 border-l-4 border-green-600">
                <span className="font-bold text-green-600">2.</span>
                <span className="text-green-700"><strong>Render completes</strong> ← Clean!</span>
              </div>
              <div className="flex items-center gap-2 p-1 bg-purple-100 border-l-4 border-purple-500">
                <span className="font-bold">3.</span>
                <span>DOM updates committed</span>
              </div>
              <div className="flex items-center gap-2 p-1 bg-green-100 border-l-4 border-green-600">
                <span className="font-bold text-green-600">4.</span>
                <span className="text-green-700"><strong>useEffect runs</strong> ← AFTER commit!</span>
              </div>
              <div className="flex items-center gap-2 p-1 bg-teal-100 border-l-4 border-teal-500">
                <span className="font-bold">5.</span>
                <span>setTimeout() created (once)</span>
              </div>
              <div className="flex items-center gap-2 p-1 bg-green-100 border-l-4 border-green-500">
                <span className="font-bold">6.</span>
                <span>Timer fires → setState()</span>
              </div>
              <div className="flex items-center gap-2 p-1 bg-green-100 border-l-4 border-green-600">
                <span className="font-bold">7.</span>
                <span>Re-render</span>
              </div>
              <div className="flex items-center gap-2 p-1 bg-amber-100 border-l-4 border-amber-500">
                <span className="font-bold">8.</span>
                <span>Cleanup runs (clears old timer)</span>
              </div>
              <div className="flex items-center gap-2 p-1 bg-gray-900 text-green-400">
                <span className="font-bold">✓</span>
                <span>Controlled! Only runs when deps change</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-gray-200">
          <div className="text-[10px] text-gray-600">
            <strong className="text-red-600">Key Problem:</strong> Without useEffect, side effects run <strong>during render</strong> → triggers setState → causes re-render → runs side effect again → <strong className="text-red-600">INFINITE LOOP!</strong>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 right-4 bg-white p-3 rounded-lg shadow-lg border-2 border-gray-300">
        <h4 className="font-semibold text-sm mb-2">Legend</h4>
        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded"></div>
            <span>Timer Trigger (Drag me!)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span>❌ Without useEffect</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span>✅ With useEffect</span>
          </div>
        </div>
      </div>
    </div>
  );
}
