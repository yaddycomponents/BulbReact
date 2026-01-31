import {
  addEdge,
  Background,
  type Connection,
  Controls,
  type Edge,
  MiniMap,
  type Node,
  type NodeTypes,
  ReactFlow,
  useEdgesState,
  useNodesState,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useCallback, useEffect, useState } from "react";
import { ApartmentNode } from "../nodes/ApartmentNode";
import { CircuitBreakerNode } from "../nodes/CircuitBreakerNode";
import { FloorNode } from "../nodes/FloorNode";
import { HallwayNode } from "../nodes/HallwayNode";
import { RoomNode } from "../nodes/RoomNode";
import { CodeDialog } from "./CodeDialog";

const nodeTypes: NodeTypes = {
  circuitBreaker: CircuitBreakerNode,
  floor: FloorNode,
  hallway: HallwayNode,
  apartment: ApartmentNode,
  room: RoomNode,
};

interface BuildingFlowProps {
  week: number;
  onShowCode?: (code: {
    title: string;
    description: string;
    code: string;
  }) => void;
}

export function BuildingFlow({ week, onShowCode }: BuildingFlowProps) {
  const [mainPowerOn, setMainPowerOn] = useState(true);
  const [selectedCode, setSelectedCode] = useState<{
    title: string;
    description: string;
    code: string;
  } | null>(null);

  const getInitialNodes = (): Node[] => {
    const baseNodes: Node[] = [
      {
        id: "breaker",
        type: "circuitBreaker",
        position: { x: 400, y: 50 },
        data: {
          label: "Main Circuit Breaker",
          powerOn: mainPowerOn,
          onToggle: () => setMainPowerOn(!mainPowerOn),
          week,
        },
      },
    ];

    if (week === 2) {
      baseNodes.push(
        {
          id: "floor1",
          type: "floor",
          position: { x: 100, y: 200 },
          data: { label: "Floor 1", floorNumber: 1, hasPower: mainPowerOn },
        },
        {
          id: "floor2",
          type: "floor",
          position: { x: 400, y: 200 },
          data: { label: "Floor 2", floorNumber: 2, hasPower: mainPowerOn },
        },
        {
          id: "floor3",
          type: "floor",
          position: { x: 700, y: 200 },
          data: { label: "Floor 3", floorNumber: 3, hasPower: mainPowerOn },
        },
        {
          id: "hallway1",
          type: "hallway",
          position: { x: 100, y: 350 },
          data: {
            label: "Hallway 1",
            hallwayId: "Hall-1",
            hasPower: mainPowerOn,
          },
        },
        {
          id: "hallway2",
          type: "hallway",
          position: { x: 400, y: 350 },
          data: {
            label: "Hallway 2",
            hallwayId: "Hall-2",
            hasPower: mainPowerOn,
          },
        },
        {
          id: "hallway3",
          type: "hallway",
          position: { x: 700, y: 350 },
          data: {
            label: "Hallway 3",
            hallwayId: "Hall-3",
            hasPower: mainPowerOn,
          },
        },
        {
          id: "apt101",
          type: "apartment",
          position: { x: 50, y: 500 },
          data: { label: "Apt 101", apartmentId: "101", hasPower: mainPowerOn },
        },
        {
          id: "apt102",
          type: "apartment",
          position: { x: 200, y: 500 },
          data: { label: "Apt 102", apartmentId: "102", hasPower: mainPowerOn },
        },
        {
          id: "apt201",
          type: "apartment",
          position: { x: 350, y: 500 },
          data: { label: "Apt 201", apartmentId: "201", hasPower: mainPowerOn },
        },
        {
          id: "apt202",
          type: "apartment",
          position: { x: 500, y: 500 },
          data: { label: "Apt 202", apartmentId: "202", hasPower: mainPowerOn },
        },
        {
          id: "apt301",
          type: "apartment",
          position: { x: 650, y: 500 },
          data: { label: "Apt 301", apartmentId: "301", hasPower: mainPowerOn },
        },
        {
          id: "apt302",
          type: "apartment",
          position: { x: 800, y: 500 },
          data: { label: "Apt 302", apartmentId: "302", hasPower: mainPowerOn },
        },
      );
    }

    const roomNodes: Node[] = [];
    if (week >= 1) {
      if (week === 1) {
        roomNodes.push({
          id: "room1",
          type: "room",
          position: { x: 350, y: 250 },
          data: {
            label: "Room 1A",
            roomNumber: "1A",
            onClick: () => showWeek1Code(),
          },
        });
      } else if (week === 2) {
        roomNodes.push(
          {
            id: "room101a",
            type: "room",
            position: { x: 50, y: 650 },
            data: {
              label: "Living Room",
              roomNumber: "101A",
              canOperate: mainPowerOn,
              onClick: () => showWeek2Code(),
            },
          },
          {
            id: "room102a",
            type: "room",
            position: { x: 200, y: 650 },
            data: {
              label: "Bedroom",
              roomNumber: "102A",
              canOperate: mainPowerOn,
              onClick: () => showWeek2Code(),
            },
          },
          {
            id: "room201a",
            type: "room",
            position: { x: 350, y: 650 },
            data: {
              label: "Kitchen",
              roomNumber: "201A",
              canOperate: mainPowerOn,
            },
          },
          {
            id: "room202a",
            type: "room",
            position: { x: 500, y: 650 },
            data: {
              label: "Bathroom",
              roomNumber: "202A",
              canOperate: mainPowerOn,
            },
          },
          {
            id: "room301a",
            type: "room",
            position: { x: 650, y: 650 },
            data: {
              label: "Office",
              roomNumber: "301A",
              canOperate: mainPowerOn,
            },
          },
          {
            id: "room302a",
            type: "room",
            position: { x: 800, y: 650 },
            data: {
              label: "Dining",
              roomNumber: "302A",
              canOperate: mainPowerOn,
            },
          },
        );
      }
    }

    return [...baseNodes, ...roomNodes];
  };

  const getInitialEdges = (): Edge[] => {
    const edges: Edge[] = [];

    if (week === 2) {
      edges.push(
        {
          id: "e-breaker-floor1",
          source: "breaker",
          target: "floor1",
          animated: mainPowerOn,
          style: {
            stroke: mainPowerOn ? "#facc15" : "#9ca3af",
            strokeWidth: 3,
          },
          label: "mainPowerOn",
          labelStyle: { fill: "#facc15", fontWeight: 600, fontSize: 12 },
          labelBgStyle: { fill: "#1f2937", fillOpacity: 0.8 },
        },
        {
          id: "e-breaker-floor2",
          source: "breaker",
          target: "floor2",
          animated: mainPowerOn,
          style: {
            stroke: mainPowerOn ? "#facc15" : "#9ca3af",
            strokeWidth: 3,
          },
          label: "mainPowerOn",
          labelStyle: { fill: "#facc15", fontWeight: 600, fontSize: 12 },
          labelBgStyle: { fill: "#1f2937", fillOpacity: 0.8 },
        },
        {
          id: "e-breaker-floor3",
          source: "breaker",
          target: "floor3",
          animated: mainPowerOn,
          style: {
            stroke: mainPowerOn ? "#facc15" : "#9ca3af",
            strokeWidth: 3,
          },
          label: "mainPowerOn",
          labelStyle: { fill: "#facc15", fontWeight: 600, fontSize: 12 },
          labelBgStyle: { fill: "#1f2937", fillOpacity: 0.8 },
        },
        {
          id: "e-floor1-hallway1",
          source: "floor1",
          target: "hallway1",
          animated: mainPowerOn,
          style: {
            stroke: mainPowerOn ? "#60a5fa" : "#9ca3af",
            strokeWidth: 2.5,
          },
          label: "floorPower",
          labelStyle: { fill: "#60a5fa", fontWeight: 600, fontSize: 11 },
          labelBgStyle: { fill: "#1f2937", fillOpacity: 0.8 },
        },
        {
          id: "e-floor2-hallway2",
          source: "floor2",
          target: "hallway2",
          animated: mainPowerOn,
          style: {
            stroke: mainPowerOn ? "#60a5fa" : "#9ca3af",
            strokeWidth: 2.5,
          },
          label: "floorPower",
          labelStyle: { fill: "#60a5fa", fontWeight: 600, fontSize: 11 },
          labelBgStyle: { fill: "#1f2937", fillOpacity: 0.8 },
        },
        {
          id: "e-floor3-hallway3",
          source: "floor3",
          target: "hallway3",
          animated: mainPowerOn,
          style: {
            stroke: mainPowerOn ? "#60a5fa" : "#9ca3af",
            strokeWidth: 2.5,
          },
          label: "floorPower",
          labelStyle: { fill: "#60a5fa", fontWeight: 600, fontSize: 11 },
          labelBgStyle: { fill: "#1f2937", fillOpacity: 0.8 },
        },
        {
          id: "e-hallway1-apt101",
          source: "hallway1",
          target: "apt101",
          animated: mainPowerOn,
          style: {
            stroke: mainPowerOn ? "#a78bfa" : "#9ca3af",
            strokeWidth: 2,
          },
          label: "hallwayPower",
          labelStyle: { fill: "#a78bfa", fontWeight: 600, fontSize: 10 },
          labelBgStyle: { fill: "#1f2937", fillOpacity: 0.8 },
        },
        {
          id: "e-hallway1-apt102",
          source: "hallway1",
          target: "apt102",
          animated: mainPowerOn,
          style: {
            stroke: mainPowerOn ? "#a78bfa" : "#9ca3af",
            strokeWidth: 2,
          },
          label: "hallwayPower",
          labelStyle: { fill: "#a78bfa", fontWeight: 600, fontSize: 10 },
          labelBgStyle: { fill: "#1f2937", fillOpacity: 0.8 },
        },
        {
          id: "e-hallway2-apt201",
          source: "hallway2",
          target: "apt201",
          animated: mainPowerOn,
          style: {
            stroke: mainPowerOn ? "#a78bfa" : "#9ca3af",
            strokeWidth: 2,
          },
          label: "hallwayPower",
          labelStyle: { fill: "#a78bfa", fontWeight: 600, fontSize: 10 },
          labelBgStyle: { fill: "#1f2937", fillOpacity: 0.8 },
        },
        {
          id: "e-hallway2-apt202",
          source: "hallway2",
          target: "apt202",
          animated: mainPowerOn,
          style: {
            stroke: mainPowerOn ? "#a78bfa" : "#9ca3af",
            strokeWidth: 2,
          },
          label: "hallwayPower",
          labelStyle: { fill: "#a78bfa", fontWeight: 600, fontSize: 10 },
          labelBgStyle: { fill: "#1f2937", fillOpacity: 0.8 },
        },
        {
          id: "e-hallway3-apt301",
          source: "hallway3",
          target: "apt301",
          animated: mainPowerOn,
          style: {
            stroke: mainPowerOn ? "#a78bfa" : "#9ca3af",
            strokeWidth: 2,
          },
          label: "hallwayPower",
          labelStyle: { fill: "#a78bfa", fontWeight: 600, fontSize: 10 },
          labelBgStyle: { fill: "#1f2937", fillOpacity: 0.8 },
        },
        {
          id: "e-hallway3-apt302",
          source: "hallway3",
          target: "apt302",
          animated: mainPowerOn,
          style: {
            stroke: mainPowerOn ? "#a78bfa" : "#9ca3af",
            strokeWidth: 2,
          },
          label: "hallwayPower",
          labelStyle: { fill: "#a78bfa", fontWeight: 600, fontSize: 10 },
          labelBgStyle: { fill: "#1f2937", fillOpacity: 0.8 },
        },
        {
          id: "e-apt101-room101a",
          source: "apt101",
          target: "room101a",
          animated: mainPowerOn,
          style: {
            stroke: mainPowerOn ? "#4ade80" : "#9ca3af",
            strokeWidth: 2,
          },
          label: "canOperate",
          labelStyle: { fill: "#4ade80", fontSize: 10 },
          labelBgStyle: { fill: "#1f2937", fillOpacity: 0.8 },
        },
        {
          id: "e-apt102-room102a",
          source: "apt102",
          target: "room102a",
          animated: mainPowerOn,
          style: {
            stroke: mainPowerOn ? "#4ade80" : "#9ca3af",
            strokeWidth: 2,
          },
          label: "canOperate",
          labelStyle: { fill: "#4ade80", fontSize: 10 },
          labelBgStyle: { fill: "#1f2937", fillOpacity: 0.8 },
        },
        {
          id: "e-apt201-room201a",
          source: "apt201",
          target: "room201a",
          animated: mainPowerOn,
          style: {
            stroke: mainPowerOn ? "#4ade80" : "#9ca3af",
            strokeWidth: 2,
          },
          label: "canOperate",
          labelStyle: { fill: "#4ade80", fontSize: 10 },
          labelBgStyle: { fill: "#1f2937", fillOpacity: 0.8 },
        },
        {
          id: "e-apt202-room202a",
          source: "apt202",
          target: "room202a",
          animated: mainPowerOn,
          style: {
            stroke: mainPowerOn ? "#4ade80" : "#9ca3af",
            strokeWidth: 2,
          },
          label: "canOperate",
          labelStyle: { fill: "#4ade80", fontSize: 10 },
          labelBgStyle: { fill: "#1f2937", fillOpacity: 0.8 },
        },
        {
          id: "e-apt301-room301a",
          source: "apt301",
          target: "room301a",
          animated: mainPowerOn,
          style: {
            stroke: mainPowerOn ? "#4ade80" : "#9ca3af",
            strokeWidth: 2,
          },
          label: "canOperate",
          labelStyle: { fill: "#4ade80", fontSize: 10 },
          labelBgStyle: { fill: "#1f2937", fillOpacity: 0.8 },
        },
        {
          id: "e-apt302-room302a",
          source: "apt302",
          target: "room302a",
          animated: mainPowerOn,
          style: {
            stroke: mainPowerOn ? "#4ade80" : "#9ca3af",
            strokeWidth: 2,
          },
          label: "canOperate",
          labelStyle: { fill: "#4ade80", fontSize: 10 },
          labelBgStyle: { fill: "#1f2937", fillOpacity: 0.8 },
        },
      );
    }

    return edges;
  };

  const [nodes, setNodes, onNodesChange] = useNodesState(getInitialNodes());
  const [edges, setEdges, onEdgesChange] = useEdgesState(getInitialEdges());

  useEffect(() => {
    setNodes(getInitialNodes());
    setEdges(getInitialEdges());
  }, [week, mainPowerOn, setNodes, setEdges]);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges],
  );

  const showWeek1Code = () => {
    setSelectedCode({
      title: "Week 1: Local State (useState)",
      description: "Each room manages its own light state independently",
      code: `import { useState } from 'react';
import { FaLightbulb } from 'react-icons/fa';

function Room({ roomNumber }) {
  const [isLightOn, setIsLightOn] = useState(false);

  return (
    <div className="room">
      <h3>Room {roomNumber}</h3>
      <FaLightbulb
        className={isLightOn ? 'bulb-on' : 'bulb-off'}
        size={50}
      />
      <button onClick={() => setIsLightOn(!isLightOn)}>
        {isLightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
      <p>Light is: {isLightOn ? '💡 ON' : '⚫ OFF'}</p>
    </div>
  );
}`,
    });
  };

  const showWeek2Code = () => {
    setSelectedCode({
      title: "Week 2: Prop Drilling - The Problem",
      description:
        "Props must pass through EVERY layer, even if intermediate components don't use them",
      code: `// 🏢 Building Component (Top Level)
function Building() {
  const [mainPowerOn, setMainPowerOn] = useState(true);

  return (
    <div>
      <CircuitBreaker powerOn={mainPowerOn} onToggle={() => setMainPowerOn(!mainPowerOn)} />

      {/* ❌ Must pass mainPowerOn to EVERY floor */}
      <Floor floorNumber={1} hasPower={mainPowerOn} />
      <Floor floorNumber={2} hasPower={mainPowerOn} />
    </div>
  );
}

// 🏗️ Floor Component (Layer 1 - Just passes through)
function Floor({ floorNumber, hasPower }) {
  // ⚠️ Floor doesn't USE hasPower - just a middleman!

  return (
    <div>
      <h2>Floor {floorNumber}</h2>
      {/* ❌ Must pass to EVERY hallway */}
      <Hallway hallwayId={\`Hall-\${floorNumber}\`} floorPower={hasPower} />
    </div>
  );
}

// 🚪 Hallway Component (Layer 2 - Still just passing through)
function Hallway({ hallwayId, floorPower }) {
  // ⚠️ Hallway doesn't USE floorPower either!
  // Just another middleman in the chain

  return (
    <div>
      <h3>{hallwayId}</h3>
      {/* ❌ Must pass to EVERY apartment */}
      <Apartment aptId="101" hallwayPower={floorPower} />
      <Apartment aptId="102" hallwayPower={floorPower} />
    </div>
  );
}

// 🏠 Apartment Component (Layer 3 - STILL passing through)
function Apartment({ aptId, hallwayPower }) {
  // ⚠️ Apartment ALSO doesn't use it!
  // Yet another layer that's just passing props

  return (
    <div>
      <h4>Apt {aptId}</h4>
      {/* ❌ Finally pass to the actual room */}
      <Room roomNumber="A" canOperate={hallwayPower} />
    </div>
  );
}

// 💡 Room Component (Layer 4 - FINALLY uses it!)
function Room({ roomNumber, canOperate }) {
  const [isLightOn, setIsLightOn] = useState(false);

  return (
    <button
      onClick={() => setIsLightOn(!isLightOn)}
      disabled={!canOperate}  // ✅ FINALLY using it here!
    >
      {isLightOn && canOperate ? '💡 ON' : '⚫ OFF'}
    </button>
  );
}

/*
  ❌ PROP DRILLING NIGHTMARE:

  mainPowerOn → hasPower → floorPower → hallwayPower → canOperate

  To add "Color Alarm" feature:
  ✗ Update Building (add colorAlarm state)
  ✗ Update Floor (accept + pass colorAlarm prop)
  ✗ Update Hallway (accept + pass colorAlarm prop)
  ✗ Update Apartment (accept + pass colorAlarm prop)
  ✓ Update Room (finally use colorAlarm)

  = 5 components changed for 1 feature! 😱

  💡 SOLUTION: Week 5 - Context API!
     Pass data directly to any component without drilling!
*/`,
    });
  };

  return (
    <div className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
        className="bg-gray-50"
      >
        <Background color="#e5e7eb" gap={16} />
        <Controls className="bg-white border shadow-md" />
        <MiniMap className="bg-white border shadow-md" nodeColor="#3b82f6" />
      </ReactFlow>

      {!onShowCode && (
        <CodeDialog
          open={selectedCode !== null}
          onOpenChange={(open: boolean) => !open && setSelectedCode(null)}
          title={selectedCode?.title || ""}
          description={selectedCode?.description || ""}
          code={selectedCode?.code || ""}
        />
      )}
    </div>
  );
}
