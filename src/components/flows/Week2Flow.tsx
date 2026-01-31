import { useState, useEffect } from 'react';
import { ReactFlow, Background, Controls, MiniMap, useNodesState, useEdgesState, type NodeTypes, type Node, type Edge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { CircuitBreakerNode } from '../nodes/CircuitBreakerNode';
import { FloorNode } from '../nodes/FloorNode';
import { HallwayNode } from '../nodes/HallwayNode';
import { ApartmentNode } from '../nodes/ApartmentNode';
import { RoomNode } from '../nodes/RoomNode';

const nodeTypes: NodeTypes = {
  circuitBreaker: CircuitBreakerNode,
  floor: FloorNode,
  hallway: HallwayNode,
  apartment: ApartmentNode,
  room: RoomNode,
};

export function Week2Flow() {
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
        week: 2,
      },
    },
    {
      id: 'floor1',
      type: 'floor',
      position: { x: 150, y: 250 },
      data: { label: 'Floor 1', floorNumber: 1, hasPower: mainPowerOn },
    },
    {
      id: 'floor2',
      type: 'floor',
      position: { x: 500, y: 250 },
      data: { label: 'Floor 2', floorNumber: 2, hasPower: mainPowerOn },
    },
    {
      id: 'floor3',
      type: 'floor',
      position: { x: 850, y: 250 },
      data: { label: 'Floor 3', floorNumber: 3, hasPower: mainPowerOn },
    },
    {
      id: 'hallway1',
      type: 'hallway',
      position: { x: 150, y: 480 },
      data: { label: 'Hallway 1', hallwayId: 'Hall-1', hasPower: mainPowerOn },
    },
    {
      id: 'hallway2',
      type: 'hallway',
      position: { x: 500, y: 480 },
      data: { label: 'Hallway 2', hallwayId: 'Hall-2', hasPower: mainPowerOn },
    },
    {
      id: 'hallway3',
      type: 'hallway',
      position: { x: 850, y: 480 },
      data: { label: 'Hallway 3', hallwayId: 'Hall-3', hasPower: mainPowerOn },
    },
    {
      id: 'apt101',
      type: 'apartment',
      position: { x: 80, y: 650 },
      data: { label: 'Apt 101', apartmentId: '101', hasPower: mainPowerOn },
    },
    {
      id: 'apt102',
      type: 'apartment',
      position: { x: 250, y: 650 },
      data: { label: 'Apt 102', apartmentId: '102', hasPower: mainPowerOn },
    },
    {
      id: 'apt201',
      type: 'apartment',
      position: { x: 430, y: 650 },
      data: { label: 'Apt 201', apartmentId: '201', hasPower: mainPowerOn },
    },
    {
      id: 'apt202',
      type: 'apartment',
      position: { x: 600, y: 650 },
      data: { label: 'Apt 202', apartmentId: '202', hasPower: mainPowerOn },
    },
    {
      id: 'apt301',
      type: 'apartment',
      position: { x: 780, y: 650 },
      data: { label: 'Apt 301', apartmentId: '301', hasPower: mainPowerOn },
    },
    {
      id: 'apt302',
      type: 'apartment',
      position: { x: 950, y: 650 },
      data: { label: 'Apt 302', apartmentId: '302', hasPower: mainPowerOn },
    },
    {
      id: 'room101',
      type: 'room',
      position: { x: 80, y: 800 },
      data: { label: 'Living Room', roomNumber: '101', canOperate: mainPowerOn },
    },
    {
      id: 'room102',
      type: 'room',
      position: { x: 250, y: 800 },
      data: { label: 'Bedroom', roomNumber: '102', canOperate: mainPowerOn },
    },
    {
      id: 'room201',
      type: 'room',
      position: { x: 430, y: 800 },
      data: { label: 'Kitchen', roomNumber: '201', canOperate: mainPowerOn },
    },
    {
      id: 'room202',
      type: 'room',
      position: { x: 600, y: 800 },
      data: { label: 'Bathroom', roomNumber: '202', canOperate: mainPowerOn },
    },
    {
      id: 'room301',
      type: 'room',
      position: { x: 780, y: 800 },
      data: { label: 'Office', roomNumber: '301', canOperate: mainPowerOn },
    },
    {
      id: 'room302',
      type: 'room',
      position: { x: 950, y: 800 },
      data: { label: 'Dining', roomNumber: '302', canOperate: mainPowerOn },
    },
  ];

  const getEdges = (): Edge[] => [
    {
      id: 'e-breaker-floor1',
      source: 'breaker',
      target: 'floor1',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#facc15' : '#9ca3af', strokeWidth: 3 },
      label: 'mainPowerOn',
      labelStyle: { fill: '#facc15', fontWeight: 600, fontSize: 12 },
      labelBgStyle: { fill: '#1f2937', fillOpacity: 0.8 },
    },
    {
      id: 'e-breaker-floor2',
      source: 'breaker',
      target: 'floor2',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#facc15' : '#9ca3af', strokeWidth: 3 },
      label: 'mainPowerOn',
      labelStyle: { fill: '#facc15', fontWeight: 600, fontSize: 12 },
      labelBgStyle: { fill: '#1f2937', fillOpacity: 0.8 },
    },
    {
      id: 'e-breaker-floor3',
      source: 'breaker',
      target: 'floor3',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#facc15' : '#9ca3af', strokeWidth: 3 },
      label: 'mainPowerOn',
      labelStyle: { fill: '#facc15', fontWeight: 600, fontSize: 12 },
      labelBgStyle: { fill: '#1f2937', fillOpacity: 0.8 },
    },
    {
      id: 'e-floor1-hallway1',
      source: 'floor1',
      target: 'hallway1',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#60a5fa' : '#9ca3af', strokeWidth: 2.5 },
      label: 'floorPower',
      labelStyle: { fill: '#60a5fa', fontWeight: 600, fontSize: 11 },
      labelBgStyle: { fill: '#1f2937', fillOpacity: 0.8 },
    },
    {
      id: 'e-floor2-hallway2',
      source: 'floor2',
      target: 'hallway2',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#60a5fa' : '#9ca3af', strokeWidth: 2.5 },
      label: 'floorPower',
      labelStyle: { fill: '#60a5fa', fontWeight: 600, fontSize: 11 },
      labelBgStyle: { fill: '#1f2937', fillOpacity: 0.8 },
    },
    {
      id: 'e-floor3-hallway3',
      source: 'floor3',
      target: 'hallway3',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#60a5fa' : '#9ca3af', strokeWidth: 2.5 },
      label: 'floorPower',
      labelStyle: { fill: '#60a5fa', fontWeight: 600, fontSize: 11 },
      labelBgStyle: { fill: '#1f2937', fillOpacity: 0.8 },
    },
    {
      id: 'e-hallway1-apt101',
      source: 'hallway1',
      target: 'apt101',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#a78bfa' : '#9ca3af', strokeWidth: 2 },
      label: 'hallwayPower',
      labelStyle: { fill: '#a78bfa', fontWeight: 600, fontSize: 10 },
      labelBgStyle: { fill: '#1f2937', fillOpacity: 0.8 },
    },
    {
      id: 'e-hallway1-apt102',
      source: 'hallway1',
      target: 'apt102',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#a78bfa' : '#9ca3af', strokeWidth: 2 },
      label: 'hallwayPower',
      labelStyle: { fill: '#a78bfa', fontWeight: 600, fontSize: 10 },
      labelBgStyle: { fill: '#1f2937', fillOpacity: 0.8 },
    },
    {
      id: 'e-hallway2-apt201',
      source: 'hallway2',
      target: 'apt201',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#a78bfa' : '#9ca3af', strokeWidth: 2 },
      label: 'hallwayPower',
      labelStyle: { fill: '#a78bfa', fontWeight: 600, fontSize: 10 },
      labelBgStyle: { fill: '#1f2937', fillOpacity: 0.8 },
    },
    {
      id: 'e-hallway2-apt202',
      source: 'hallway2',
      target: 'apt202',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#a78bfa' : '#9ca3af', strokeWidth: 2 },
      label: 'hallwayPower',
      labelStyle: { fill: '#a78bfa', fontWeight: 600, fontSize: 10 },
      labelBgStyle: { fill: '#1f2937', fillOpacity: 0.8 },
    },
    {
      id: 'e-hallway3-apt301',
      source: 'hallway3',
      target: 'apt301',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#a78bfa' : '#9ca3af', strokeWidth: 2 },
      label: 'hallwayPower',
      labelStyle: { fill: '#a78bfa', fontWeight: 600, fontSize: 10 },
      labelBgStyle: { fill: '#1f2937', fillOpacity: 0.8 },
    },
    {
      id: 'e-hallway3-apt302',
      source: 'hallway3',
      target: 'apt302',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#a78bfa' : '#9ca3af', strokeWidth: 2 },
      label: 'hallwayPower',
      labelStyle: { fill: '#a78bfa', fontWeight: 600, fontSize: 10 },
      labelBgStyle: { fill: '#1f2937', fillOpacity: 0.8 },
    },
    {
      id: 'e-apt101-room101',
      source: 'apt101',
      target: 'room101',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#4ade80' : '#9ca3af', strokeWidth: 2 },
      label: 'canOperate',
      labelStyle: { fill: '#4ade80', fontSize: 10 },
      labelBgStyle: { fill: '#1f2937', fillOpacity: 0.8 },
    },
    {
      id: 'e-apt102-room102',
      source: 'apt102',
      target: 'room102',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#4ade80' : '#9ca3af', strokeWidth: 2 },
      label: 'canOperate',
      labelStyle: { fill: '#4ade80', fontSize: 10 },
      labelBgStyle: { fill: '#1f2937', fillOpacity: 0.8 },
    },
    {
      id: 'e-apt201-room201',
      source: 'apt201',
      target: 'room201',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#4ade80' : '#9ca3af', strokeWidth: 2 },
      label: 'canOperate',
      labelStyle: { fill: '#4ade80', fontSize: 10 },
      labelBgStyle: { fill: '#1f2937', fillOpacity: 0.8 },
    },
    {
      id: 'e-apt202-room202',
      source: 'apt202',
      target: 'room202',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#4ade80' : '#9ca3af', strokeWidth: 2 },
      label: 'canOperate',
      labelStyle: { fill: '#4ade80', fontSize: 10 },
      labelBgStyle: { fill: '#1f2937', fillOpacity: 0.8 },
    },
    {
      id: 'e-apt301-room301',
      source: 'apt301',
      target: 'room301',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#4ade80' : '#9ca3af', strokeWidth: 2 },
      label: 'canOperate',
      labelStyle: { fill: '#4ade80', fontSize: 10 },
      labelBgStyle: { fill: '#1f2937', fillOpacity: 0.8 },
    },
    {
      id: 'e-apt302-room302',
      source: 'apt302',
      target: 'room302',
      animated: mainPowerOn,
      style: { stroke: mainPowerOn ? '#4ade80' : '#9ca3af', strokeWidth: 2 },
      label: 'canOperate',
      labelStyle: { fill: '#4ade80', fontSize: 10 },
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
