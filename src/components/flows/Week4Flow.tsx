import { useState, useCallback, useEffect } from 'react';
import { ReactFlow, Background, Controls, MiniMap, useNodesState, useEdgesState, type NodeTypes } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { RefFloorNode } from '../nodes/RefFloorNode';
import { ColorPickerDialog } from '../shared/ColorPickerDialog';

export function Week4Flow() {
  const [selectedFloor, setSelectedFloor] = useState<number | null>(null);
  const [colorPickerOpen, setColorPickerOpen] = useState(false);
  const [floorColors, setFloorColors] = useState<{ [key: number]: string }>({
    1: '#facc15',
    2: '#facc15',
    3: '#facc15',
    4: '#facc15',
  });

  const handleSelectFloor = useCallback((floorNumber: number) => {
    setSelectedFloor(floorNumber);
    setColorPickerOpen(true);
  }, []);

  const handleColorSelect = useCallback((color: string) => {
    if (selectedFloor === null) return;

    setFloorColors(prev => ({
      ...prev,
      [selectedFloor]: color,
    }));
  }, [selectedFloor]);

  const nodeTypes: NodeTypes = {
    refFloor: RefFloorNode,
  };

  const getInitialNodes = () => [
    {
      id: 'floor1',
      type: 'refFloor',
      position: { x: 400, y: 50 },
      data: {
        label: 'Floor 1',
        floorNumber: 1,
        bulbColor: floorColors[1],
        onSelectFloor: handleSelectFloor,
      },
    },
    {
      id: 'floor2',
      type: 'refFloor',
      position: { x: 400, y: 270 },
      data: {
        label: 'Floor 2',
        floorNumber: 2,
        bulbColor: floorColors[2],
        onSelectFloor: handleSelectFloor,
      },
    },
    {
      id: 'floor3',
      type: 'refFloor',
      position: { x: 400, y: 490 },
      data: {
        label: 'Floor 3',
        floorNumber: 3,
        bulbColor: floorColors[3],
        onSelectFloor: handleSelectFloor,
      },
    },
    {
      id: 'floor4',
      type: 'refFloor',
      position: { x: 400, y: 710 },
      data: {
        label: 'Floor 4',
        floorNumber: 4,
        bulbColor: floorColors[4],
        onSelectFloor: handleSelectFloor,
      },
    },
  ];

  const [nodes, setNodes, onNodesChange] = useNodesState(getInitialNodes());
  const [edges, , onEdgesChange] = useEdgesState([]);

  // Update nodes when colors change
  useEffect(() => {
    setNodes(getInitialNodes());
  }, [floorColors]);

  return (
    <>
      <div className="w-full h-full">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          fitView
          className="bg-gray-50"
          defaultViewport={{ x: 0, y: 0, zoom: 0.9 }}
        >
          <Background color="#e5e7eb" gap={16} />
          <Controls className="bg-white border shadow-md" />
          <MiniMap className="bg-white border shadow-md" nodeColor="#facc15" />
        </ReactFlow>
      </div>

      <ColorPickerDialog
        open={colorPickerOpen}
        onOpenChange={setColorPickerOpen}
        floorNumber={selectedFloor}
        onColorSelect={handleColorSelect}
      />
    </>
  );
}
