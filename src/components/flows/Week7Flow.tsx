import {
  Background,
  Controls,
  MiniMap,
  type NodeTypes,
  ReactFlow,
  useEdgesState,
  useNodesState,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { createContext, useState } from "react";
import { BuildingNode } from "../nodes/BuildingNode";
import { HallNode } from "../nodes/HallNode";
import { ReactStateNode } from "../nodes/ReactStateNode";
import { DOMUpdateOverlay } from "../shared/DOMUpdateOverlay";

export const ReactUpdateContext = createContext<{
  triggerUpdate: () => void;
}>({ triggerUpdate: () => {} });

const nodeTypes: NodeTypes = {
  reactState: ReactStateNode,
  building: BuildingNode,
  hall: HallNode,
};

const initialNodes = [
  {
    id: "setState",
    type: "input",
    position: { x: 50, y: 50 },
    data: { label: "⚛️ setState()" },
    style: {
      background: "#bfdbfe",
      border: "2px solid #3b82f6",
      fontWeight: "bold",
    },
  },
  {
    id: "virtualDOM",
    position: { x: 50, y: 150 },
    data: { label: "Virtual DOM Diff" },
    style: {
      background: "#dbeafe",
      border: "1px solid #3b82f6",
      fontSize: "12px",
    },
  },
  {
    id: "reconciliation",
    position: { x: 50, y: 250 },
    data: { label: "Reconciliation" },
    style: {
      background: "#dbeafe",
      border: "1px solid #3b82f6",
      fontSize: "12px",
    },
  },
  {
    id: "patch",
    position: { x: 50, y: 350 },
    data: { label: "Patch Real DOM" },
    style: {
      background: "#dbeafe",
      border: "1px solid #3b82f6",
      fontSize: "12px",
    },
  },
  {
    id: "render",
    type: "output",
    position: { x: 50, y: 450 },
    data: { label: "✨ UI Auto-Updated" },
    style: {
      background: "#bfdbfe",
      border: "2px solid #3b82f6",
      fontWeight: "bold",
    },
  },
  {
    id: "building",
    type: "building",
    position: { x: 450, y: 100 },
    data: {
      label: "Building",
    },
  },
  {
    id: "hall",
    type: "hall",
    position: { x: 450, y: 250 },
    data: {
      label: "Main Hall",
    },
  },
  {
    id: "react1",
    type: "reactState",
    position: { x: 450, y: 400 },
    data: {
      label: "React Room",
      roomNumber: "1A",
    },
  },
];

const initialEdges = [
  {
    id: "e1",
    source: "setState",
    target: "virtualDOM",
    animated: true,
    style: { stroke: "#3b82f6" },
  },
  {
    id: "e2",
    source: "virtualDOM",
    target: "reconciliation",
    animated: true,
    style: { stroke: "#3b82f6" },
  },
  {
    id: "e3",
    source: "reconciliation",
    target: "patch",
    animated: true,
    style: { stroke: "#3b82f6" },
  },
  {
    id: "e4",
    source: "patch",
    target: "render",
    animated: true,
    style: { stroke: "#3b82f6" },
  },
  {
    id: "e5",
    source: "render",
    target: "building",
    animated: true,
    style: { stroke: "#3b82f6", strokeDasharray: "5,5" },
  },
  {
    id: "e6",
    source: "building",
    target: "hall",
    animated: true,
    style: { stroke: "#3b82f6" },
  },
  {
    id: "e7",
    source: "hall",
    target: "react1",
    animated: true,
    style: { stroke: "#3b82f6" },
  },
];

export function Week7Flow() {
  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, , onEdgesChange] = useEdgesState(initialEdges);
  const [showOverlay, setShowOverlay] = useState(false);

  const triggerUpdate = () => {
    setShowOverlay(true);
    setTimeout(() => setShowOverlay(false), 1500);
  };

  return (
    <ReactUpdateContext.Provider value={{ triggerUpdate }}>
      <div className="w-full h-full">
        <DOMUpdateOverlay show={showOverlay} type="react" />
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          fitView
          className="bg-blue-50"
        >
          <Background color="#bfdbfe" gap={16} />
          <Controls className="bg-white border shadow-md" />
          <MiniMap className="bg-white border shadow-md" nodeColor="#3b82f6" />
        </ReactFlow>
      </div>
    </ReactUpdateContext.Provider>
  );
}
