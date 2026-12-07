import {
  Background,
  Controls,
  type NodeTypes,
  ReactFlow,
  useEdgesState,
  useNodesState,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { VoiceControlNode } from "../nodes/VoiceControlNode";

const nodeTypes: NodeTypes = {
  voice: VoiceControlNode,
};

const initialNodes = [
  {
    id: "voice1",
    type: "voice",
    position: { x: 400, y: 250 },
    data: {
      label: "Smart Room 1A",
      roomNumber: "1A",
    },
  },
];

const initialEdges: never[] = [];

export function Week8Flow() {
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
