export default function EndNode({ data }) {
  return (
    <div style={{ padding: 10, border: "2px solid red", borderRadius: 8 }}>
      <strong>End</strong>
      <div>{data.message}</div>
    </div>
  );
}
