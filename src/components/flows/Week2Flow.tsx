import { useEffect, useMemo } from 'react';
import { ReactFlow, Background, Controls, useNodesState, type NodeTypes, type Node, type Edge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { usePowerState, type Power } from '@/context/PowerContext';
import { CircuitBreakerNode } from '../nodes/CircuitBreakerNode';
import { LevelNode } from '../nodes/LevelNode';
import { RoomNode } from '../nodes/RoomNode';
import { buildingCards, CARD_WIDTH, MAIN_WIDTH, mainPosition } from '../shared/building';

const nodeTypes: NodeTypes = {
  circuitBreaker: CircuitBreakerNode,
  level: LevelNode,
  room: RoomNode,
};

// Prop drilling: every level receives one prop and passes down another.
const propNames = {
  floor: { receives: 'mainPowerOn', passes: 'floorPower' },
  hallway: { receives: 'floorPower', passes: 'hallwayPower' },
  apartment: { receives: 'hallwayPower', passes: 'canOperate' },
  room: { receives: 'canOperate', passes: '' },
};

function buildFlow({ mainPowerOn, off, toggleMain, toggleBreaker }: Power) {
  const nodes: Node[] = [
    {
      id: 'main',
      type: 'circuitBreaker',
      position: mainPosition,
      style: { width: MAIN_WIDTH },
      data: { label: 'Main Circuit Breaker', powerOn: mainPowerOn, onToggle: toggleMain, week: 2 },
    },
  ];
  const edges: Edge[] = [];

  // What each card passes down, by id. The whole lesson is the line below:
  // each level passes down "what I received && my breaker".
  const passedDown: Record<string, boolean> = { main: mainPowerOn };

  for (const { id, level, label, number, parent, position } of buildingCards) {
    const { receives, passes } = propNames[level];
    const powerIn = passedDown[parent];
    passedDown[id] = powerIn && !off[id];

    nodes.push({
      id,
      type: level === 'room' ? 'room' : 'level',
      position,
      style: { width: CARD_WIDTH },
      data:
        level === 'room'
          ? { label, roomNumber: number, canOperate: powerIn }
          : {
              label,
              level,
              breaker: {
                inProp: receives,
                powerIn,
                outProp: passes,
                breakerOn: !off[id],
                onToggle: () => toggleBreaker(id),
              },
            },
    });

    edges.push({
      id: `e-${parent}-${id}`,
      source: parent,
      target: id,
      animated: powerIn,
      style: { stroke: powerIn ? '#7F56D9' : '#98A2B3', strokeWidth: 2.5 },
      label: receives,
      labelStyle: { fill: powerIn ? '#7F56D9' : '#667085', fontWeight: 600, fontSize: 12 },
      labelBgStyle: { fill: '#FFFFFF', fillOpacity: 0.9 },
    });
  }

  return { nodes, edges };
}

export function Week2Flow() {
  // Lifted state: the cards, the wires and the rooms below all need it.
  const power = usePowerState();
  const flow = useMemo(() => buildFlow(power), [power]);
  const [nodes, setNodes, onNodesChange] = useNodesState(flow.nodes);

  // New power values go into the cards; positions stay where they were dragged.
  useEffect(() => {
    setNodes((current) => current.map((node, i) => ({ ...node, data: flow.nodes[i].data })));
  }, [flow, setNodes]);

  return (
    <div className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={flow.edges}
        onNodesChange={onNodesChange}
        nodeTypes={nodeTypes}
        minZoom={0.3}
        fitView
      >
        <Background color="#D0D5DD" gap={20} />
        <Controls showInteractive={false} />
      </ReactFlow>
    </div>
  );
}
