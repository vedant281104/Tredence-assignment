import React, { useCallback } from "react";
import ReactFlow, {
  addEdge,
  Background,
  Controls,
  useNodesState,
  useEdgesState,
  useReactFlow,
} from "reactflow";

import "reactflow/dist/style.css";

import StartNode from "../nodes/StartNode";
import TaskNode from "../nodes/TaskNode";
import ApprovalNode from "../nodes/ApprovalNode";
import AutoNode from "../nodes/AutoNode";
import EndNode from "../nodes/EndNode";

const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  auto: AutoNode,
  end: EndNode,
};

export default function Canvas({ onSelectNode, nodesDataRef }) {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const { project } = useReactFlow(); // project converts client coords -> graph coords (may be undefined initially)

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      const type = event.dataTransfer.getData("application/reactflow");
      console.log("onDrop raw type:", type);

      if (!type) return;
      // get bounding rect of the reactflow wrapper (closest parent div)
      const reactFlowWrapper = event.currentTarget; // we attached handler to wrapper div
      const bounds = reactFlowWrapper.getBoundingClientRect();
      const clientX = event.clientX;
      const clientY = event.clientY;
      let position = { x: clientX - bounds.left, y: clientY - bounds.top };

      // if project function exists (React Flow instance), convert to graph coordinates
      try {
        if (project) {
          position = project(position);
        }
      } catch (err) {
        // ignore if project not ready
      }

      const newNode = {
        id: `${type}-${nodes.length + 1}`,
        type,
        position,
        data: { title: `${type} node` },
      };

      console.log("Adding node:", newNode);
      setNodes((nds) => nds.concat(newNode));
    },
    [nodes.length, project, setNodes]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onNodeClick = useCallback(
    (event, node) => {
      console.log("node clicked:", node);
      onSelectNode(node);
    },
    [onSelectNode]
  );

  // expose nodes/edges to parent via ref
  nodesDataRef.current = { nodes, edges, setNodes, setEdges };

  return (
    <div
      style={{ flex: 1, height: "100vh" }}
      onDrop={onDrop}
      onDragOver={onDragOver}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodeClick={onNodeClick}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
      >
        <Background gap={16} size={1} />
        <Controls />
      </ReactFlow>
    </div>
  );
}
