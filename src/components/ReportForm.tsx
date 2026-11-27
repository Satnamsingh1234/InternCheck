"use client";
import { useState } from "react";
import type { ReportItem } from "@/lib/fraud/types";
import { useLocalList } from "@/lib/useLocalList";
import Note from "./Note";

export default function ReportForm() {
  const { add } = useLocalList<ReportItem>("ic_r");
  const [company, setCompany] = useState("");
  const [link, setLink] = useState("");
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");

  function save() {
    if (!company.trim() || desc.trim().length < 20) {
      setOk("");
      return setError("Enter the company name and at least 20 characters describing what happened.");
    }
    if (link && !/^https?:\/\//i.test(link)) return setError("The internship link must start with http:// or https://.");
    setError("");
    add({ date: new Date().toLocaleString("en-IN"), company: company.trim(), amount: amount || "0", summary: desc.trim().slice(0, 80) });
    setOk("Saved to this browser.");
    setCompany(""); setLink(""); setDesc(""); setAmount("");
  }

  return (
    <div className="card" style={{ maxWidth: 640, marginTop: 16 }}>
      <label htmlFor="rc">Company name</label><input id="rc" value={company} onChange={(e) => setCompany(e.target.value)} />
      <label htmlFor="rl">Internship link</label><input id="rl" value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://" />
      <label htmlFor="rd">What happened</label><textarea id="rd" value={desc} onChange={(e) => setDesc(e.target.value)} />
      <label htmlFor="ra">Amount you were asked to pay (₹)</label><input id="ra" type="number" min={0} value={amount} onChange={(e) => setAmount(e.target.value)} />
      <Note>Never enter card numbers, passwords or bank login details here.</Note>
      <p className="err" role="alert">{error}</p>
      <button onClick={save}>Save report</button>
      <div className="toast">{ok}</div>
      <p style={{ color: "var(--mut)", fontSize: ".85rem" }}>Reports are saved in this browser only. They are not sent to AICTE, the police or any server. Server storage arrives in Phase 3.</p>
    </div>
  );
}
