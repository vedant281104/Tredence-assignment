export default function TaskNode({ data }) {
  return (
    <div style={{ padding: 10, border: "2px solid blue", borderRadius: 8 }}>
      <strong>Task</strong>
      <div>{data.title}</div>
    </div>
  );
}
