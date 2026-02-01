import { useEffect, useRef, useState } from 'react';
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
import { AnimatedLifecycleDiagram } from '../shared/AnimatedLifecycleDiagram';

const TRIGGER_RADIUS = 200;

export function SideEffectDemo() {
  const [activeRoom, setActiveRoom] = useState<'bad' | 'good' | 'none'>('none');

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
    let nearestRoom: 'bad' | 'good' | 'none' = 'none';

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
          nearestRoom = room.id === 'bad-room' ? 'bad' : 'good';
        } else {
          roomState.reset();
        }
      }
    });

    setActiveRoom(nearestRoom);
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

      {/* Animated Lifecycle Diagram */}
      <div className="absolute bottom-4 left-4 max-w-md">
        <div className="mb-2 bg-white px-3 py-2 rounded-t-lg border-2 border-b-0 border-purple-400">
          <h3 className="font-bold text-sm text-purple-700 flex items-center gap-2">
            <span className="text-xl">🔄</span>
            Live React Lifecycle
          </h3>
        </div>
        <AnimatedLifecycleDiagram roomType={activeRoom} isActive={activeRoom !== 'none'} />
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
