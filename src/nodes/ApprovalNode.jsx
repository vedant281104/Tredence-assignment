export default function ApprovalNode({ data }) {
  return (
    <div style={{ padding: 10, border: "2px solid orange", borderRadius: 8 }}>
      <strong>Approval</strong>
      <div>{data.title}</div>
    </div>
  );
}
