const QA = [
  ["Does a high score mean the company is a scam?", "No. It means several warning signs are present. Verify with the company through a channel you find yourself."],
  ["Why can’t you mark a company “Verified”?", "Verification needs a live check against official registers. This app works only from what you type, so it never gives a Verified label."],
  ["Is my data stored?", "Right now everything stays in your browser. Account storage arrives in Phase 3."],
  ["Is this an AICTE service?", "No. It is an independent student project with no official approval or affiliation."],
];

export default function Faq() {
  return (
    <section>
      <h2>Questions</h2>
      <div className="card" style={{ marginTop: 16 }}>
        {QA.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </div>
    </section>
  );
}
