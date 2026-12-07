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
        className=" "
        defaultViewport={{ x: 0, y: 0, zoom: 0.9 }}
      >
        <Background color="#D0D5DD" gap={16} />
        <Controls className="bg-white border shadow-sm" />
        <MiniMap
          className="bg-white border shadow-sm"
          nodeColor={(node) => {
            if (node.id === 'trigger') return '#7F56D9';
            if (node.type === 'badRoom') return '#F04438';
            if (node.type === 'goodRoom') return '#7F56D9';
            return '#667085';
          }}
        />
      </ReactFlow>

      {/* Instructions */}
      <div className="absolute top-4 left-4 bg-white p-4 rounded-lg shadow-sm max-w-md border border-gray-200">
        <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
          <span className="text-2xl"></span>
          How to Use
        </h3>
        <ul className="text-sm space-y-2 text-gray-700">
          <li className="flex items-start gap-2">
            <span className="text-gray-600 font-semibold">1.</span>
            <span><strong>Drag the blue "Timer Trigger"</strong> node near a room</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-red-700 font-semibold">2.</span>
            <span><strong>Red room (WITHOUT useEffect)</strong> → Infinite loop!</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-700 font-semibold">3.</span>
            <span><strong>Green room (WITH useEffect)</strong> → Controlled!</span>
          </li>
        </ul>
      </div>

      {/* Animated Lifecycle Diagram */}
      <div className="absolute bottom-4 left-4 max-w-md">
        <div className="mb-2 bg-white px-3 py-2 rounded-t-lg border border-b-0 border-gray-200">
          <h3 className="font-semibold text-sm text-gray-900 flex items-center gap-2">
            <span className="text-xl"></span>
            Live React Lifecycle
          </h3>
        </div>
        <AnimatedLifecycleDiagram roomType={activeRoom} isActive={activeRoom !== 'none'} />
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 right-4 bg-white p-3 rounded-lg shadow-sm border border-gray-300">
        <h4 className="font-semibold text-sm mb-2">Legend</h4>
        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-brand-600 rounded"></div>
            <span>Timer Trigger (Drag me!)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-600 rounded"></div>
            <span>Without useEffect</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-600 rounded"></div>
            <span>With useEffect</span>
          </div>
        </div>
      </div>
    </div>
  );
}
