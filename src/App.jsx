import { useRef, useState } from "react";
import Sidebar from "./components/Sidebar";
import Canvas from "./components/Canvas";
import NodeForm from "./components/NodeForm";
import { simulateWorkflow } from "./api/simulate";
import { ReactFlowProvider } from "reactflow";

export default function App() {
  const nodesDataRef = useRef(null);
  const [selected, setSelected] = useState(null);
  const [simulationLog, setSimulationLog] = useState([]);

  const updateNode = (id, newData) => {
    const cur = nodesDataRef.current;
    if (!cur) return;
    const { nodes, setNodes } = cur;
    setNodes(nodes.map((n) => (n.id === id ? { ...n, data: newData } : n)));
    // refresh selected if it's the same node
    if (selected?.id === id) setSelected({ ...selected, data: newData });
  };

  const runSimulation = async () => {
    const cur = nodesDataRef.current;
    if (!cur) return alert("No nodes to simulate");
    const payload = { nodes: cur.nodes, edges: cur.edges };
    const result = await simulateWorkflow(payload);
    setSimulationLog(result.log || []);
  };

  return (
    <ReactFlowProvider>
      <div style={{ display: "flex", height: "100vh" }}>
        <Sidebar />
        <Canvas onSelectNode={setSelected} nodesDataRef={nodesDataRef} />
        <div style={{ width: 300, borderLeft: "1px solid #ddd", padding: 12 }}>
          <h3>Select a node to edit</h3>
          <button onClick={runSimulation}>Run Simulation</button>
          <NodeForm selectedNode={selected} updateNode={updateNode} />
          {simulationLog.length > 0 && (
            <pre style={{ background: "#f6f6f6", padding: 10, marginTop: 10 }}>
              {simulationLog.join("\n")}
            </pre>
          )}
        </div>
      </div>
    </ReactFlowProvider>
  );
}
