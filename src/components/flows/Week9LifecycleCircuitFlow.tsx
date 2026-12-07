import { FlowShell } from '../shared/FlowShell';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Background,
  Controls,
  type Edge,
  type Node,
  type NodeTypes,
  ReactFlow,
  useEdgesState,
  useNodesState,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useCallback, useState } from "react";
import { FaLightbulb, FaRedo } from "react-icons/fa";
import { CircuitStageNode } from "../nodes/CircuitStageNode";

const nodeTypes: NodeTypes = {
  circuitStage: CircuitStageNode,
};

type StageId =
  | "click"
  | "handler"
  | "setState"
  | "render"
  | "virtualDOM"
  | "reconcile"
  | "commit"
  | "cleanup"
  | "effect"
  | "result";

const stageSequence: StageId[] = [
  "click",
  "handler",
  "setState",
  "render",
  "virtualDOM",
  "reconcile",
  "commit",
  "cleanup",
  "effect",
  "result",
];

const createInitialNodes = (): Node[] => [
  {
    id: "click",
    type: "circuitStage",
    position: { x: 100, y: 50 },
    data: {
      label: "1. User Click",
      stage: "click" as const,
      phase: "Trigger" as const,
      description: "User clicks the button in the browser",
      code: "<button onClick={handleClick}>Turn ON</button>",
      isActive: false,
      isCompleted: false,
    },
  },
  {
    id: "handler",
    type: "circuitStage",
    position: { x: 100, y: 260 },
    data: {
      label: "2. Event Handler",
      stage: "handler" as const,
      phase: "Trigger" as const,
      description: "React calls the onClick handler function",
      code: "const handleClick = () => { ... }",
      isActive: false,
      isCompleted: false,
    },
  },
  {
    id: "setState",
    type: "circuitStage",
    position: { x: 100, y: 470 },
    data: {
      label: "3. setState Called",
      stage: "setState" as const,
      phase: "Trigger" as const,
      description: "State update is scheduled (not immediate!)",
      code: "setIsOn(true); // Queued for next render",
      isActive: false,
      isCompleted: false,
    },
  },
  {
    id: "render",
    type: "circuitStage",
    position: { x: 100, y: 680 },
    data: {
      label: "4. Render Phase",
      stage: "render" as const,
      phase: "Render" as const,
      description: "Component function re-executes with new state",
      code: "function Bulb() {\n  // useState(false) ignores its argument now:\n  const [isOn] = useState(false); // → true\n  return <div className={isOn ? 'on' : 'off'} />\n}",
      isActive: false,
      isCompleted: false,
    },
  },
  {
    id: "virtualDOM",
    type: "circuitStage",
    position: { x: 100, y: 890 },
    data: {
      label: "5. New UI Tree",
      stage: "virtualDOM" as const,
      phase: "Render" as const,
      description: "Your JSX becomes a tree of objects in memory (the 'virtual DOM')",
      code: '{ type: "div", props: { className: "on" } }',
      isActive: false,
      isCompleted: false,
    },
  },
  {
    id: "reconcile",
    type: "circuitStage",
    position: { x: 550, y: 50 },
    data: {
      label: "6. Compare Trees",
      stage: "reconcile" as const,
      phase: "Render" as const,
      description: "React diffs the new tree against the previous one",
      code: 'Diff: className changed "off" → "on"',
      isActive: false,
      isCompleted: false,
    },
  },
  {
    id: "commit",
    type: "circuitStage",
    position: { x: 550, y: 260 },
    data: {
      label: "7. Update the DOM",
      stage: "commit" as const,
      phase: "Commit" as const,
      description: "React writes only the differences to the real DOM",
      code: 'element.className = "on";',
      isActive: false,
      isCompleted: false,
    },
  },
  {
    id: "cleanup",
    type: "circuitStage",
    position: { x: 550, y: 470 },
    data: {
      label: "8. Effect Cleanup",
      stage: "cleanup" as const,
      phase: "After commit" as const,
      description: "The previous effect's cleanup runs first, because isOn changed",
      code: "return () => { /* cleanup */ }",
      isActive: false,
      isCompleted: false,
    },
  },
  {
    id: "effect",
    type: "circuitStage",
    position: { x: 550, y: 680 },
    data: {
      label: "9. useEffect Runs",
      stage: "effect" as const,
      phase: "After commit" as const,
      description: "Effects run after the DOM is updated",
      code: 'useEffect(() => {\n  console.log("Bulb is on!");\n}, [isOn]);',
      isActive: false,
      isCompleted: false,
    },
  },
  {
    id: "result",
    type: "circuitStage",
    position: { x: 550, y: 890 },
    data: {
      label: "10. Browser Paints",
      stage: "result" as const,
      phase: "After commit" as const,
      description: "The browser draws the new frame and the user sees the bulb. For a click, React runs effects before this paint; otherwise usually after it",
      code: "💡 Visible on screen",
      isActive: false,
      isCompleted: false,
    },
  },
];

const createInitialEdges = (): Edge[] => [
  {
    id: "e1",
    source: "click",
    target: "handler",
    type: "default",
    animated: false,
    style: { stroke: "#3b82f6", strokeWidth: 4 },
    markerEnd: { type: "arrowclosed", color: "#3b82f6", width: 25, height: 25 },
  },
  {
    id: "e2",
    source: "handler",
    target: "setState",
    type: "default",
    animated: false,
    style: { stroke: "#8b5cf6", strokeWidth: 4 },
    markerEnd: { type: "arrowclosed", color: "#8b5cf6", width: 25, height: 25 },
  },
  {
    id: "e3",
    source: "setState",
    target: "render",
    type: "default",
    animated: false,
    style: { stroke: "#ec4899", strokeWidth: 4 },
    markerEnd: { type: "arrowclosed", color: "#ec4899", width: 25, height: 25 },
  },
  {
    id: "e4",
    source: "render",
    target: "virtualDOM",
    type: "default",
    animated: false,
    style: { stroke: "#6366f1", strokeWidth: 4 },
    markerEnd: { type: "arrowclosed", color: "#6366f1", width: 25, height: 25 },
  },
  {
    id: "e5",
    source: "virtualDOM",
    target: "reconcile",
    type: "smoothstep",
    animated: false,
    style: { stroke: "#06b6d4", strokeWidth: 4 },
    markerEnd: { type: "arrowclosed", color: "#06b6d4", width: 25, height: 25 },
  },
  {
    id: "e6",
    source: "reconcile",
    target: "commit",
    type: "default",
    animated: false,
    style: { stroke: "#14b8a6", strokeWidth: 4 },
    markerEnd: { type: "arrowclosed", color: "#14b8a6", width: 25, height: 25 },
  },
  {
    id: "e7",
    source: "commit",
    target: "cleanup",
    type: "default",
    animated: false,
    style: { stroke: "#10b981", strokeWidth: 4 },
    markerEnd: { type: "arrowclosed", color: "#10b981", width: 25, height: 25 },
  },
  {
    id: "e8",
    source: "cleanup",
    target: "effect",
    type: "default",
    animated: false,
    style: { stroke: "#f59e0b", strokeWidth: 4 },
    markerEnd: { type: "arrowclosed", color: "#f59e0b", width: 25, height: 25 },
  },
  {
    id: "e9",
    source: "effect",
    target: "result",
    type: "default",
    animated: false,
    style: { stroke: "#eab308", strokeWidth: 4 },
    markerEnd: { type: "arrowclosed", color: "#eab308", width: 25, height: 25 },
  },
];

export function Week9LifecycleCircuitFlow() {
  const [nodes, setNodes, onNodesChange] = useNodesState(createInitialNodes());
  const [edges, setEdges, onEdgesChange] = useEdgesState(createInitialEdges());
  const [currentStageIndex, setCurrentStageIndex] = useState(-1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [bulbOn, setBulbOn] = useState(false);

  const updateNodeState = useCallback(
    (stageId: StageId, isActive: boolean, isCompleted: boolean) => {
      setNodes((nds) =>
        nds.map((node) => {
          if (node.id === stageId) {
            return {
              ...node,
              data: {
                ...node.data,
                isActive,
                isCompleted,
              },
            };
          }
          return node;
        }),
      );
    },
    [setNodes],
  );

  const updateEdgeAnimation = useCallback(
    (edgeId: string, animated: boolean, color: string = "#10b981") => {
      setEdges((eds) =>
        eds.map((edge) => {
          if (edge.id === edgeId) {
            return {
              ...edge,
              animated,
              style: { stroke: color, strokeWidth: 6 },
              markerEnd: { type: "arrowclosed", color, width: 30, height: 30 },
            };
          }
          return edge;
        }),
      );
    },
    [setEdges],
  );

  const runLifecycleAnimation = useCallback(async () => {
    setIsAnimating(true);
    setBulbOn(false);
    setCurrentStageIndex(0);

    for (let i = 0; i < stageSequence.length; i++) {
      const currentStage = stageSequence[i];

      updateNodeState(currentStage, true, false);

      if (i > 0) {
        updateNodeState(stageSequence[i - 1], false, true);
        updateEdgeAnimation(`e${i}`, true, "#10b981");
      }

      if (currentStage === "result") {
        setBulbOn(true);
      }

      await new Promise((resolve) => setTimeout(resolve, 1500));
    }

    updateNodeState(stageSequence[stageSequence.length - 1], false, true);
    setIsAnimating(false);
    setCurrentStageIndex(-1);
  }, [updateNodeState, updateEdgeAnimation]);

  const resetAnimation = useCallback(() => {
    setNodes(createInitialNodes());
    setEdges(createInitialEdges());
    setBulbOn(false);
    setCurrentStageIndex(-1);
    setIsAnimating(false);
  }, [setNodes, setEdges]);

  return (
    <FlowShell
      panel={
        <>

      {/* Control Panel */}
      <Card className="p-4 shadow-none">
        <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
          ⚡ React Lifecycle Circuit
        </h3>
        <p className="mb-3 text-xs text-gray-600">
          Every update goes <strong>Trigger → Render → Commit</strong>. Effects and the paint come after.
          The pill on each step shows its phase.
        </p>

        <div className="mb-4 flex items-center justify-center gap-4 p-4 bg-gray-100 rounded-lg">
          <div className="text-center">
            <div className="text-xs text-gray-500 mb-1">Bulb Status</div>
            <FaLightbulb
              className={`text-6xl transition-all duration-500 ${
                bulbOn
                  ? "text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.8)]"
                  : "text-gray-300"
              }`}
            />
            <div className="text-xs font-semibold mt-1">
              {bulbOn ? "💡 ON" : "⚫ OFF"}
            </div>
          </div>
        </div>

        <Button
          onClick={runLifecycleAnimation}
          disabled={isAnimating}
          className="w-full mb-2"
          size="lg"
        >
          {isAnimating ? (
            <>
              <span className="animate-pulse">⚡ Running...</span>
            </>
          ) : (
            <>👆 Click to Turn ON Bulb</>
          )}
        </Button>

        <Button
          onClick={resetAnimation}
          variant="outline"
          className="w-full"
          size="sm"
        >
          <FaRedo className="mr-2" />
          Reset Animation
        </Button>

        {isAnimating && currentStageIndex >= 0 && (
          <div className="mt-3 p-2 bg-yellow-50 border border-yellow-300 rounded text-xs">
            <div className="font-semibold text-yellow-800">
              Step {currentStageIndex + 1} of {stageSequence.length}
            </div>
            <div className="text-yellow-700">
              {String(nodes.find((n) => n.id === stageSequence[currentStageIndex])?.data.label ?? '')}
            </div>
          </div>
        )}
      </Card>

      {/* Legend */}
      <Card className="p-3 shadow-none">
        <h4 className="font-semibold text-xs mb-2">Legend</h4>
        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-200 border-2 border-yellow-500 rounded"></div>
            <span>Current Stage</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-200 border border-green-400 rounded"></div>
            <span>Completed</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-100 border border-gray-300 rounded"></div>
            <span>Waiting</span>
          </div>
        </div>
      </Card>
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
