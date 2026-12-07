import { ReactFlow, Background, Controls, type Node, type NodeTypes } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { RefDomNode } from '../nodes/RefDomNode';
import { RefValueNode } from '../nodes/RefValueNode';
import { FlowShell } from '../shared/FlowShell';

const nodeTypes: NodeTypes = {
  refDom: RefDomNode,
  refValue: RefValueNode,
};

const nodes: Node[] = [
  { id: 'dom', type: 'refDom', position: { x: 0, y: 0 }, data: {} },
  { id: 'value', type: 'refValue', position: { x: 370, y: 0 }, data: {} },
];

export function Week4Flow() {
  return (
    <FlowShell
      panel={
        <>
          <h3 className="flex items-center gap-2 text-lg font-semibold">
            <span></span>
            useRef has two jobs
          </h3>

          <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
            <div className="mb-2 font-semibold text-gray-900">1. Reach a DOM node</div>
            <div className="space-y-1 text-xs text-gray-900">
              <div>• For what React doesn't do for you: focus, scroll, measure, animate.</div>
              <div>• Not for things React renders, like a className or style. Use state for those, or React and your code will fight over them.</div>
            </div>
          </div>

          <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
            <div className="mb-2 font-semibold text-gray-900">2. Remember a value</div>
            <div className="space-y-1 text-xs text-gray-900">
              <div>• <code>ref.current</code> survives re-renders, like state.</div>
              <div>• Changing it does <strong>not</strong> re-render, unlike state.</div>
              <div>• Good for timer ids and other values only your event handlers need.</div>
              <div>• A plain <code>let</code> is reset on every render. Tick the box and press Blink, then Stop.</div>
            </div>
          </div>

          <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs text-gray-700">
            <div className="mb-1 font-semibold text-gray-900">Rule of thumb</div>
            If it shows on screen, use state. If only your event handlers need it, use a ref.
            Don't read or write <code>ref.current</code> while rendering.
          </div>
        </>
      }
    >
      <ReactFlow
        nodes={nodes}
        edges={[]}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.25 }}
        nodesConnectable={false}
      >
        <Background color="#D0D5DD" gap={20} />
        <Controls showInteractive={false} />
      </ReactFlow>
    </FlowShell>
  );
}
