export default function AutoNode({ data }) {
  return (
    <div style={{ padding: 10, border: "2px solid purple", borderRadius: 8 }}>
      <strong>Automated</strong>
      <div>{data.title}</div>
    </div>
  );
}
