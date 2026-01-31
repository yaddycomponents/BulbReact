import { useState, useEffect } from 'react';
import { ReactFlow, Background, Controls, MiniMap, useNodesState, useEdgesState, type NodeTypes, type Node, type Edge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { CircuitBreakerNode } from '../nodes/CircuitBreakerNode';
import { FloorNode } from '../nodes/FloorNode';
import { RoomNode } from '../nodes/RoomNode';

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
      data: { label: 'Floor 1', floorNumber: 1, hasPower: mainPowerOn },
    },
    {
      id: 'ctx-floor2',
      type: 'floor',
      position: { x: 450, y: 280 },
      data: { label: 'Floor 2', floorNumber: 2, hasPower: mainPowerOn },
    },
    {
      id: 'ctx-floor3',
      type: 'floor',
      position: { x: 800, y: 280 },
      data: { label: 'Floor 3', floorNumber: 3, hasPower: mainPowerOn },
    },
    {
      id: 'ctx-room1',
      type: 'room',
      position: { x: 50, y: 550 },
      data: {
        label: 'Room 1A',
        roomNumber: '1A',
        canOperate: mainPowerOn,
      },
    },
    {
      id: 'ctx-room2',
      type: 'room',
      position: { x: 200, y: 550 },
      data: {
        label: 'Room 1B',
        roomNumber: '1B',
        canOperate: mainPowerOn,
      },
    },
    {
      id: 'ctx-room3',
      type: 'room',
      position: { x: 400, y: 550 },
      data: {
        label: 'Room 2A',
        roomNumber: '2A',
        canOperate: mainPowerOn,
      },
    },
    {
      id: 'ctx-room4',
      type: 'room',
      position: { x: 550, y: 550 },
      data: {
        label: 'Room 2B',
        roomNumber: '2B',
        canOperate: mainPowerOn,
      },
    },
    {
      id: 'ctx-room5',
      type: 'room',
      position: { x: 750, y: 550 },
      data: {
        label: 'Room 3A',
        roomNumber: '3A',
        canOperate: mainPowerOn,
      },
    },
    {
      id: 'ctx-room6',
      type: 'room',
      position: { x: 900, y: 550 },
      data: {
        label: 'Room 3B',
        roomNumber: '3B',
        canOperate: mainPowerOn,
      },
    },
  ];

  const getEdges = (): Edge[] => [
    // Structural connections (greyed out - not used for data flow)
    {
      id: 'e-breaker-floor1',
      source: 'breaker',
      target: 'ctx-floor1',
      style: { stroke: '#d1d5db', strokeWidth: 2, strokeDasharray: '2,2' },
      label: 'Structure',
      labelStyle: { fill: '#9ca3af', fontSize: 9 },
      labelBgStyle: { fill: '#f3f4f6', fillOpacity: 0.9 },
    },
    {
      id: 'e-breaker-floor2',
      source: 'breaker',
      target: 'ctx-floor2',
      style: { stroke: '#d1d5db', strokeWidth: 2, strokeDasharray: '2,2' },
      label: 'Structure',
      labelStyle: { fill: '#9ca3af', fontSize: 9 },
      labelBgStyle: { fill: '#f3f4f6', fillOpacity: 0.9 },
    },
    {
      id: 'e-breaker-floor3',
      source: 'breaker',
      target: 'ctx-floor3',
      style: { stroke: '#d1d5db', strokeWidth: 2, strokeDasharray: '2,2' },
      label: 'Structure',
      labelStyle: { fill: '#9ca3af', fontSize: 9 },
      labelBgStyle: { fill: '#f3f4f6', fillOpacity: 0.9 },
    },
    {
      id: 'e-floor1-room1',
      source: 'ctx-floor1',
      target: 'ctx-room1',
      style: { stroke: '#e5e7eb', strokeWidth: 1.5, strokeDasharray: '2,2' },
    },
    {
      id: 'e-floor1-room2',
      source: 'ctx-floor1',
      target: 'ctx-room2',
      style: { stroke: '#e5e7eb', strokeWidth: 1.5, strokeDasharray: '2,2' },
    },
    {
      id: 'e-floor2-room3',
      source: 'ctx-floor2',
      target: 'ctx-room3',
      style: { stroke: '#e5e7eb', strokeWidth: 1.5, strokeDasharray: '2,2' },
    },
    {
      id: 'e-floor2-room4',
      source: 'ctx-floor2',
      target: 'ctx-room4',
      style: { stroke: '#e5e7eb', strokeWidth: 1.5, strokeDasharray: '2,2' },
    },
    {
      id: 'e-floor3-room5',
      source: 'ctx-floor3',
      target: 'ctx-room5',
      style: { stroke: '#e5e7eb', strokeWidth: 1.5, strokeDasharray: '2,2' },
    },
    {
      id: 'e-floor3-room6',
      source: 'ctx-floor3',
      target: 'ctx-room6',
      style: { stroke: '#e5e7eb', strokeWidth: 1.5, strokeDasharray: '2,2' },
    },

    // Context API connections (green - actual data flow)
    {
      id: 'e-breaker-ctx-room1',
      source: 'breaker',
      target: 'ctx-room1',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#22c55e' : '#9ca3af', strokeWidth: 2.5, strokeDasharray: '8,4' },
      label: '🌐 Context',
      labelStyle: { fill: '#22c55e', fontWeight: 600, fontSize: 11 },
      labelBgStyle: { fill: '#1f2937', fillOpacity: 0.8 },
    },
    {
      id: 'e-breaker-ctx-room2',
      source: 'breaker',
      target: 'ctx-room2',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#22c55e' : '#9ca3af', strokeWidth: 2.5, strokeDasharray: '8,4' },
      label: '🌐 Context',
      labelStyle: { fill: '#22c55e', fontWeight: 600, fontSize: 11 },
      labelBgStyle: { fill: '#1f2937', fillOpacity: 0.8 },
    },
    {
      id: 'e-breaker-ctx-room3',
      source: 'breaker',
      target: 'ctx-room3',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#22c55e' : '#9ca3af', strokeWidth: 2.5, strokeDasharray: '8,4' },
      label: '🌐 Context',
      labelStyle: { fill: '#22c55e', fontWeight: 600, fontSize: 11 },
      labelBgStyle: { fill: '#1f2937', fillOpacity: 0.8 },
    },
    {
      id: 'e-breaker-ctx-room4',
      source: 'breaker',
      target: 'ctx-room4',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#22c55e' : '#9ca3af', strokeWidth: 2.5, strokeDasharray: '8,4' },
      label: '🌐 Context',
      labelStyle: { fill: '#22c55e', fontWeight: 600, fontSize: 11 },
      labelBgStyle: { fill: '#1f2937', fillOpacity: 0.8 },
    },
    {
      id: 'e-breaker-ctx-room5',
      source: 'breaker',
      target: 'ctx-room5',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#22c55e' : '#9ca3af', strokeWidth: 2.5, strokeDasharray: '8,4' },
      label: '🌐 Context',
      labelStyle: { fill: '#22c55e', fontWeight: 600, fontSize: 11 },
      labelBgStyle: { fill: '#1f2937', fillOpacity: 0.8 },
    },
    {
      id: 'e-breaker-ctx-room6',
      source: 'breaker',
      target: 'ctx-room6',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#22c55e' : '#9ca3af', strokeWidth: 2.5, strokeDasharray: '8,4' },
      label: '🌐 Context',
      labelStyle: { fill: '#22c55e', fontWeight: 600, fontSize: 11 },
      labelBgStyle: { fill: '#1f2937', fillOpacity: 0.8 },
    },
  ];

  const [nodes, setNodes, onNodesChange] = useNodesState(getNodes());
  const [edges, setEdges, onEdgesChange] = useEdgesState(getEdges());

  useEffect(() => {
    setNodes(getNodes());
    setEdges(getEdges());
  }, [mainPowerOn, setNodes, setEdges]);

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
      >
        <Background color="#e5e7eb" gap={16} />
        <Controls className="bg-white border shadow-md" />
        <MiniMap className="bg-white border shadow-md" nodeColor="#3b82f6" />
      </ReactFlow>
    </div>
  );
}
