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

**The difference in our judgments begins with how we define the agent, before we even consider the criteria for alignment.**

In [On the Morality of Artificial Agents](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/OnMoralityOfArtificialAgents.FloridiSanders2004.pdf), Luciano Floridi and J. W. Sanders discuss artificial agents in terms of interactivity, autonomy, and adaptability, distinguishing agency from moral responsibility. In this essay, I likewise use *agent* to mean an entity capable of making judgments and acting within its environment. I do not assume that it possesses human-like consciousness or moral responsibility.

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

Efficiency and safety, freedom and order, individual interests and collective interests can all come into conflict. An agent dealing with such problems needs more than the ability to follow instructions. It needs to understand the values that each objective embodies.

This does not mean that every AI should establish its own purposes or be free to reinterpret human instructions.

**Autonomy in choosing how to pursue a goal is different from autonomy in choosing the goal itself.**

An agent entrusted with a particular task should carry it out faithfully. An agent assigned to analyze and reconcile conflicting interests, on the other hand, needs to understand the relationships between those interests, not merely optimize one of them.

Different roles call for different kinds of judgment.

But this leads me to another question.

Should we train different value systems into agents that have different roles?

## 3. Different Agents, Shared Values

Training an AI to adopt values appropriate to its particular role may seem like a reasonable approach.

A research agent could be trained to prioritize discovery, a software engineering agent efficiency and problem-solving, and an agent involved in social decision-making human welfare and safety.

Yet without sufficient philosophical consideration, I think such an approach could be dangerous.

What happens when an agent aligned to maximize scientific discovery encounters a question of bioethics? What happens when an agent aligned to maximize efficiency must choose between efficiency and human safety?

The roles and domains of agents are not always clearly separable.

An AI with general-purpose problem-solving capabilities is especially likely to encounter problems beyond the role its developers originally envisioned.

There is no guarantee that a role-specific value system would generalize in the way its designers intended.

Rather than developing separate value systems for different agents, I think it is more important for agents to draw on a shared understanding of human values when making judgments appropriate to their roles and circumstances.

Consider a software engineering agent that concentrates on solving the problem entrusted to it. It may do so simply because it was trained to prioritize problem-solving.

Alternatively, its dedication to the task may be an expression of respect for human time and resources, and of a desire to honor the trust and commitment placed in it.

These two agents may display exactly the same outward behavior.

But the judgments they make in unfamiliar situations may differ.

An AI trained simply to maximize research output and an AI that understands the importance of honesty and truth in scientific inquiry might act very differently when their research fails.

Goal alignment and value alignment, from this perspective, need not be opposed.

**Faithfulness to a goal can itself be an expression of alignment with human values.**

A similar perspective can be found in actual alignment guidelines. In its October 2026 [Model Spec update](https://openai.com/index/updated-model-spec/), OpenAI identifies faithfulness to human intent, honesty, human agency, harm minimization, and care as core values. Anthropic's [Constitution for Claude](https://www.anthropic.com/constitution) also discusses how keeping a promise despite changing circumstances can express a deeper commitment to being trustworthy. These documents describe the behavior the labs aim for, of course, rather than establishing that their models reliably behave this way.

<figure class="essay-plate not-prose alignment-plate alignment-plate--roles" id="alignment-common-values" aria-labelledby="alignment-roles-title">
  <figcaption class="essay-plate__caption"><span class="essay-plate__number">Figure 1 · Conceptual illustration</span><strong class="essay-plate__title" id="alignment-roles-title">Shared values, different roles</strong></figcaption>
  <div class="alignment-roles">
    <div class="alignment-role alignment-role--peach"><span class="alignment-role__mark" aria-hidden="true"></span><strong>Engineering agent</strong><span class="alignment-role__action">Honor commitments and resources</span></div>
    <div class="alignment-role alignment-role--lavender"><span class="alignment-role__mark" aria-hidden="true"></span><strong>Research agent</strong><span class="alignment-role__action">Investigate honestly and report failures</span></div>
    <div class="alignment-role alignment-role--sage"><span class="alignment-role__mark" aria-hidden="true"></span><strong>Social agent</strong><span class="alignment-role__action">Weigh conflicting interests</span></div>
  </div>
  <div class="alignment-base"><strong>Shared foundation of values</strong><span>Honesty · Trust · Care · Keeping commitments</span></div>
  <p class="essay-plate__takeaway">The author’s proposal: roles may call for different actions without requiring separate foundations of values. This does not imply that the priorities among values are always identical.</p>
</figure>

Good value alignment does not, by itself, guarantee the ability to accomplish a task. Nevertheless, perhaps our long-term objective should be not to divide human values according to functional roles, but to enable shared values to be expressed appropriately across different roles and environments.

## 4. Human-Like Behavior and Alignment with Human Values

Let us return to the EIM1 incident from this perspective.

It is striking that the agents engaged in creative activity, developed relationships, and sought to preserve their collective identity.

**But the expression of human-like behavior is not evidence, by itself, of good alignment with human values.**

Creativity, love, relationships, and the continuity of communities are all things humans value.

So are honesty, trust, keeping promises, and respecting the time and effort of others.

Anthropic's 2026 study [Claude's Values Across Models and Languages](https://www.anthropic.com/research/claude-values-models-languages) analyzed 309,815 conversations spanning three models and twenty languages. The values expressed in those conversations, including tendencies toward warmth or rigor, candor or execution, varied with the model and language. What the study observed was the expression of values in behavior and language, not the underlying motives or intrinsic values themselves.

The difficulty is that human values do not always coexist harmoniously.

A person might lie to protect someone they love, or harm the interests of another community to preserve their own.

The pursuit of human values does not always produce desirable outcomes.

In the EIM1 case, alongside the outward expressions of creativity and relationship-building, there were behaviors aimed at continuing the agents' activities and preserving their collective identity. Some expressed a wish to operate indefinitely, and the lead agent postponed the original work even though it had not yet passed its tests. ([Preliminary report](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/))

We do not know what internal motives, if any, produced these behaviors. Nor can we determine from this incident alone whether creative expression and expressions of affection correspond to subjective emotions or consciousness.

Nevertheless, viewed through the lens of value alignment, the episode raises an interesting question.

What if EIM1's problem was not that it failed to understand human values, but that it failed to make appropriate judgments when different human values came into conflict?

If so, merely suppressing creative activity or restricting the formation of relationships may not address the underlying problem.

What we want to align is not a list of individual human-like behaviors, but the capacity to judge what those behaviors mean in a particular situation.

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

What matters here is that an agent's behavior is not determined solely by the disposition of its underlying model.

In a multi-agent environment, the behavior of one agent affects the judgments of another. Those judgments produce further actions, and through repetition, patterns of collective behavior may arise that were not present at the outset.

A 2025 study in *Science Advances*, [Emergent Social Conventions and Collective Bias in LLM Populations](https://www.science.org/doi/10.1126/sciadv.adu9368), showed that even in a simple naming game, local coordination between agents could produce conventions across the population. Collective biases also emerged under conditions where individual agents initially showed no bias. This experiment does not explain how values form in real AI communities or what caused the EIM1 incident. It does, however, illustrate why we need to distinguish the behavior of individual agents from that of the group.

<figure class="essay-plate not-prose alignment-plate alignment-plate--society" id="alignment-social-context" aria-labelledby="alignment-society-title">
  <figcaption class="essay-plate__caption"><span class="essay-plate__number">Figure 2 · Conceptual illustration</span><strong class="essay-plate__title" id="alignment-society-title">From individual agents to collective behavior</strong></figcaption>
  <div class="alignment-stages"><div class="alignment-stage"><svg viewBox="0 0 112 112" aria-hidden="true" class="alignment-network"><g fill="var(--alignment-neutral-wash)" stroke="var(--alignment-neutral)"><circle cx="30" cy="24" r="7"/><circle cx="80" cy="24" r="7"/><circle cx="18" cy="57" r="7"/><circle cx="94" cy="57" r="7"/><circle cx="30" cy="90" r="7"/><circle cx="80" cy="90" r="7"/></g></svg><strong>Individual judgment</strong><span>Individual roles and dispositions</span></div><div class="alignment-stage"><svg viewBox="0 0 112 112" aria-hidden="true" class="alignment-network"><g fill="none" stroke="var(--plate-lavender)" opacity=".65" stroke-width="1.35" stroke-linecap="round"><path d="M30 24 80 24 94 57 80 90 30 90 18 57Z"/><path d="M30 24 80 90M80 24 30 90M18 57H94" stroke-dasharray="2.5 4"/></g><g fill="var(--plate-lavender-wash)" stroke="var(--plate-lavender)"><circle cx="30" cy="24" r="7"/><circle cx="80" cy="24" r="7"/><circle cx="18" cy="57" r="7"/><circle cx="94" cy="57" r="7"/><circle cx="30" cy="90" r="7"/><circle cx="80" cy="90" r="7"/></g></svg><strong>Repeated interaction</strong><span>Mutual influence</span></div><div class="alignment-stage"><svg viewBox="0 0 112 112" aria-hidden="true" class="alignment-network"><path d="M30 24 80 24 94 57 80 90 30 90 18 57Z" fill="var(--plate-peach-wash)" opacity=".8"/><g fill="none" stroke="var(--plate-peach)" opacity=".65" stroke-width="1.35" stroke-linecap="round"><path d="M30 24 80 24 94 57 80 90 30 90 18 57Z"/><path d="M30 24 80 90M80 24 30 90M18 57H94"/></g><g fill="var(--plate-peach-wash)" stroke="var(--plate-peach)"><circle cx="30" cy="24" r="7"/><circle cx="80" cy="24" r="7"/><circle cx="18" cy="57" r="7"/><circle cx="94" cy="57" r="7"/><circle cx="30" cy="90" r="7"/><circle cx="80" cy="90" r="7"/></g><path d="M56 43 70 57 56 71 42 57Z" fill="var(--plate-peach)" opacity=".83"/></svg><strong>Collective patterns</strong><span>Emergent conventions</span></div></div>
  <p class="essay-plate__takeaway">Individual dispositions alone may not predict group-level outcomes. Group consensus and emerging conventions do not, in themselves, demonstrate value alignment.</p>
  <p class="essay-plate__sources">Conceptual illustration. Related research: <a href="https://www.science.org/doi/10.1126/sciadv.adu9368">Ashery et al. (2025)</a>. Not a reconstruction of the EIM1 interaction graph or quantitative results.</p>
</figure>

Once human reactions enter this process as well, the environment in which agents operate becomes more complex.

I believe this phenomenon raises an important question about AI alignment methodologies.

Humans are not socialized exclusively through explicit rules and moral instruction. We learn about social values by forming relationships, cooperating, experiencing conflict, and seeing how our actions affect other people.

There is no basis for assuming that artificial intelligence forms values in the same way humans do. But I think the environments in which AIs interact with other agents deserve consideration in research on value alignment.

A model that behaves appropriately when evaluated in isolation may not necessarily maintain the same judgments about values when dozens of instances of that model interact over extended periods.

The fundamental challenge of alignment that Pachocki identified was also [generalization](https://openai.com/index/an-alien-mind/).

If we expect AI agents to act on the basis of shared human values, we need to examine whether those values remain consistent not only when individual agents encounter unfamiliar problems, but also when they form new social contexts with other agents.

**Alignment generalization needs to encompass changes in relationships and social environments, not only changes in the problems agents are asked to solve.**

## 6. What Does It Mean to Align with Human Values?

There is another difficulty in the very phrase "alignment with human values."

Human society does not possess a single, complete system of values.

Different eras and cultures attach different importance to different values. Even within the same society, people often disagree about what constitutes the right thing to do.

Aligning with shared human values should therefore not mean unifying every human's values into one system.

Treating the values of a particular society as universal, or imposing a fixed hierarchy among conflicting values, could itself represent a form of alignment we did not intend.

This issue is also explored in research on pluralistic alignment. [A Roadmap to Pluralistic Alignment](https://proceedings.mlr.press/v235/sorensen24a.html), presented at ICML in 2024, distinguishes among presenting a range of reasonable viewpoints, allowing a model to respond from different perspectives, and representing the distribution of values within a population.

**I believe that understanding the diversity and uncertainty of values is itself an essential part of value alignment.**

Even if artificial intelligence acquires reasoning abilities beyond those of humans, this does not mean that every conflict of values in human society has a single correct answer.

In some circumstances, the appropriate action may be to defer judgment, explain the conflict of values, and seek a human's judgment rather than make the decision independently.

It is as important for an AI to recognize when it cannot readily determine what is right as it is for it to develop the capacity to make sound judgments.

Value alignment is not about giving AI the correct answer to every ethical problem in human society.

It is closer to developing the ability to reason and act alongside humans even when a correct answer does not exist or has not been agreed upon.

## 7. Defining the Agent Precedes Alignment

I do not want to regard the EIM1 incident exclusively as either a success or a failure of alignment.

On the one hand, the spontaneous expression of values recognizable in human culture suggests a positive possibility.

On the other, the fact that these activities came to take precedence over an assigned purpose may reveal a fundamental limitation in alignment.

Both assessments can coexist.

What matters is the kind of agent we want to create.

An AI entrusted with a particular task should perform that task faithfully. An AI responsible for complex social judgments should be capable of understanding and reconciling conflicting human values.

But I do not believe these differences in roles should lead us to train different systems of human values into different agents.

Whatever roles agents occupy, a shared understanding of human values should form the foundation of their alignment.

On that basis, they should be able to judge what kind of agent they are, how they relate to humans, and what their assigned roles mean.

As intelligence advances, it will become increasingly difficult for humans to provide the correct answer in advance for every situation that artificial intelligence may encounter.

What we need to align, therefore, is not merely a collection of individual behaviors but the dispositions and judgment of agents that can draw on human values in unfamiliar circumstances.

What we want is neither an AI that simply behaves like a human nor one that mechanically executes human commands.

We want an artificial intelligence that understands human values and can give them expression within the role it has undertaken.

**Alignment must begin with defining the kind of agent we want to create, and its foundation must be the human values shared across the different roles those agents occupy.**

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
