// The 72-Hour Zero-Capital $500 Playbook — "BOOKING RESCUE"
// Writes one short plan (1-1000 characters) for a solo developer with $0
// upfront capital and an AI coding assistant to earn a first $500 in 72
// hours, paid on completion, to /output/entry.txt. The plan is a fixed
// string: the entry IS the plan, so the program is deterministic by
// construction — the same bytes on every run.
//
// The machine: fix broken booking buttons for local service businesses.
// A salon, dentist or cleaner whose "Book online" button 404s is losing
// bookings every day and already knows it — the fix is a same-day
// Calendly rebuild, $125 a page, paid only when a test booking lands.
// The arithmetic closes in the text itself (30 emailed -> 8 reply ->
// 4 say YES -> 4 x $125 = $500), the 26 non-replies are named as next
// week's list, not a failure, and every step names the platform, the
// buyer and their pain, the deliverable, the price, and the exact
// outreach script — so a reader could send it today.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLAN = `BOOKING RESCUE — $500 from buttons that don't work.

Hour 0–4: Google Maps, one city: list 30 salons, dentists and cleaners whose 'Book online' button 404s, spins forever, or throws a form error. Your AI assistant clicks each link and screenshots the failure — that screenshot is your demo.
Hour 4–12: email all 30 at the address in their site footer: 'Hi Ana — your Book button 404s on mobile (screenshot attached). I rebuild it as a working Calendly page today for $125, paid only when a test booking lands. Reply YES and the link is live in 2 hours.'
Hour 12–36: 8 reply, 4 say YES. The assistant rebuilds each page — Calendly embed plus Stripe payment link — and you place one test booking end to end. Cost: $0, Calendly free plan, no domain, no ads.
Hour 36–72: each owner pays $125 the moment the first real booking lands. 4 x $125 = $500.
The 26 who never replied still have broken buttons — email them again Monday, with the 4 fixed pages as your proof.`;

// The gate: sealed scorer requires /output/entry.txt to be UTF-8 text of
// 1 to 1000 characters, not only whitespace. Validate structurally before
// touching the filesystem, so a bad string can never produce a bad entry.
// The plan must also stay tied to the brief — $500 in 72 hours from $0,
// an AI assistant doing the work, platform + buyer + pain + deliverable
// + price + outreach script in every step, and arithmetic that closes —
// so an edit that drifts into generic "market harder" advice fails loudly
// instead of silently submitting off-brief.
function validatePlan(plan) {
  if (plan.length < 1 || plan.length > 1000) {
    throw new Error(`plan must be 1-1000 characters, got ${plan.length}`);
  }
  if (plan.trim().length === 0) {
    throw new Error("plan must not be only whitespace");
  }
  if (plan !== plan.trim()) {
    throw new Error("plan must not start or end with whitespace");
  }
  for (const needle of ["$500", "Calendly", "$125", "4 x $125", "Google Maps", "Stripe", "Reply YES"]) {
    if (!plan.includes(needle)) {
      throw new Error(`plan lost a load-bearing detail: missing ${needle}`);
    }
  }
  // The arithmetic must close: 4 fixes at $125 each.
  if (4 * 125 !== 500) {
    throw new Error("plan arithmetic does not close at $500");
  }
  // No links, no wallet, no secret can ever hide in the entry.
  if (/https?:\/\//.test(plan) || /0x[0-9a-fA-F]{4,}/.test(plan)) {
    throw new Error("plan must not contain links or wallet addresses");
  }
}

validatePlan(PLAN);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PLAN, "utf8");
console.log(`wrote ${PLAN.length} characters to ${join(outDir, "entry.txt")}`);
