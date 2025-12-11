export default function Sidebar() {
  const nodes = ["start", "task", "approval", "auto", "end"];

  const onDragStart = (event, nodeType) => {
    console.log("dragstart:", nodeType);
    // Use the same MIME type used in Canvas
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <aside style={{ padding: 10, borderRight: "1px solid #ccc", width: 200 }}>
      <h3>Node Types</h3>
      {nodes.map((n) => (
        <div
          key={n}
          draggable
          onDragStart={(e) => onDragStart(e, n)}
          style={{
            margin: "8px 0",
            padding: 10,
            background: "#fff",
            border: "1px solid #ccc",
            cursor: "grab",
            userSelect: "none",
          }}
        >
          {n.toUpperCase()}
        </div>
      ))}
    </aside>
  );
}
