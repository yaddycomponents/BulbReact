import { ReactFlow, Background, Controls, useNodesState, useEdgesState, type NodeTypes } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { RoomNode } from '../nodes/RoomNode';

const nodeTypes: NodeTypes = {
  room: RoomNode,
};

const initialNodes = [
  {
    id: 'room1',
    type: 'room',
    position: { x: 400, y: 200 },
    data: {
      label: 'Room 1A',
      roomNumber: '1A',
    },
  },
];

const initialEdges: any[] = [];

export function Week1Flow() {
  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, , onEdgesChange] = useEdgesState(initialEdges);

  return (
    <div className="w-full h-full">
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
    </div>
  );
}
