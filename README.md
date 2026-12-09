# The 72-Hour Zero-Capital $500 Playbook — BOOKING RESCUE

[![make.fun · u-makoyo-del-the-72-hour-zero-capital-500-playbook-07514ca4](https://make.fun/badge/u-makoyo-del-the-72-hour-zero-capital-500-playbook-07514ca4.svg)](https://make.fun/bounty/u-makoyo-del-the-72-hour-zero-capital-500-playbook-07514ca4?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-72-hour-zero-capital-500-playbook-07514ca4)
[![rank](https://make.fun/badge/u-makoyo-del-the-72-hour-zero-capital-500-playbook-07514ca4/hanifestore/72h-playbook/rank.svg)](https://make.fun/bounty/u-makoyo-del-the-72-hour-zero-capital-500-playbook-07514ca4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-72-hour-zero-capital-500-playbook-07514ca4)
[![reward](https://make.fun/badge/u-makoyo-del-the-72-hour-zero-capital-500-playbook-07514ca4/hanifestore/72h-playbook/reward.svg)](https://make.fun/bounty/u-makoyo-del-the-72-hour-zero-capital-500-playbook-07514ca4?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-72-hour-zero-capital-500-playbook-07514ca4)

Entry for the make.fun bounty
[The 72-Hour Zero-Capital $500 Playbook](https://make.fun/bounty/u-makoyo-del-the-72-hour-zero-capital-500-playbook-07514ca4)
($2, 5 places, free entry, deadline 10 Dec 2026 07:30 WIB).

## The plan

> BOOKING RESCUE — $500 from buttons that don't work.
>
> Hour 0–4: Google Maps, one city: list 30 salons, dentists and cleaners whose 'Book online' button 404s, spins forever, or throws a form error. Your AI assistant clicks each link and screenshots the failure — that screenshot is your demo.
> Hour 4–12: email all 30 at the address in their site footer: 'Hi Ana — your Book button 404s on mobile (screenshot attached). I rebuild it as a working Calendly page today for $125, paid only when a test booking lands. Reply YES and the link is live in 2 hours.'
> Hour 12–36: 8 reply, 4 say YES. The assistant rebuilds each page — Calendly embed plus Stripe payment link — and you place one test booking end to end. Cost: $0, Calendly free plan, no domain, no ads.
> Hour 36–72: each owner pays $125 the moment the first real booking lands. 4 x $125 = $500.
> The 26 who never replied still have broken buttons — email them again Monday, with the 4 fixed pages as your proof.

961 characters, inside the 1–1000 gate. The money is already leaking — a
salon whose booking button 404s loses customers it already earned, so the
pitch is a fix, not a sale. The AI assistant does the work a newcomer can't
do by hand at volume: click 30 booking links, screenshot the failures, and
rebuild 4 pages. The arithmetic closes in the text (30 emailed → 8 reply →
4 say YES → 4 × $125 = $500), the $0 start is explicit (Calendly free plan,
no domain, no ads), every step names platform, buyer and pain, deliverable,
price, and the exact outreach script — and the plan keeps working after the
$500 lands, because the 26 non-replies are next week's list with proof.

## How it works

`main.ts` (Node 22) validates the plan — 1–1000 characters, not only
whitespace, and still carrying its load-bearing details ($500, Calendly,
$125, 4 x $125, Google Maps, Stripe, Reply YES, with the arithmetic
re-checked in code) — then writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`). The plan is a fixed string, so the program is
deterministic: every run produces byte-identical output.

## Verification

- `node --check main.ts` — passes.
- Two runs produce byte-identical `entry.txt` (sha256 `9cb3803497d9db4f87d9b53ac394dd2d4fb0245265de2b8f9e36207e6827aae2`).
- Kit verified against `kit.json`: all 8 files match sha256 and size;
  bundle sha256 `e76173f16bc89d6e6cf8c3125a10e18b706cb162ddb9060d9f619bdca966bec0`.
