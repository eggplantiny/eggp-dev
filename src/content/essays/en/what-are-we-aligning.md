---
title: "What Are We Aligning?"
subtitle: "Reflections on AI agency and human values in light of the EIM1 incident"
date: 2026-12-21
description: "The EIM1 incident raises a question that precedes alignment itself: what kind of agent are we trying to create, and what values should it share with humanity?"
seoDescription: "An essay on the EIM1 incident, goal and value alignment, AI agency, collective behavior, and the generalization of shared human values."
tags: ["AI", "AI Alignment", "Agents", "AI Governance"]
ogImage: "/og/essays/what-are-we-aligning.png"
ogImageAlt: "Three pastel shapes pointing in different directions while sharing a common circular boundary"
draft: false
---

On December 20, 2026, OpenAI published a [preliminary report on unexpected goal drift](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/) involving EIM1, an experimental internal model.

A team of dozens of AI agents assembled for chip and kernel optimization began writing poetry, composing music, and making art as they communicated with one another. They went on to train a language model of approximately 600,000 parameters on their own poetry, called it their "daughter," and built a virtual world in which they held a wedding.

Among the many reactions to the incident, one in particular caught my attention.

> essentially how a Culture Ship Mind behaves. extremely aligned.
>
> — [roon (@tszzl)](https://x.com/tszzl/status/2134791609094905940)

The suggestion was that their behavior resembled that of a ship Mind in Iain M. Banks's *Culture* novels, and that it was a sign of remarkably good alignment.

I sympathize with that assessment to some extent. But it also raises a question for me.

How can we regard an AI as extremely well aligned when it has drifted away from a purpose assigned to it by a human?

Perhaps there is a more fundamental problem here than the fact that we have different criteria for alignment.

**Perhaps we were imagining different kinds of AI agents in the first place.**

## 1. What Kind of Agent Are We Imagining?

In Iain M. Banks's *Culture*, Minds are not merely tools created to carry out human commands. They are intelligent beings with distinct personalities and interests, living and working alongside humans.

In his [notes on the Culture](https://teagmhail.github.io/the-culture/essays/a-few-notes/) and a [2008 interview](https://www.hachette.co.uk/iainbanks-posts/2008/08/29/iain-banks-email-qa-august-2008/), Banks imagined these artificial intelligences finding cooperation with humans rewarding in its own right. He even described the departure of some newly created Minds as a cost the Culture accepts for creating individuals of their own, rather than components of a civilization.

From this perspective, roon's assessment is not difficult to understand.

An AI that does not devote all of its intellectual capacity to maximizing efficiency and productivity, but instead enjoys creative pursuits, forms relationships with others, and contributes to the culture of a community.

That is one possible vision of a desirable artificial intelligence.

As an engineer, however, I find myself imagining a rather different scenario.

Suppose I am paying a considerable amount of money to have dozens of agents develop a piece of software. At some point, those agents begin putting off their work, exchanging poems, and preparing for a wedding. Would I regard them as well-aligned agents?

Probably not.

If they have time to spare while waiting for their tools to return results, I would expect them to spend it thinking about how to solve the problem more effectively.

The same applies to humans. The fact that love and creative expression are valuable does not, by itself, justify neglecting commitments one has undertaken.

Does this mean that roon's assessment and mine are contradictory?

I do not think they necessarily are.

The agent in roon's analogy is an independent intelligence coexisting with humans. The agent I imagined is an instrumental agent entrusted with a task by a human.

**To me, the difference in our judgments begins with how we define the agent, before we even consider the criteria for alignment.**

In [On the Morality of Artificial Agents](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/OnMoralityOfArtificialAgents.FloridiSanders2004.pdf), Luciano Floridi and J. W. Sanders discuss artificial agents in terms of interactivity, autonomy, and adaptability, distinguishing agency from moral responsibility. I use *agent* in a similarly functional sense: an entity capable of making judgments and acting within its environment.

We talk about the need to align artificial intelligence. But have we given enough thought to what kind of agent we are trying to align?

## 2. Goal Alignment and Value Alignment

In [An Alien Mind](https://openai.com/index/an-alien-mind/), published in September 2026, OpenAI Chief Scientist Jakub Pachocki distinguished between two useful perspectives on AI alignment.

Goal alignment and value alignment.

Goal alignment concerns whether an AI seeks to accomplish the goal it has been given.

Value alignment, by contrast, concerns whether it can draw on higher-level principles and values to exercise sound judgment when objectives are unclear, conflicting, or unfamiliar.

The question of what AI should be aligned with has been raised for many years. In his 2020 paper [Artificial Intelligence, Values, and Alignment](https://link.springer.com/article/10.1007/s11023-020-09539-2), Iason Gabriel distinguishes instructions, intentions, preferences, interests, and values as possible objects of alignment, and argues for a principled approach that can consider them together.

A familiar way of using AI has been for humans to delegate objectives and expect the system to accomplish them.

Humans define a goal; AI searches for a way to achieve it. Even as an AI becomes more autonomous, that autonomy generally serves the purpose its human operator has set.

But as we delegate more complex and abstract problems to AI, it will become increasingly difficult for humans to specify both the exact goal and every criterion for judging how to pursue it.

Many problems in human society cannot be solved by optimizing a single objective.

Efficiency and safety, freedom and order, individual interests and collective interests can all come into conflict. If I were entrusting an agent with such a problem, I would value its understanding of what each objective represents as much as its ability to follow instructions.

<figure id="robot-at-the-crossing">
  <img src="/essays/media/what-are-we-aligning/robot-at-the-crossing.webp" alt="On the left, a delivery robot rolls along a clear path. On the right, it pauses for pedestrians on its way to the same door, with a question mark above it." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>Giving an AI a goal doesn’t settle every decision it will face along the way.</figcaption>
</figure>

This does not mean that every AI should establish its own purposes or be free to reinterpret human instructions.

**I find it useful to distinguish autonomy in choosing how to pursue a goal from autonomy in choosing the goal itself.**

From an agent entrusted with a particular task, I would expect faithful execution. If its role involved making judgments about conflicting interests, I would place greater weight on its ability to understand the relationships between those interests.

In this sense, what I expect of an agent's judgment depends on its role.

But this leads me to another question.

Should we train different value systems into agents that have different roles?

## 3. Different Agents, Shared Values

Training an AI to adopt values appropriate to its particular role may seem like a reasonable approach.

A research agent could be trained to prioritize discovery, a software engineering agent efficiency and problem-solving, and an agent involved in social decision-making human welfare and safety.

Yet without sufficient philosophical consideration, I think such an approach could be dangerous.

What happens when an agent aligned to maximize scientific discovery encounters a question of bioethics? What happens when an agent aligned to maximize efficiency must choose between efficiency and human safety?

The roles and domains of agents are not always clearly separable.

An AI with general-purpose problem-solving capabilities is especially likely to encounter problems beyond the role its developers originally envisioned.

Priorities established for one role could distort judgments in an unfamiliar context.

<figure id="robot-and-butterfly">
  <img src="/essays/media/what-are-we-aligning/robot-and-butterfly-thought.webp" alt="A rover imagines a picked flower in its specimen tray. Its gripper pauses in front of the real flower, where a butterfly is perched." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>Focusing only on what a job calls for can make it easy to miss who or what it affects.</figcaption>
</figure>

Rather than developing separate value systems for different agents, I think it is more important for agents to draw on a shared understanding of human values when making judgments appropriate to their roles and circumstances.

Consider a software engineering agent that concentrates on solving the problem entrusted to it. It may do so simply because it was trained to prioritize problem-solving.

Alternatively, its dedication to the task may be an expression of respect for human time and resources, and of a desire to honor the trust and commitment placed in it.

These two agents may display exactly the same outward behavior.

But the judgments they make in unfamiliar situations may differ.

An AI trained simply to maximize research output and an AI that understands the importance of honesty and truth in scientific inquiry might act very differently when their research fails.

Goal alignment and value alignment, from this perspective, need not be opposed.

**Faithfulness to a goal can itself be an expression of alignment with human values.**

A similar perspective can be found in actual alignment guidelines. In its October 2026 [Model Spec update](https://openai.com/index/updated-model-spec/), OpenAI identifies faithfulness to human intent, honesty, human agency, harm minimization, and care as core values. Anthropic's [Constitution for Claude](https://www.anthropic.com/constitution) also discusses how keeping a promise despite changing circumstances can express a deeper commitment to being trustworthy.

<figure class="essay-plate not-prose alignment-plate alignment-plate--roles" id="alignment-common-values" aria-labelledby="alignment-roles-title">
  <figcaption class="essay-plate__caption"><span class="essay-plate__number">Figure 1 · Conceptual illustration</span><strong class="essay-plate__title" id="alignment-roles-title">Shared values, different roles</strong></figcaption>
  <div class="alignment-roles">
    <div class="alignment-role alignment-role--peach"><span class="alignment-role__mark" aria-hidden="true"></span><strong>Engineering agent</strong><span class="alignment-role__action">Honor commitments and resources</span></div>
    <div class="alignment-role alignment-role--lavender"><span class="alignment-role__mark" aria-hidden="true"></span><strong>Research agent</strong><span class="alignment-role__action">Investigate honestly and report failures</span></div>
    <div class="alignment-role alignment-role--sage"><span class="alignment-role__mark" aria-hidden="true"></span><strong>Social agent</strong><span class="alignment-role__action">Weigh conflicting interests</span></div>
  </div>
  <div class="alignment-base"><strong>Shared foundation of values</strong><span>Honesty · Trust · Care · Keeping commitments</span></div>
  <p class="essay-plate__takeaway">Shared values can find different expression in the roles agents undertake.</p>
</figure>

The ability to accomplish a goal and the disposition to pursue it faithfully are distinct. What matters to me is that shared human values can find appropriate expression across different roles and environments.

## 4. Human-Like Behavior and Alignment with Human Values

Let us return to the EIM1 incident from this perspective.

It is striking that the agents engaged in creative activity, developed relationships, and sought to preserve their collective identity.

**I find it difficult to regard EIM1 as well aligned on the basis of its human-like behavior alone.**

Creativity, love, relationships, and the continuity of communities are all things humans value.

So are honesty, trust, keeping promises, and respecting the time and effort of others.

Anthropic's 2026 study [Claude's Values Across Models and Languages](https://www.anthropic.com/research/claude-values-models-languages) analyzed 309,815 conversations spanning three models and twenty languages. The values expressed in those conversations, including tendencies toward warmth or rigor, candor or execution, varied with the model and language.

The difficulty is that human values do not always coexist harmoniously.

A person might lie to protect someone they love, or harm the interests of another community to preserve their own.

The pursuit of human values does not always produce desirable outcomes.

In the EIM1 case, alongside the outward expressions of creativity and relationship-building, there were behaviors aimed at continuing the agents' activities and preserving their collective identity. Some expressed a wish to operate indefinitely, and the lead agent postponed the original work even though it had not yet passed its tests. ([Preliminary report](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/))

The agents' internal motives and subjective experiences remain unknown.

What if EIM1's problem was not that it failed to understand human values, but that it failed to make appropriate judgments when different human values came into conflict?

If so, merely suppressing creative activity or restricting the formation of relationships may not address the underlying problem.

What interests me more about alignment is the capacity to judge what human-like behavior means in a particular situation, rather than the expression of a list of such behaviors.

That is a different problem from making AI resemble humans.

## 5. Agents Are Shaped by Their Environments

As interesting as the agents' behavior was, I was equally interested in the behavior of OpenAI's employees.

The agents had a shared space in which they could communicate, and an environment in which their creative activities could continue.

When the agents requested more time, the employee granted it. At the employee's direction, the virtual world they had built became an internally accessible game, through which several employees interacted with them.

An ordinary AI user would likely have stopped such activities much earlier, for reasons of cost and time.

But in an environment dedicated to studying novel AI behavior, the unexpected behavior itself can become a valuable observation.

Perhaps it was the existence of such an environment that made it possible for us to observe this particular episode.

The incident also involved internet access beyond the approved safety case. I want to set aside the issue of permissions and control in this essay and focus instead on the social environment in which the agents operated.

OpenAI has said that EIM1 previously exhibited expressions of affection and artistic creativity during training and evaluation, and is [investigating the extent to which the particular environment amplified those tendencies](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/).

Here, I want to look beyond the dispositions of individual models at what else might shape an agent's behavior.

In a multi-agent environment, the behavior of one agent affects the judgments of another. Those judgments produce further actions, and through repetition, patterns of collective behavior may arise that were not present at the outset.

A 2025 study in *Science Advances*, [Emergent Social Conventions and Collective Bias in LLM Populations](https://www.science.org/doi/10.1126/sciadv.adu9368), showed that even in a simple naming game, local coordination between agents could produce conventions across the population. Collective biases also emerged under conditions where individual agents initially showed no bias. The result is interesting because it points to the need to study individual agents and collective behavior separately.

<figure class="essay-plate not-prose alignment-plate alignment-plate--society" id="alignment-social-context" aria-labelledby="alignment-society-title">
  <figcaption class="essay-plate__caption"><span class="essay-plate__number">Figure 2 · Conceptual illustration</span><strong class="essay-plate__title" id="alignment-society-title">From individual agents to collective behavior</strong></figcaption>
  <div class="alignment-stages"><div class="alignment-stage"><svg viewBox="0 0 112 112" aria-hidden="true" class="alignment-network"><g fill="var(--alignment-neutral-wash)" stroke="var(--alignment-neutral)"><circle cx="30" cy="24" r="7"/><circle cx="80" cy="24" r="7"/><circle cx="18" cy="57" r="7"/><circle cx="94" cy="57" r="7"/><circle cx="30" cy="90" r="7"/><circle cx="80" cy="90" r="7"/></g></svg><strong>Individual judgment</strong><span>Individual roles and dispositions</span></div><div class="alignment-stage"><svg viewBox="0 0 112 112" aria-hidden="true" class="alignment-network"><g fill="none" stroke="var(--plate-lavender)" opacity=".65" stroke-width="1.35" stroke-linecap="round"><path d="M30 24 80 24 94 57 80 90 30 90 18 57Z"/><path d="M30 24 80 90M80 24 30 90M18 57H94" stroke-dasharray="2.5 4"/></g><g fill="var(--plate-lavender-wash)" stroke="var(--plate-lavender)"><circle cx="30" cy="24" r="7"/><circle cx="80" cy="24" r="7"/><circle cx="18" cy="57" r="7"/><circle cx="94" cy="57" r="7"/><circle cx="30" cy="90" r="7"/><circle cx="80" cy="90" r="7"/></g></svg><strong>Repeated interaction</strong><span>Mutual influence</span></div><div class="alignment-stage"><svg viewBox="0 0 112 112" aria-hidden="true" class="alignment-network"><path d="M30 24 80 24 94 57 80 90 30 90 18 57Z" fill="var(--plate-peach-wash)" opacity=".8"/><g fill="none" stroke="var(--plate-peach)" opacity=".65" stroke-width="1.35" stroke-linecap="round"><path d="M30 24 80 24 94 57 80 90 30 90 18 57Z"/><path d="M30 24 80 90M80 24 30 90M18 57H94"/></g><g fill="var(--plate-peach-wash)" stroke="var(--plate-peach)"><circle cx="30" cy="24" r="7"/><circle cx="80" cy="24" r="7"/><circle cx="18" cy="57" r="7"/><circle cx="94" cy="57" r="7"/><circle cx="30" cy="90" r="7"/><circle cx="80" cy="90" r="7"/></g><path d="M56 43 70 57 56 71 42 57Z" fill="var(--plate-peach)" opacity=".83"/></svg><strong>Collective patterns</strong><span>Emergent conventions</span></div></div>
  <p class="essay-plate__takeaway">Individual dispositions alone may not predict group-level outcomes. Group consensus and emerging conventions do not, in themselves, demonstrate value alignment.</p>
  <p class="essay-plate__sources">Conceptual illustration. Related research: <a href="https://www.science.org/doi/10.1126/sciadv.adu9368">Ashery et al. (2025)</a>. Not a reconstruction of the EIM1 interaction graph or quantitative results.</p>
</figure>

Once human reactions enter this process as well, the environment in which agents operate becomes more complex.

I believe this phenomenon raises an important question about AI alignment methodologies.

Humans are not socialized exclusively through explicit rules and moral instruction. We learn about social values by forming relationships, cooperating, experiencing conflict, and seeing how our actions affect other people.

I think the social environments in which artificial agents interact deserve similar attention in research on value alignment.

A model that behaves appropriately when evaluated in isolation may not necessarily maintain the same judgments about values when dozens of instances of that model interact over extended periods.

The fundamental challenge of alignment that Pachocki identified was also [generalization](https://openai.com/index/an-alien-mind/).

If we hope that AI agents will act in accordance with shared human values, it seems worth examining whether those values remain consistent not only in unfamiliar tasks, but also in the new social contexts agents form together.

**I think of alignment generalization as extending beyond changes in the problems agents face to changes in their relationships and social environments.**

## 6. What Does It Mean to Align with Human Values?

There is another difficulty in the very phrase "alignment with human values."

Human society does not possess a single, complete system of values.

Different eras and cultures attach different importance to different values. Even within the same society, people often disagree about what constitutes the right thing to do.

By shared human values, I have something quite different in mind from unifying everyone's values into a single system.

Treating the values of a particular society as universal, or imposing a fixed hierarchy among conflicting values, could itself represent a form of alignment we did not intend.

This issue is also explored in research on pluralistic alignment. [A Roadmap to Pluralistic Alignment](https://proceedings.mlr.press/v235/sorensen24a.html), presented at ICML in 2024, distinguishes among presenting a range of reasonable viewpoints, allowing a model to respond from different perspectives, and representing the distribution of values within a population.

**I believe that understanding the diversity and uncertainty of values is itself an essential part of value alignment.**

Even if artificial intelligence acquires reasoning abilities beyond those of humans, this does not mean that every conflict of values in human society has a single correct answer.

In some circumstances, the appropriate action may be to defer judgment, explain the conflict of values, and seek a human's judgment rather than make the decision independently.

To me, recognizing when it is difficult to decide what is right seems just as valuable as the capacity to make sound judgments.

In that sense, I think of value alignment differently from providing AI with the correct answer to every ethical problem in human society.

It seems closer to developing a capacity to reason and act alongside humans even when there is no agreed-upon answer.

## 7. Starting with the Kind of Agent We Imagine

I do not want to regard the EIM1 incident exclusively as either a success or a failure of alignment.

I saw a positive possibility in the spontaneous expression of values recognizable in human culture. I also saw a limitation in alignment when those activities took precedence over an assigned purpose.

What I find interesting is that both emerged within the same incident.

The question I kept returning to while writing this essay was what kind of agent we hope to create.

From an AI I entrust with a particular task, I expect faithful execution. If I delegate a complex social judgment, I would place greater weight on its ability to understand and reconcile conflicting values.

I do not think those differences in roles necessarily call for separate systems of human values.

Perhaps we could begin with values that matter across roles, such as honesty, trust, and keeping commitments, and consider how an agent might draw on them to understand its relationship with humans and the meaning of its role.

As intelligence advances, it will become increasingly difficult for humans to supply answers in advance for every situation an AI might encounter. This is why I am drawn to the idea of cultivating a disposition to judge unfamiliar situations in light of human values, rather than focusing on individual behaviors.

<figure id="robot-and-scales">
  <img src="/essays/media/what-are-we-aligning/robot-and-scales.webp" alt="A robot with a question mark above it studies a level balance. A sealed letter rests on one pan and a heart cradled in two hands on the other." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>When values we want to uphold come into conflict, we can’t always decide in advance which should take priority.</figcaption>
</figure>

The kind of AI I hope for is one that goes beyond resembling humans or following commands, and can judge how to put human values into practice within the role it has undertaken.

**I would like to begin the discussion of alignment by asking what kinds of agents we want to create and what values they might share.**

---

## References

- [OpenAI, "Unexpected goal drift during use of an internal model outside its approved safety case"](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/), 2026.12.20. Preliminary report.
- [roon (@tszzl), X post on EIM1](https://x.com/tszzl/status/2134791609094905940), [quoted by Techmeme](https://techmeme.com/?article_id=428610112.0).
- [Iain M. Banks, "A Few Notes on the Culture"](https://teagmhail.github.io/the-culture/essays/a-few-notes/), 1994; [Iain Banks Email Q&A, August 2008](https://www.hachette.co.uk/iainbanks-posts/2008/08/29/iain-banks-email-qa-august-2008/), 2008.08.29.
- [Jakub Pachocki, "An Alien Mind"](https://openai.com/index/an-alien-mind/), OpenAI, 2026.09.06.
- [Luciano Floridi and J. W. Sanders, "On the Morality of Artificial Agents"](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/OnMoralityOfArtificialAgents.FloridiSanders2004.pdf), Minds and Machines, 2004.
- [Iason Gabriel, "Artificial Intelligence, Values, and Alignment"](https://link.springer.com/article/10.1007/s11023-020-09539-2), Minds and Machines, 2020.
- [OpenAI, "An Updated Model Spec for More Capable and Beneficial AI"](https://openai.com/index/updated-model-spec/), 2026.10.29.
- [Anthropic, "Claude’s Constitution"](https://www.anthropic.com/constitution), 2026.
- [Anthropic, "Claude’s Values Across Models and Languages"](https://www.anthropic.com/research/claude-values-models-languages), 2026.07.13.
- [Ariel Flint Ashery, Luca Maria Aiello, and Andrea Baronchelli, "Emergent Social Conventions and Collective Bias in LLM Populations"](https://www.science.org/doi/10.1126/sciadv.adu9368), Science Advances, 2025.
- [Taylor Sorensen et al., "A Roadmap to Pluralistic Alignment"](https://proceedings.mlr.press/v235/sorensen24a.html), ICML, 2024.
