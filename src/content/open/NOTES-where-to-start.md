# Where would you start?

_Published live (2026-12-26). Status: `forming`. A question for the [world computer](/world-computer), written to be argued with. It is the starting point for a six-hat run, and it moves only if the run's critic passes a revision._

_Moved on 2026-12-26 by a [six-hat run](/world-computer?run=run-013): the note now ranks tests instead of areas, built around a four-question check on a small first step, with any areas shown only as unranked examples; it drops the "start on Monday" and "no permission" claims and adds what research found and did not find._

See also [Where are the ten biggest gaps in everyday life?](/open/NOTES-ten-biggest-gaps)

Anybody with an idea can now put a team of AI agents to work on something that isn't working as well as it could. **Which areas of life are the best candidates to start on, what makes an area a good candidate, and what is the first small thing somebody could try in each?**

Tom, who started this work, put it like this: "The world computer is achievable for any of us with an idea to explore an area of interest that doesn't seem to be working optimally." And: "The first thing is to meta it up a bit. Which areas could be candidates for a treatment".

By a treatment we mean something simple. Pick one part of life. Ask a team of agents to look at it from every side: the facts, the good in it, what could go wrong, and what else could be tried. Then try something small, and see what happens.

## Why now

Coming up with ideas used to be slow. You needed time, money, or clever friends. Now a team of agents can give you a hundred ideas before lunch.

Three things have not become cheap:

- **choosing** one idea out of the hundred
- **trying** it, with real people, in a real place
- **living with** what happens next

So the hard part has moved. If ideas are nearly free, picking a good place to start matters more than it did.

## What a useful answer looks like

The run found no evidence that would let anyone rank areas of life by how likely a small try is to help. So the useful answer is a set of **tests**, not a ranked list. Somebody whose own idea is not on any list should be able to use the same tests on it.

The tests are four questions. The person answers them about their own first step, in their own words, without agents:

- **Who else is touched?**
- **What would remain if I undid it tomorrow?**
- **Who notices first, and how, without new tracking?**
- **What is lost if it shows nothing?**

If a step fails a question, shrink it rather than drop it. One more check helps: if the person would feel rejected or ashamed if the step went badly, the step should be smaller.

First steps sit in **circles of reach**:

- **Circle one**: the person's own time, things and money.
- **Circle two**: shared steps, where the other people say yes first.
- **Circle three**: public or institutional life, where the first step is to watch and learn. One extra question applies here: who already works on this?

Start in circle one. Move outward only by choice, after checking who might be affected.

An area earns a place if a newcomer can write a circle-one step that passes all four questions in about ten minutes, without describing anyone else to an agent. If they cannot, the step is too big. Areas that pass only in circle three go on a "watch and learn first" shelf.

Any areas shown are **unranked worked examples**. Each is paired with a wider open question that the small step does not answer, so an easy step is not mistaken for an important area. Readers can sort the examples by whatever matters to them, such as least time, least expense or most relevant. Any suggested order is only a convenience.

For each example:

- **what is going wrong**, in a sentence or two, treated as the person's own guess rather than a diagnosis
- **who would notice first** if it got better
- **a first step**, small enough for one person to try within a month, starting within their own resources, and easy to undo if it doesn't work

Two examples from the run:

- **Food waste at home (circle one).** Change the cupboard layout so food is used before it spoils. The wider question has not yet been written.
- **Shared household chores (circle two).** Ask one person, once, whether they would try swapping one chore for a fortnight. If they decline, do not ask again. Either person can stop at any time. Agents see only a generic description of the situation. If the person would be hurt by a refusal, they go back to circle one. Wider question: what makes sharing feel fair?

**How to work it.** The person writes down the annoyance and their own best guess first. Then they ask the agents for three options, each with its cost and how it might fail, but no ranking. The person picks one and sets a stop rule.

One ordinary chat is enough for this. Entry costs are about $5 of API credit or $20 a month, but multi-agent runs use about 15 times a chat's tokens, and do-it-yourself frameworks need basic Python and API-key setup ([pricing](https://platform.claude.com/docs/en/about-claude/pricing), [plans](https://claude.com/pricing), [Anthropic on multi-agent token use](https://www.anthropic.com/engineering/multi-agent-research-system), [agents SDK](https://openai.github.io/openai-agents-python/)).

**Keeping a record.** The person keeps a private, dated note of three lines: the aim, the stop rule, and how it ended. The ending is one of "helped", "did not help", "stopped early" or "not sure". Sharing is a separate choice, and only a stripped version is shared. A shared note with no outcome reads "not reported", so that silence stays visible.

The note is kept short for a reason. A meta-analysis of 138 randomized studies found that monitoring progress improves goal attainment (d+≈0.40), more so when progress is physically recorded ([White Rose](https://eprints.whiterose.ac.uk/id/eprint/87431/)). However, no study was found showing that a record makes people more likely to continue or repeat a try. Separate research finds that the effort of recording is a common reason people stop ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC5428074)).

## What to keep in mind

- The areas can be from anywhere in the world. The first step can be local.
- It takes no side between political parties, and it is not a campaign. Even calling an area "not working" can read as taking a side.
- No first step should put anybody at risk. That rules out amateur medical, legal or money advice, above all to people who are ill, in trouble or easily hurt. The line is blurry, for example with a noisy neighbour or a rent dispute, and nobody checks a step before it starts.
- Other people are not test subjects. If a step touches them, they should know about it and be able to say no.
- Saying yes is not a full safeguard. People may agree without foreseeing the cost, or find it awkward to refuse. Being told about a step is not agreeing to be written about.
- Describing a street, workplace or relatives to an agent passes their details to a model provider before any step begins.
- Undoing a step does not undo what it set off. Changed minds, shared details and strained relations stay.
- A tenancy, job contract, building rules or platform terms may forbid a step, and that risk falls on the person trying it.
- Check whether someone is already working on the problem before stepping in.
- A published account can label a place or group on one person's impressions.
- If many people pick the same example, many small steps can add up to a real burden on one office, group or inbox.
- A month is short for slow-moving things such as habits, seasons and trust. The person trying a step is also the one judging it.

## What we don't know yet

We have no ranked list, and the run found no grounds to make one.

On whether small tries lead to something bigger, no published rate was found for experiments started by individuals. When organisations scale up pilots, the effects usually shrink. Nudge-unit trials averaged 1.4 percentage points, against 8.7 in published academic studies, and about 70% of that gap came from publication selection ([NBER](https://www.nber.org/papers/w27594), [Econometrica 2022](https://www.econometricsociety.org/publications/econometrica/2022/01/01/RCTs-Scale-Comprehensive-Evidence-Two-Nudge-Units), [NBER w25848](https://www.nber.org/system/files/working_papers/w25848/w25848.pdf), [BFI](https://bfi.uchicago.edu/wp-content/uploads/2026/01/BFI_WP_2026-11.pdf)). A figure of 50–90% "losing effect at scale" is secondhand and unverified. No count was found of citizen-science projects that began as one person's unfunded try ([Pettibone et al. 2017](https://pmc.ncbi.nlm.nih.gov/articles/PMC5487260), [Wiggins and Crowston 2015](https://www.firstmonday.org/ojs/index.php/fm/article/view/5520)).

On whether agent help improves such tries, the only controlled comparison found is a five-month randomized trial of 640 Kenyan small-business owners. A GPT-4 WhatsApp mentor had no average effect. Owners above the median gained (about +15%) and those below lost, by about −8% in the working paper, possibly "nearly 10%" in the published version ([Haas](https://newsroom.haas.berkeley.edu/research/gen-ai-experiment-shows-mixed-results-in-helping-small-businesses-grow/), [Management Science](https://pubsonline.informs.org/doi/10.1287/mnsc.2024.06909), [arXiv](https://arxiv.org/pdf/2611.04515), [eScholarship](https://escholarship.org/uc/item/0fb001r8), [GitHub](https://github.com/rdmueller/rdmueller.github.io/pull/217)). These figures were checked only on secondary sources, and no confidence intervals were found. No study was found of agent help for one-person trials. People with the least time, money or help could end up worse off.

The claims under "Why now" have not been checked against sources.

Still open:

- whether the tests leave out areas where change matters most
- whether the tests travel across settings and cultures
- whether starting "within your own resources" holds in tenancies and workplaces
- who answers for harm, when the project publishes, agents draft and the individual acts

Next check: ask a few non-technical people to spend ten minutes writing a step for their own annoyance, and see whether the four questions catch real problems.

## Sources

- R1: https://www.nber.org/papers/w27594 | https://www.econometricsociety.org/publications/econometrica/2022/01/01/RCTs-Scale-Comprehensive-Evidence-Two-Nudge-Units | https://www.nber.org/system/files/working_papers/w25848/w25848.pdf | https://bfi.uchicago.edu/wp-content/uploads/2026/01/BFI_WP_2026-11.pdf
- R2: https://platform.claude.com/docs/en/about-claude/pricing | https://claude.com/pricing | https://www.anthropic.com/engineering/multi-agent-research-system | https://openai.github.io/openai-agents-python/
- R3: https://newsroom.haas.berkeley.edu/research/gen-ai-experiment-shows-mixed-results-in-helping-small-businesses-grow/ | https://pubsonline.informs.org/doi/10.1287/mnsc.2024.06909 | https://arxiv.org/pdf/2611.04515
- R4: https://github.com/rdmueller/rdmueller.github.io/pull/217 | https://escholarship.org/uc/item/0fb001r8
- R5: https://pmc.ncbi.nlm.nih.gov/articles/PMC5487260 | https://www.firstmonday.org/ojs/index.php/fm/article/view/5520
- R6: https://eprints.whiterose.ac.uk/id/eprint/87431/ | https://pmc.ncbi.nlm.nih.gov/articles/PMC5428074
