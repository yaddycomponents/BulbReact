import { useState, useEffect } from 'react';
import { ReactFlow, Background, Controls, useNodesState, useEdgesState, type NodeTypes, type Node, type Edge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { CircuitBreakerNode } from '../nodes/CircuitBreakerNode';
import { FloorNode } from '../nodes/FloorNode';
import { RoomNode } from '../nodes/RoomNode';
import { PowerContext } from '@/context/PowerContext';
import { FlowShell } from '../shared/FlowShell';

const nodeTypes: NodeTypes = {
  circuitBreaker: CircuitBreakerNode,
  floor: FloorNode,
  room: RoomNode,
};

export function Week5Flow() {
  const [mainPowerOn, setMainPowerOn] = useState(true);

  const getNodes = (): Node[] => [
    {
      id: 'breaker',
      type: 'circuitBreaker',
      position: { x: 500, y: 50 },
      data: {
        label: 'Main Circuit Breaker',
        powerOn: mainPowerOn,
        onToggle: () => setMainPowerOn(!mainPowerOn),
        week: 5,
      },
    },
    {
      id: 'ctx-floor1',
      type: 'floor',
      position: { x: 100, y: 280 },
      data: { label: 'Floor 1', floorNumber: 1, hasPower: mainPowerOn, mode: 'context' },
    },
    {
      id: 'ctx-floor2',
      type: 'floor',
      position: { x: 450, y: 280 },
      data: { label: 'Floor 2', floorNumber: 2, hasPower: mainPowerOn, mode: 'context' },
    },
    {
      id: 'ctx-floor3',
      type: 'floor',
      position: { x: 800, y: 280 },
      data: { label: 'Floor 3', floorNumber: 3, hasPower: mainPowerOn, mode: 'context' },
    },
    {
      id: 'ctx-room1',
      type: 'room',
      position: { x: 50, y: 550 },
      data: {
        label: 'Room 1A',
        roomNumber: '1A',
        readsContext: true,
      },
    },
    {
      id: 'ctx-room2',
      type: 'room',
      position: { x: 200, y: 550 },
      data: {
        label: 'Room 1B',
        roomNumber: '1B',
        readsContext: true,
      },
    },
    {
      id: 'ctx-room3',
      type: 'room',
      position: { x: 400, y: 550 },
      data: {
        label: 'Room 2A',
        roomNumber: '2A',
        readsContext: true,
      },
    },
    {
      id: 'ctx-room4',
      type: 'room',
      position: { x: 550, y: 550 },
      data: {
        label: 'Room 2B',
        roomNumber: '2B',
        readsContext: true,
      },
    },
    {
      id: 'ctx-room5',
      type: 'room',
      position: { x: 750, y: 550 },
      data: {
        label: 'Room 3A',
        roomNumber: '3A',
        readsContext: true,
      },
    },
    {
      id: 'ctx-room6',
      type: 'room',
      position: { x: 900, y: 550 },
      data: {
        label: 'Room 3B',
        roomNumber: '3B',
        readsContext: true,
      },
    },
  ];

  const getEdges = (): Edge[] => [
    // Structural connections (greyed out - not used for data flow)
    {
      id: 'e-breaker-floor1',
      source: 'breaker',
      target: 'ctx-floor1',
      style: { stroke: '#D0D5DD', strokeWidth: 2, strokeDasharray: '2,2' },
      label: 'Structure',
      labelStyle: { fill: '#98A2B3', fontSize: 9 },
      labelBgStyle: { fill: '#FFFFFF', fillOpacity: 0.9 },
    },
    {
      id: 'e-breaker-floor2',
      source: 'breaker',
      target: 'ctx-floor2',
      style: { stroke: '#D0D5DD', strokeWidth: 2, strokeDasharray: '2,2' },
      label: 'Structure',
      labelStyle: { fill: '#98A2B3', fontSize: 9 },
      labelBgStyle: { fill: '#FFFFFF', fillOpacity: 0.9 },
    },
    {
      id: 'e-breaker-floor3',
      source: 'breaker',
      target: 'ctx-floor3',
      style: { stroke: '#D0D5DD', strokeWidth: 2, strokeDasharray: '2,2' },
      label: 'Structure',
      labelStyle: { fill: '#98A2B3', fontSize: 9 },
      labelBgStyle: { fill: '#FFFFFF', fillOpacity: 0.9 },
    },
    {
      id: 'e-floor1-room1',
      source: 'ctx-floor1',
      target: 'ctx-room1',
      style: { stroke: '#D0D5DD', strokeWidth: 1.5, strokeDasharray: '2,2' },
    },
    {
      id: 'e-floor1-room2',
      source: 'ctx-floor1',
      target: 'ctx-room2',
      style: { stroke: '#D0D5DD', strokeWidth: 1.5, strokeDasharray: '2,2' },
    },
    {
      id: 'e-floor2-room3',
      source: 'ctx-floor2',
      target: 'ctx-room3',
      style: { stroke: '#D0D5DD', strokeWidth: 1.5, strokeDasharray: '2,2' },
    },
    {
      id: 'e-floor2-room4',
      source: 'ctx-floor2',
      target: 'ctx-room4',
      style: { stroke: '#D0D5DD', strokeWidth: 1.5, strokeDasharray: '2,2' },
    },
    {
      id: 'e-floor3-room5',
      source: 'ctx-floor3',
      target: 'ctx-room5',
      style: { stroke: '#D0D5DD', strokeWidth: 1.5, strokeDasharray: '2,2' },
    },
    {
      id: 'e-floor3-room6',
      source: 'ctx-floor3',
      target: 'ctx-room6',
      style: { stroke: '#D0D5DD', strokeWidth: 1.5, strokeDasharray: '2,2' },
    },

    // Context API connections (green - actual data flow)
    {
      id: 'e-breaker-ctx-room1',
      source: 'breaker',
      target: 'ctx-room1',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#7F56D9' : '#98A2B3', strokeWidth: 2.5, strokeDasharray: '8,4' },
      label: 'Context',
      labelStyle: { fill: '#7F56D9', fontWeight: 600, fontSize: 11 },
      labelBgStyle: { fill: '#FFFFFF', fillOpacity: 0.8 },
    },
    {
      id: 'e-breaker-ctx-room2',
      source: 'breaker',
      target: 'ctx-room2',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#7F56D9' : '#98A2B3', strokeWidth: 2.5, strokeDasharray: '8,4' },
      label: 'Context',
      labelStyle: { fill: '#7F56D9', fontWeight: 600, fontSize: 11 },
      labelBgStyle: { fill: '#FFFFFF', fillOpacity: 0.8 },
    },
    {
      id: 'e-breaker-ctx-room3',
      source: 'breaker',
      target: 'ctx-room3',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#7F56D9' : '#98A2B3', strokeWidth: 2.5, strokeDasharray: '8,4' },
      label: 'Context',
      labelStyle: { fill: '#7F56D9', fontWeight: 600, fontSize: 11 },
      labelBgStyle: { fill: '#FFFFFF', fillOpacity: 0.8 },
    },
    {
      id: 'e-breaker-ctx-room4',
      source: 'breaker',
      target: 'ctx-room4',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#7F56D9' : '#98A2B3', strokeWidth: 2.5, strokeDasharray: '8,4' },
      label: 'Context',
      labelStyle: { fill: '#7F56D9', fontWeight: 600, fontSize: 11 },
      labelBgStyle: { fill: '#FFFFFF', fillOpacity: 0.8 },
    },
    {
      id: 'e-breaker-ctx-room5',
      source: 'breaker',
      target: 'ctx-room5',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#7F56D9' : '#98A2B3', strokeWidth: 2.5, strokeDasharray: '8,4' },
      label: 'Context',
      labelStyle: { fill: '#7F56D9', fontWeight: 600, fontSize: 11 },
      labelBgStyle: { fill: '#FFFFFF', fillOpacity: 0.8 },
    },
    {
      id: 'e-breaker-ctx-room6',
      source: 'breaker',
      target: 'ctx-room6',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#7F56D9' : '#98A2B3', strokeWidth: 2.5, strokeDasharray: '8,4' },
      label: 'Context',
      labelStyle: { fill: '#7F56D9', fontWeight: 600, fontSize: 11 },
      labelBgStyle: { fill: '#FFFFFF', fillOpacity: 0.8 },
    },
  ];

  const [nodes, setNodes, onNodesChange] = useNodesState(getNodes());
  const [edges, setEdges, onEdgesChange] = useEdgesState(getEdges());

  useEffect(() => {
    setNodes(getNodes());
    setEdges(getEdges());
  }, [mainPowerOn, setNodes, setEdges]);

  return (
    <FlowShell
      panel={
        <>
          <h3 className="flex items-center gap-2 text-lg font-semibold">
            <span></span>
            Context: power without the wiring
          </h3>

          <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs text-gray-900">
            <div className="mb-1 font-semibold">The problem (Power Flow page)</div>
            Every floor had to receive <code>mainPowerOn</code> and pass it down as a prop,
            even though floors never use it. That's prop drilling.
          </div>

          <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-xs text-green-700">
            <div className="mb-2 font-semibold">The fix: three steps</div>
            <pre className="whitespace-pre-wrap rounded bg-gray-900 p-2 text-[11px] leading-relaxed text-gray-100">{`// 1. Create it once
const PowerContext = createContext(true);

// 2. Provide it near the top (React 19)
<PowerContext value={mainPowerOn}>
  <Building />
</PowerContext>

// 3. Read it in any room, however deep
const power = use(PowerContext);`}</pre>
          </div>

          <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs text-gray-700 space-y-1">
            <div className="font-semibold text-gray-900">Try it</div>
            <div>• Flip the main breaker: every room updates, and no floor passed anything.</div>
            <div>• Older code writes <code>&lt;PowerContext.Provider&gt;</code> and <code>useContext()</code>. Both still work.</div>
            <div>• Context re-renders every reader when the value changes, so keep it for data many components need.</div>
          </div>
        </>
      }
    >
      {/* Real Context: the rooms inside read this value with use(PowerContext). */}
      <PowerContext value={mainPowerOn}>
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
      </PowerContext>
    </FlowShell>
  );
}
