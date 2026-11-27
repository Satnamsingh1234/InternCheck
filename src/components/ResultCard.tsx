"use client";
import { useState } from "react";
import type { Analysis, OfferInput, Signal } from "@/lib/fraud/types";

function SignalList({ items, kind }: { items: Signal[]; kind: "w" | "p" | "u" }) {
  if (!items.length) return <p style={{ color: "var(--mut)" }}>None.</p>;
  return (
    <ul className="sig">
      {items.map((s) => (
        <li key={s.title} className={kind}>{s.title}<small>{s.detail}</small></li>
      ))}
    </ul>
  );
}

export default function ResultCard({ input, result }: { input: OfferInput; result: Analysis }) {
  const [copyMsg, setCopyMsg] = useState("");
  const insufficient = result.category === "Insufficient information";

  async function copy() {
    const text =
      `InternCheck report\n${input.company || "Unnamed"} – ${result.category} (${result.score}/100)\n` +
      `Warnings: ${result.warnings.map((w) => w.title).join("; ") || "none"}\n` +
      `Missing: ${result.missing.map((m) => m.title).join("; ") || "none"}\nIndicator only, not proof of fraud.`;
    try {
      await navigator.clipboard.writeText(text);
      setCopyMsg("Copied.");
    } catch {
      setCopyMsg("Copy was blocked by your browser.");
    }
  }

  return (
    <div className="card" style={{ marginTop: 8 }} aria-live="polite" id="result">
      <div style={{ display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
        <div className="score">{insufficient ? "–" : result.score}<span style={{ fontSize: "1rem", color: "var(--mut)" }}> / 100</span></div>
        <div>
          <span className="tag" style={{ background: result.color }}>{result.category}</span>
          <div style={{ color: "var(--mut)", marginTop: 4 }}>{input.company || "This offer"}{input.title ? ` · ${input.title}` : ""}</div>
        </div>
      </div>
      <div className="gauge" aria-hidden="true"><b style={{ left: `${insufficient ? 0 : result.score}%` }} /></div>
      <p style={{ color: "var(--mut)", margin: 0 }}>This score reflects warning signs in the details you entered. It is not proof of fraud.</p>
      <div className="grid3" style={{ marginTop: 14 }}>
        <div><h3>Warning signs</h3><SignalList items={result.warnings} kind="w" /></div>
        <div><h3>Good signs</h3><SignalList items={result.positives} kind="p" /></div>
        <div><h3>Missing information</h3><SignalList items={result.missing} kind="u" /></div>
      </div>
      <h3 style={{ marginTop: 18 }}>What to do next</h3>
      <ul>{result.steps.map((s) => <li key={s}>{s}</li>)}</ul>
      <button className="sec" onClick={copy}>Copy report text</button> <span className="toast">{copyMsg}</span>
    </div>
  );
}
