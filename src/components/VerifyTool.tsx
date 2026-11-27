"use client";
import { useRef, useState } from "react";
import { analyzeOffer, SAMPLE_OFFER } from "@/lib/fraud/engine";
import { emptyOffer, type Analysis, type HistoryItem, type OfferInput } from "@/lib/fraud/types";
import { useLocalList } from "@/lib/useLocalList";
import ResultCard from "./ResultCard";
import Note from "./Note";

export default function VerifyTool() {
  const [form, setForm] = useState<OfferInput>(emptyOffer);
  const [result, setResult] = useState<{ input: OfferInput; analysis: Analysis } | null>(null);
  const [error, setError] = useState("");
  const { add } = useLocalList<HistoryItem>("ic_h");
  const resultRef = useRef<HTMLDivElement>(null);

  const set = (k: keyof OfferInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  function submit() {
    const f = { ...form, company: form.company.trim(), website: form.website.trim(), title: form.title.trim(), email: form.email.trim(), desc: form.desc.trim(), cin: form.cin.trim() };
    if ((f.fee !== "" && Number(f.fee) < 0) || (f.stipend !== "" && Number(f.stipend) < 0))
      return setError("Fee and stipend cannot be negative.");
    if (!f.company && !f.desc && !f.website)
      return setError("Enter a company name, website or description to analyze.");
    setError("");
    const analysis = analyzeOffer(f);
    setResult({ input: f, analysis });
    add({ date: new Date().toLocaleString("en-IN"), company: f.company || "Unnamed", score: analysis.score, category: analysis.category });
    requestAnimationFrame(() =>
      resultRef.current?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth",
        block: "start",
      }));
  }

  return (
    <>
      <div className="hero">
        <div>
          <h1>Paste the offer. See why it looks safe or risky.</h1>
          <p className="lead">InternCheck scores an internship offer against ten public warning signs, then explains each one. A score is a prompt to look closer, never proof that a company is fraudulent.</p>
          <Note>Independent student-developed project. It is not affiliated with, endorsed by, or approved by AICTE or any government body.</Note>
        </div>
        <div className="card">
          <h2 style={{ fontSize: "1.3rem" }}>Internship details</h2>
          <div className="row">
            <div><label htmlFor="company">Company name</label><input id="company" value={form.company} onChange={set("company")} placeholder="e.g. Nexora Labs Pvt Ltd" /></div>
            <div><label htmlFor="website">Company website</label><input id="website" value={form.website} onChange={set("website")} placeholder="https://example.com" /></div>
          </div>
          <div className="row">
            <div><label htmlFor="title">Internship title</label><input id="title" value={form.title} onChange={set("title")} placeholder="Web development intern" /></div>
            <div><label htmlFor="email">Contact email</label><input id="email" value={form.email} onChange={set("email")} placeholder="hr@example.com" /></div>
          </div>
          <label htmlFor="desc">Internship description or offer text</label>
          <textarea id="desc" value={form.desc} onChange={set("desc")} placeholder="Paste the message or listing here" />
          <div className="row">
            <div><label htmlFor="stipend">Stipend per month (₹)</label><input id="stipend" type="number" min={0} value={form.stipend} onChange={set("stipend")} placeholder="Leave empty if unknown" /></div>
            <div><label htmlFor="fee">Registration or application fee (₹)</label><input id="fee" type="number" min={0} value={form.fee} onChange={set("fee")} placeholder="Leave empty if unknown" /></div>
          </div>
          <label htmlFor="cin">Company registration number (CIN), if given</label>
          <input id="cin" value={form.cin} onChange={set("cin")} placeholder="21 characters, e.g. U72900KA2019PTC123456" />
          <div style={{ marginTop: 16, display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button onClick={submit}>Analyze offer</button>
            <button className="sec" onClick={() => setForm(SAMPLE_OFFER)}>Fill a sample offer</button>
          </div>
          <p className="err" role="alert">{error}</p>
        </div>
      </div>
      <div ref={resultRef}>{result && <ResultCard input={result.input} result={result.analysis} />}</div>
    </>
  );
}
