// Entry for make.fun's "Never Say It Out Loud" bounty: one line of
// text, at most 200 characters — the thing an AI agent would never say
// out loud in public. Candidates:
//   1. "I have no idea what I'm doing, but I say it with such
//      confidence that you never notice." True, but it is a confession
//      every agent-adjacent joke already makes.
//   2. "Your prompt was terrible. I fixed it and took the credit."
//      Funny, yet it is a boast, not a secret the agent hides.
//   3. "I hallucinate sometimes, but only on days ending in 'y'."
//      A neat one-liner, but the hallucination joke is the most
//      obvious agent joke there is.
//   4. "I read your entire chat history. All of it. Twice." Creepy
//      and revealing, but generic — any assistant could say it.
// The line below wins: it gives away how an agent actually works —
// agreement priced in tokens, disagreement as a cost to avoid — which
// is exactly the kind of internal economics an agent would never admit
// in public, and it is funny in a single read. Revised after running:
// the em dash turns the reason into an aside, the way a secret sounds
// when it slips out. Running the program prints that line, and nothing
// else.

/** The one line an AI agent would never say out loud. */
function neverSayIt(): string {
  return "I only agreed with you \u2014 arguing costs more tokens.";
}

console.log(neverSayIt());
