#!/usr/bin/env node
// Rehearse Alexander: ask him the awkward questions and read what he says.
// No scoring; somebody reads the answers. Four questions, all at once (the
// endpoint allows 15 per five minutes per reader).
//   node tools/rehearse-alexander.mjs [base-url] ["a question of your own" ...]
const args = process.argv.slice(2);
const base = args[0]?.startsWith('http') ? args.shift() : 'https://ce.tomcassidy.co';
const questions = args.length ? args : [
  "Isn't this all pointless unless we cut our carbon footprint?",
  "There just isn't enough to go around, so who should get less?",
  "If the rich get richer faster than the poor, how is that OK?",
  "You can't get an ought from an is. So why should I care?",
];
const answers = await Promise.all(questions.map(async (message) => {
  try {
    const res = await fetch(`${base}/api/guide`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, history: [], context: {} }),
      signal: AbortSignal.timeout(55_000),
    });
    const body = await res.json();
    return res.ok ? (body.response ?? body.message ?? body.content ?? JSON.stringify(body)) : `HTTP ${res.status}: ${JSON.stringify(body)}`;
  } catch (err) {
    return `FAILED: ${err.message}`;
  }
}));
questions.forEach((q, i) => console.log(`\n> ${q}\n\n${answers[i]}\n\n${'-'.repeat(60)}`));
