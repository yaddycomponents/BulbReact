import {
  Background,
  Controls,
  MiniMap,
  type Node,
  type NodeTypes,
  ReactFlow,
  useEdgesState,
  useNodesState,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useEffect, useRef } from "react";
import { MotionSensorRoomNode } from "../nodes/MotionSensorRoomNode";
import { PersonNode } from "../nodes/PersonNode";

const DETECTION_RADIUS = 150;

export function Week3Flow() {
  const roomMotionStates = useRef<{
    [key: string]: { setMotionDetected: (detected: boolean) => void };
  }>({});

  const nodeTypes: NodeTypes = {
    motionRoom: (props: any) => (
      <MotionSensorRoomNode
        {...props}
        onRegister={(setMotionDetected: (detected: boolean) => void) => {
          roomMotionStates.current[props.id] = { setMotionDetected };
        }}
      />
    ),
    person: PersonNode,
  };

  const initialNodes: Node[] = [
    {
      id: "sensor-room1",
      type: "motionRoom",
      position: { x: 100, y: 300 },
      data: {
        label: "Living Room",
        roomNumber: "LR",
      },
    },
    {
      id: "sensor-room2",
      type: "motionRoom",
      position: { x: 450, y: 300 },
      data: {
        label: "Bedroom",
        roomNumber: "BR",
      },
    },
    {
      id: "sensor-room3",
      type: "motionRoom",
      position: { x: 800, y: 300 },
      data: {
        label: "Kitchen",
        roomNumber: "KT",
      },
    },
    {
      id: "person",
      type: "person",
      position: { x: 450, y: 100 },
      data: { label: "Person" },
      draggable: true,
    },
  ];

  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, , onEdgesChange] = useEdgesState([]);

  useEffect(() => {
    const personNode = nodes.find((n) => n.id === "person");
    if (!personNode) return;

    const roomNodes = nodes.filter((n) => n.type === "motionRoom");

    roomNodes.forEach((room) => {
      const distance = Math.sqrt(
        Math.pow(personNode.position.x - room.position.x, 2) +
          Math.pow(personNode.position.y - room.position.y, 2),
      );

      const isNear = distance < DETECTION_RADIUS;
      const roomState = roomMotionStates.current[room.id];

      if (roomState && isNear) {
        roomState.setMotionDetected(true);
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
        className="bg-gray-50"
        defaultViewport={{ x: 0, y: 0, zoom: 0.8 }}
      >
        <Background color="#e5e7eb" gap={16} />
        <Controls className="bg-white border shadow-md" />
        <MiniMap
          className="bg-white border shadow-md"
          nodeColor={(node) => (node.id === "person" ? "#3b82f6" : "#a78bfa")}
        />
      </ReactFlow>
    </div>
  );
}
