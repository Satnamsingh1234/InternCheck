"use client";
import type { HistoryItem, ReportItem } from "@/lib/fraud/types";
import { useLocalList } from "@/lib/useLocalList";
import DataTable from "./DataTable";

export default function DashboardView() {
  const history = useLocalList<HistoryItem>("ic_h");
  const reports = useLocalList<ReportItem>("ic_r");
  const risky = history.items.filter((x) => x.category === "High risk" || x.category === "Critical risk").length;

  return (
    <section>
      <h2>Your dashboard</h2>
      <div className="grid3" style={{ margin: "16px 0" }}>
        <div className="card"><div className="stat">{history.items.length}</div>Offers checked</div>
        <div className="card"><div className="stat">{risky}</div>High or critical risk</div>
        <div className="card"><div className="stat">{reports.items.length}</div>Reports saved</div>
      </div>
      <div className="card">
        <h3>Verification history</h3>
        <div className="scroll"><DataTable head={["Date", "Company", "Score", "Category"]} rows={history.items.map((x) => [x.date, x.company, x.score, x.category])} /></div>
        <button className="sec" style={{ marginTop: 12 }} onClick={history.clear}>Clear history</button>
      </div>
      <div className="card" style={{ marginTop: 16 }}>
        <h3>Reports you saved</h3>
        <div className="scroll"><DataTable head={["Date", "Company", "Amount (₹)", "Summary"]} rows={reports.items.map((x) => [x.date, x.company, x.amount, x.summary])} /></div>
      </div>
    </section>
  );
}
