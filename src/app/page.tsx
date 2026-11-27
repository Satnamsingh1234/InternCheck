import VerifyTool from "@/components/VerifyTool";
import Note from "@/components/Note";

export default function Home() {
  return (
    <>
      <VerifyTool />
      <section>
        <h2>How the score works</h2>
        <div className="grid3" style={{ marginTop: 16 }}>
          <div className="card"><h3>Weighted rules</h3><p>Each rule adds points, such as a payment request or a free-mail contact address. Points add up to a score from 0 to 100.</p></div>
          <div className="card"><h3>Unknown stays unknown</h3><p>A blank field is listed as missing information. It never adds points on its own.</p></div>
          <div className="card"><h3>Four bands</h3><p>0–24 low, 25–49 medium, 50–74 high, 75 and above critical. With too little input you get “Insufficient information”.</p></div>
        </div>
        <Note>The text rules run in your browser for now. A Python and scikit-learn text model, registry lookups and complaint history are added in later phases.</Note>
      </section>
    </>
  );
}
