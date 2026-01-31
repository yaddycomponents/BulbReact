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
import { VanillaJSNode } from "../nodes/VanillaJSNode";
import { DOMUpdateOverlay } from "../shared/DOMUpdateOverlay";

export const VanillaUpdateContext = createContext<{
  triggerUpdate: () => void;
}>({ triggerUpdate: () => {} });

const nodeTypes: NodeTypes = {
  vanilla: VanillaJSNode,
  building: BuildingNode,
  hall: HallNode,
};

const initialNodes = [
  {
    id: "click",
    type: "input",
    position: { x: 50, y: 50 },
    data: { label: "👆 Click Event" },
    style: {
      background: "#fed7aa",
      border: "2px solid #f97316",
      fontWeight: "bold",
    },
  },
  {
    id: "querySelector",
    position: { x: 50, y: 150 },
    data: { label: "document.querySelector()" },
    style: {
      background: "#ffedd5",
      border: "1px solid #f97316",
      fontSize: "12px",
    },
  },
  {
    id: "updateClass",
    position: { x: 50, y: 250 },
    data: { label: "element.classList.add/remove" },
    style: {
      background: "#ffedd5",
      border: "1px solid #f97316",
      fontSize: "12px",
    },
  },
  {
    id: "updateText",
    position: { x: 50, y: 350 },
    data: { label: "element.textContent = ..." },
    style: {
      background: "#ffedd5",
      border: "1px solid #f97316",
      fontSize: "12px",
    },
  },
  {
    id: "dom",
    type: "output",
    position: { x: 50, y: 450 },
    data: { label: "🌐 Browser DOM Updated" },
    style: {
      background: "#fed7aa",
      border: "2px solid #f97316",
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
    id: "vanilla1",
    type: "vanilla",
    position: { x: 450, y: 400 },
    data: {
      label: "Vanilla JS Room",
      roomNumber: "1A",
    },
  },
];

const initialEdges = [
  {
    id: "e1",
    source: "click",
    target: "querySelector",
    animated: true,
    style: { stroke: "#f97316" },
  },
  {
    id: "e2",
    source: "querySelector",
    target: "updateClass",
    animated: true,
    style: { stroke: "#f97316" },
  },
  {
    id: "e3",
    source: "updateClass",
    target: "updateText",
    animated: true,
    style: { stroke: "#f97316" },
  },
  {
    id: "e4",
    source: "updateText",
    target: "dom",
    animated: true,
    style: { stroke: "#f97316" },
  },
  {
    id: "e5",
    source: "dom",
    target: "building",
    animated: true,
    style: { stroke: "#f97316", strokeDasharray: "5,5" },
  },
  {
    id: "e6",
    source: "building",
    target: "hall",
    animated: true,
    style: { stroke: "#f97316" },
  },
  {
    id: "e7",
    source: "hall",
    target: "vanilla1",
    animated: true,
    style: { stroke: "#f97316" },
  },
];

export function Week6Flow() {
  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, , onEdgesChange] = useEdgesState(initialEdges);
  const [showOverlay, setShowOverlay] = useState(false);

  const triggerUpdate = () => {
    setShowOverlay(true);
    setTimeout(() => setShowOverlay(false), 1500);
  };

  return (
    <VanillaUpdateContext.Provider value={{ triggerUpdate }}>
      <div className="w-full h-full">
        <DOMUpdateOverlay show={showOverlay} type="vanilla" />
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          fitView
          className="bg-orange-50"
        >
          <Background color="#fed7aa" gap={16} />
          <Controls className="bg-white border shadow-md" />
          <MiniMap className="bg-white border shadow-md" nodeColor="#f97316" />
        </ReactFlow>
      </div>
    </VanillaUpdateContext.Provider>
  );
}
