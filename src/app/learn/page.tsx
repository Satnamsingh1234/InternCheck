const SIGNS = [
  ["You are asked to pay", "Real internships rarely charge “registration”, “kit” or “security” fees. Ask for the fee policy in writing before sending money."],
  ["The pay is too good", "A first-year intern offered ₹60,000 a month with no interview deserves a second look."],
  ["Pressure to act today", "“Only 3 seats left” and “reply on WhatsApp now” are common pressure lines."],
  ["Mismatched contact", "An offer from a free-mail address, or one whose domain differs from the company website, is worth confirming by phone."],
  ["No traceable company", "Look up the CIN on the Ministry of Corporate Affairs site and check that the name and address match the offer."],
  ["Vague role", "No tasks, no mentor, no duration and no manager named usually means the role is not real."],
];

export default function Learn() {
  return (
    <section>
      <h2>Signs an internship may not be genuine</h2>
      <div className="grid3" style={{ marginTop: 18 }}>
        {SIGNS.map(([t, d]) => <div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>)}
      </div>
    </section>
  );
}
