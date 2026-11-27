export default function DataTable({ head, rows }: { head: string[]; rows: (string | number)[][] }) {
  if (!rows.length)
    return <p style={{ color: "var(--mut)" }}>Nothing here yet. Run a check or save a report to see it listed.</p>;
  return (
    <table>
      <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>
        {rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}
      </tbody>
    </table>
  );
}
