import type { Analysis, OfferInput, RiskCategory, Signal } from "./types";

/**
 * Rule-based risk engine (ported unchanged from the InternCheck prototype).
 * It scores warning signs in the text the user typed. It does NOT look up
 * any registry, so it can never return a "Verified" result.
 */
const FREE_MAIL = ["gmail.com", "yahoo.com", "outlook.com", "hotmail.com", "rediffmail.com", "proton.me"];
const LOW_TRUST_TLDS = [".xyz", ".top", ".click", ".work", ".site", ".online", ".buzz"];
// Indian Corporate Identification Number: 21 characters in a fixed pattern.
const CIN_PATTERN = /^[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}$/;

function hostOf(url: string): string {
  try {
    const withScheme = /^https?:/i.test(url) ? url : `https://${url}`;
    return new URL(withScheme).hostname.replace(/^www\./, "").toLowerCase();
  } catch {
    return "";
  }
}

export function analyzeOffer(f: OfferInput): Analysis {
  let points = 0;
  const warnings: Signal[] = [];
  const positives: Signal[] = [];
  const missing: Signal[] = [];

  const warn = (n: number, title: string, why: string) => {
    points += n;
    warnings.push({ title, detail: `${why} (+${n})` });
  };
  const good = (title: string, detail: string) => positives.push({ title, detail });
  const unknown = (title: string, detail: string) => missing.push({ title, detail });

  // How many inputs were provided; too few means "Insufficient information".
  let filled = 0;
  for (const v of [f.company, f.website, f.title, f.email, f.cin]) if (v) filled++;
  if (f.desc.length >= 20) filled++;
  if (f.stipend !== "") filled++;
  if (f.fee !== "") filled++;

  const text = `${f.desc} ${f.title}`.toLowerCase();

  // --- Payment requests ---
  const fee = f.fee === "" ? null : Number(f.fee);
  if (fee === null) unknown("Fee not stated", "Enter 0 if you were told there is no fee.");
  else if (fee > 0) {
    warn(30, "Asks for a fee", "Genuine internships seldom charge applicants. Get the fee policy in writing.");
    if (fee >= 5000) warn(10, "Large fee", `A fee of ₹${fee} is high for an internship.`);
  } else good("No fee requested", "No payment is asked for.");

  if (/(registration|security|refundable|processing|kit|training)\s*(fee|deposit|amount|charges?)|pay\s+(rs|₹|inr)|deposit|upi|paytm|send money/.test(text))
    warn(20, "Payment language in the text", "The text mentions paying a fee or deposit.");

  // --- Promises and pressure ---
  if (/guarantee|100%\s*(job|placement)|assured (job|placement)|sure shot/.test(text))
    warn(12, "Guaranteed outcome", "Guaranteed jobs or placements are a common lure.");
  if (/no interview|without interview|immediate joining|limited seats|only \d+ (seats|slots)|hurry|last date today|whatsapp/.test(text))
    warn(8, "Pressure or shortcut wording", "Phrases like “limited seats” or “no interview” push you to act fast.");

  if (f.desc.length >= 20 && f.desc.length < 60)
    warn(6, "Very short description", "The role has almost no detail on tasks or mentorship.");
  else if (f.desc.length === 0) unknown("No description", "Paste the offer text for a text check.");
  else if (/work from home.*(earn|income)|earn\s+(up to\s+)?₹?\d/.test(text))
    warn(8, "Earnings pitch", "The text sells income rather than learning.");
  else if (/responsib|learn|mentor|project|tasks?|duration|weeks?|months?/.test(text))
    good("Role detail present", "The text mentions tasks, duration or mentoring.");

  // --- Stipend ---
  const stipend = f.stipend === "" ? null : Number(f.stipend);
  if (stipend === null) unknown("Stipend not stated", "Not scored.");
  else if (stipend > 50000) warn(15, "Unusually high stipend", `₹${stipend} a month is far above typical intern pay.`);
  else if (stipend > 25000) warn(7, "High stipend", "Above most intern stipends. Confirm the role is real.");
  else good("Stipend in a typical range", `₹${stipend} a month is plausible.`);

  // --- Email and website ---
  const emailHost = f.email.includes("@") ? f.email.split("@")[1].toLowerCase().trim() : "";
  const siteHost = hostOf(f.website);

  if (f.email && !emailHost) warn(8, "Email looks malformed", "The address has no valid domain.");
  else if (!f.email) unknown("No contact email", "Not scored.");
  else if (FREE_MAIL.includes(emailHost)) warn(12, "Free-mail contact address", `A company offer sent from ${emailHost} is easy to fake.`);
  else if (siteHost && (emailHost === siteHost || emailHost.endsWith(`.${siteHost}`) || siteHost.endsWith(`.${emailHost}`)))
    good("Email matches website", `Both use ${siteHost}.`);
  else if (siteHost) warn(10, "Email and website differ", `Email domain ${emailHost} does not match ${siteHost}.`);

  if (!f.website) unknown("No website", "Not scored. Search for the company yourself.");
  else if (!siteHost) warn(6, "Website address looks invalid", "The link could not be read.");
  else {
    if (/^http:/i.test(f.website)) warn(6, "Website is not HTTPS", "Pages without HTTPS are weaker signs of a managed business.");
    else good("Website address is well formed", siteHost);
    if (LOW_TRUST_TLDS.some((t) => siteHost.endsWith(t)))
      warn(8, "Low-trust domain ending", "Domain endings like .xyz or .top are heavily used by throwaway sites.");
  }

  // --- Registration number (format only) ---
  const cin = f.cin.toUpperCase().replace(/\s/g, "");
  if (!cin) unknown("No registration number", "Not scored. Ask for it and check it on the MCA website.");
  else if (!CIN_PATTERN.test(cin)) warn(10, "Registration number looks wrong", "A CIN has 21 characters in a fixed pattern.");
  else good("CIN format is valid", "Only the format was checked. Confirm it on the official MCA register.");

  if (f.company && /^(global|world|international|national)\s.*(solutions|group|enterprises)$/i.test(f.company))
    warn(4, "Generic company name", "Very generic names are hard to trace.");

  const score = Math.min(100, points);
  let category: RiskCategory;
  let color: string;
  if (filled < 3) { category = "Insufficient information"; color = "var(--mut)"; }
  else if (score < 25) { category = "Low risk"; color = "var(--low)"; }
  else if (score < 50) { category = "Medium risk"; color = "var(--med)"; }
  else if (score < 75) { category = "High risk"; color = "var(--high)"; }
  else { category = "Critical risk"; color = "var(--crit)"; }

  const steps: string[] = [];
  if (category === "Insufficient information") steps.push("Fill in at least three fields, ideally fee, email and description.");
  if (warnings.length) steps.push("Do not pay anything until you have verified the company independently.");
  steps.push("Look up the company on the MCA website and confirm the address and directors.");
  steps.push("Call the company using a number from its official website, not from the offer.");
  if (category === "High risk" || category === "Critical risk")
    steps.push("Report it from the Report fraud page and, if you paid, contact your bank and cybercrime.gov.in.");

  return { score, category, color, warnings, positives, missing, steps, filled };
}

export const SAMPLE_OFFER: OfferInput = {
  company: "Skyline Global Solutions",
  website: "http://skyline-interns.xyz",
  title: "Data entry intern",
  email: "skyline.hr@gmail.com",
  desc: "Guaranteed placement! Earn up to ₹60000 per month. Limited seats, pay a refundable registration fee on UPI to confirm. No interview.",
  stipend: "60000",
  fee: "2500",
  cin: "12345",
};
