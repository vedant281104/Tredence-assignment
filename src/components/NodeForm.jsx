import { fetchAutomations } from "../api/automations";
import { useEffect, useState } from "react";

export default function NodeForm({ selectedNode, updateNode }) {
  const [autoActions, setAutoActions] = useState([]);

  useEffect(() => {
    fetchAutomations().then(setAutoActions);
  }, []);

  if (!selectedNode) return <div>Select a node to edit</div>;

  const { type, data } = selectedNode;

  const handle = (field, value) => {
    updateNode(selectedNode.id, { ...data, [field]: value });
  };

  return (
    <div style={{ padding: 12 }}>
      <h3>Edit {type} Node</h3>

      {type === "start" && (
        <>
          <label>Title</label>
          <input value={data.title || ""} onChange={(e) => handle("title", e.target.value)} />
        </>
      )}

      {type === "task" && (
        <>
          <label>Title</label>
          <input value={data.title || ""} onChange={(e) => handle("title", e.target.value)} />
          <label>Assignee</label>
          <input value={data.assignee || ""} onChange={(e) => handle("assignee", e.target.value)} />
        </>
      )}

      {type === "approval" && (
        <>
          <label>Approver Role</label>
          <input
            value={data.role || ""}
            onChange={(e) => handle("role", e.target.value)}
          />
        </>
      )}

      {type === "auto" && (
        <>
          <label>Action</label>
          <select
            value={data.action || ""}
            onChange={(e) => handle("action", e.target.value)}
          >
            <option value="">Select Action</option>
            {autoActions.map((a) => (
              <option key={a.id}>{a.id}</option>
            ))}
          </select>
        </>
      )}

      {type === "end" && (
        <>
          <label>Message</label>
          <input
            value={data.message || ""}
            onChange={(e) => handle("message", e.target.value)}
          />
        </>
      )}
    </div>
  );
}
