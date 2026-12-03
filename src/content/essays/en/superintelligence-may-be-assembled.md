---
title: "Superintelligence May Be Assembled, Not Born"
subtitle: "Superintelligence may come from organizing the intelligence we already have, rather than training a bigger model."
date: 2026-12-03
description: "Superintelligence may emerge from a system that organizes existing intelligence, tools, verifiers, and specialized models rather than from a single larger model."
seoDescription: "The Lean verification of the Riemann hypothesis, elastic intelligence, and on-demand specialization suggest a different way to think about superintelligence."
tags: ["AI", "Superintelligence", "Agents", "AI Governance"]
ogImage: "/og/essays/superintelligence-may-be-assembled.png"
ogImageAlt: "Pastel pieces gathering around a small lavender center to form a larger structure"
draft: false
---

## What Exactly Are We Trying to Prevent?

In recent weeks, frontier AI labs and policy researchers have published a series of proposals aimed at slowing the development of artificial intelligence.

OpenAI's Chief Scientist, Jakub Pachocki, has proposed [common limits on model development](https://openai.com/index/perplexity-and-intelligence/) using metrics such as pre-training perplexity.

On November 30, Anthropic's Dario Amodei announced [an experiment in delaying research use](https://darioamodei.com/post/we-must-pace-the-frontier-part-2) under which newly trained models that advance the frontier would not be used for further capabilities research for 14 days after training. For legislation, he proposed a waiting period of 60 to 90 days.

The AI Futures Project has also proposed [limiting the compute allocated to AI capabilities research](https://blog.aifutures.org/p/pacing-ai-via-compute-reallocation).

Reading these proposals led me to a more fundamental question.

Do we understand what general intelligence and superintelligence actually are well enough to prevent their emergence?

Much of the current discussion focuses on a particular trajectory: increasingly capable models emerge, those models help develop even more capable models, and this process eventually produces superintelligence.

This is certainly a plausible path. But I do not believe superintelligence necessarily has to emerge in this way.

I suspect that we may already possess the level of intelligence necessary to construct it.

## Is a Mountain Goat Intelligent?

We tend to regard the ability to solve complex mathematical problems, discover celestial objects, and explain the laws of nature as evidence of intelligence.

But I see these abilities as products of intelligence rather than intelligence itself.

Consider a mountain goat navigating a steep cliff.

It cannot explain Newtonian mechanics or calculate coefficients of friction. Yet it can traverse terrain that humans can barely access, adjusting its balance, selecting footholds, and coordinating its movements with the surrounding environment.

A human can mathematically describe these movements without being able to perform them.

Of course, the goat's abilities are not entirely acquired through individual learning. Its anatomy, nervous system, and innate behavioral tendencies are also products of evolution.

Nevertheless, what fascinates me about biological intelligence is its capacity to interact with the world in this way: to experience an environment, learn how to act within it, remember those experiences, communicate with other individuals, and adapt its behavior accordingly.

In his 2019 paper [On the Measure of Intelligence](https://arxiv.org/abs/1911.01547), François Chollet proposed understanding intelligence in terms of the efficiency with which new skills are acquired, rather than the absolute level of skills already possessed.

I find this distinction particularly important.

The essence of general intelligence may lie less in what an entity already knows than in what it can learn when confronted with an unfamiliar world.

If so, do today's enormous language models really represent the final form of general intelligence?

## General Intelligence May Be Smaller Than We Imagine

Does an intelligence attempting to solve a mathematical problem necessarily need to know the name of a bird native to Madagascar or the historical significance of Admiral Yi Sun-sin?

What seems more important is its ability to determine what knowledge it needs, acquire that knowledge, understand it, and put it to use.

Of course, we do not know whether knowledge and intelligence can be cleanly separated. Learning across many domains may contribute to the formation of abstract representations that support generalization. Apparently unrelated pieces of knowledge can also produce unexpected insights when combined.

Return to the mountain goat. If it possesses some internal representation of the relationship between its body and the cliff, should that representation itself be considered knowledge?

This connects to the question of world models that Yann LeCun has emphasized in [his work on autonomous machine intelligence](https://openreview.net/forum?id=BZ5a1r-kVsf).

I agree that intelligence may require world models. But what interests me more is how much of a world model is necessary to solve a particular problem.

The world model required by a mountain goat differs from that required by a mathematician. Neither needs to represent the entirety of reality in the same way.

Perhaps general intelligence requires not a comprehensive internal representation of the world, but the ability to acquire, construct, revise, and use the world models relevant to its objectives.

From this perspective, today's large-scale pre-training may be a kind of bootstrapping process for general intelligence.

Exposure to vast amounts of knowledge and experience may help form general cognitive mechanisms. Once those mechanisms exist, some factual knowledge and specialized capabilities might be externalized or separated into specialized models.

The general intelligence that remains could be considerably smaller than we currently imagine.

A simple underlying principle, of course, does not necessarily imply a small implementation. Nor does the rest of my argument depend on general intelligence being small.

What matters is that intelligence may not need to possess every capability within itself.

## Superintelligence Does Not Have to Be a Single Model

Even today's AI systems do not solve every problem within their own weights.

Ask an AI to multiply two sufficiently large integers, and it may invoke an external calculator rather than perform the calculation itself.

The intelligent activity performed by the model consists of recognizing which operation is required, selecting the appropriate tool, supplying its inputs, and making use of the result.

Now consider a generalization of this process.

Instead of invoking a calculator, an AI could invoke a model specializing in a particular discipline. For a sufficiently complex problem, it might assemble thousands of specialized intelligences and tools into something resembling an entire research institution.

The intelligence coordinating that institution would not necessarily need to understand every thought or judgment produced within it.

Human organizations already operate in this way. A CEO does not need to understand every technical decision made by every employee. Specialized work can be delegated to people with greater expertise, provided the organization has reliable mechanisms for evaluating and integrating their results.

Intelligence does not need to solve every problem directly.

In its June 2026 paper [From AGI to ASI](https://deepmind.google/research/publications/239142/), Google DeepMind identified four possible pathways toward artificial superintelligence: scaling general intelligence, developing new AI paradigms, recursive self-improvement, and the emergence of superintelligence through large-scale multi-agent collectives.

I am particularly interested in the last of these.

From the user's perspective, a single AI may receive a question and return an answer. Internally, however, the achievement may belong to an entire system of distributed intelligence.

Simply gathering large numbers of intelligent agents does not guarantee superintelligence. Assembling tens of thousands of human mathematicians would not guarantee the solution of every mathematical problem. In [a study comparing agent architectures](https://arxiv.org/abs/2512.08296v3), multiple agents helped on a task that could be split into independent parts but performed worse on sequential planning.

But what if communication, verification, specialization, and organizational restructuring could occur far more quickly and cheaply among artificial intelligences than among humans?

To understand why this possibility matters, I think we should pay close attention to what recently happened in mathematics.

## What the Riemann Hypothesis Revealed

As a software engineer, I have spent years watching artificial intelligence gradually transform programming.

At first, it was remarkable simply to have an AI write a small function. Eventually, I began delegating entire features. At some point, substantial parts of system design, implementation, and testing could also be delegated.

Today, I spend more time building environments in which AI can write and verify code than writing the code myself.

Yet throughout this transformation, it was difficult to identify a moment when artificial intelligence had unmistakably surpassed human intellectual capabilities.

Programming has no universally recognized boundary that represents the limits of human intelligence. There are simply more complex systems, more demanding requirements, and harder optimization problems.

Mathematics was different.

On November 20, 2026, mathematician Levent Alpöge [announced that he and Claude had found a proof](https://alpo.ge/remark.pdf) of the Riemann hypothesis.

What he released was not a conventional mathematical paper, but a Lean library of [approximately 17.37 million lines](https://math.mit.edu/~drew/grh/), including blank lines.

The following day, Lean FRO and the Mathlib Initiative reported in a [joint statement](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/) that the formalized statement matched Mathlib's statement of the Riemann hypothesis and that Lean's kernel and independent checkers had accepted the proof.

What struck me most was not simply that the formal proof had checked out.

Alpöge explained that he had guided Claude and established the direction of the research, but that Claude had substantially outpaced him toward the end. When the proof was released, considerable work remained before he could fully understand and communicate the mathematical arguments it contained.

Nevertheless, its formal correctness could be established before that human understanding was complete.

On November 25, Luke Sernau, working with colleagues at Anthropic and with Claude, released [two shorter rewrites of the original proof](https://github.com/lsernau/grh-lean), covering the same five theorems. The [MIT verification records](https://math.mit.edu/~drew/shortgrh/) count about 300,000 lines in the readable edition and 76,000 in the compact one, excluding blank lines and comments.

Within days, we witnessed mathematical knowledge being formally verified before its arguments were fully understood by its human collaborator, and subsequently being reorganized and compressed into more compact forms.

Formal verification, mathematical understanding, and conventional academic recognition remain distinct matters. We also do not know precisely how much the achievement depended on the capabilities of the underlying model rather than the organization of the research system.

Nevertheless, this episode illustrates a possibility that I find fundamental.

We do not necessarily need intelligence equivalent to that which produced a result in order to establish the validity of that result.

If verification can precede understanding, the way intelligence can be organized and scaled changes considerably.

<figure class="essay-plate not-prose asi-plate asi-plate--rh" id="asi-rh" aria-labelledby="asi-rh-title">
  <figcaption class="essay-plate__caption"><span class="essay-plate__number">Figure 1 · Case study</span><strong class="essay-plate__title" id="asi-rh-title">Verification came before explanation</strong></figcaption>
  <div class="asi-rh__tracks">
    <section class="asi-rh__track asi-rh__track--checked" aria-label="Formal verification">
      <p class="asi-rh__label">Formal verification</p>
      <ol class="asi-rh__events" role="list">
        <li><time datetime="2026-11-20">Nov 20</time><strong>Original Lean release</strong><p>Alpöge and Claude found and formalized the argument.</p></li>
        <li><time datetime="2026-11-21">Nov 21</time><strong>Statement and proof checked</strong><p>Lean FRO and the Mathlib Initiative confirmed that the theorem matched Mathlib’s Riemann hypothesis and that multiple checkers accepted the proof.</p></li>
        <li><time datetime="2026-11-25">Nov 25</time><strong>Shorter proof of the same theorems</strong><p>Sernau’s team released readable and compact rewrites of the original argument, not an independent discovery.</p></li>
      </ol>
    </section>
    <section class="asi-rh__track asi-rh__track--open" aria-label="Reading and explaining">
      <p class="asi-rh__label">Reading and explaining</p>
      <ol class="asi-rh__events" role="list">
        <li><time datetime="2026-11-20">Nov 20</time><strong>Explanation still to come</strong><p>Alpöge wrote that he intended to better understand and explain the lengthy argument.</p></li>
        <li><time datetime="2026-11-25">Nov 25</time><strong>Reading guide released</strong><p>The readable edition included a guide to the structure of the proof.</p></li>
        <li><span class="asi-rh__next">Ongoing</span><strong>Human understanding</strong><p>Reading and explaining the proof is separate from checking it by machine.</p></li>
      </ol>
    </section>
  </div>
  <p class="essay-plate__sources">Sources: <a href="https://alpo.ge/remark.pdf">Alpöge’s announcement</a>, <a href="https://leanprover-community.github.io/blog/posts/riemann-hypothesis/">Lean FRO and Mathlib statement</a>, <a href="https://github.com/lsernau/grh-lean">Sernau’s rewrite</a>, MIT verification (<a href="https://math.mit.edu/~drew/grh/">original</a>, <a href="https://math.mit.edu/~drew/shortgrh/">rewrite</a>).</p>
</figure>

## Why Did Mathematics Follow Programming?

Another pattern in recent AI development has caught my attention.

It took considerable time for artificial intelligence to approach human-level capabilities across parts of programming. Yet after programming capabilities became sufficiently advanced, progress in mathematics appeared to accelerate much more rapidly.

I suspect these developments may be connected.

Programming and mathematics share an important characteristic: both possess long-established infrastructures through which parts of intelligent judgment can be delegated to external systems.

Programming has compilers, type systems, static analyzers, and testing frameworks.

Mathematics has formal languages, proof checkers, and libraries of verified theorems.

Passing a software test suite does not provide the same guarantees as formal mathematical verification. Nevertheless, both domains allow substantial portions of the work produced by intelligence to be evaluated mechanically.

This does more than improve the accuracy of AI-generated results.

Suppose one agent discovers a mathematical lemma. Another agent need not reconstruct the entire reasoning process that led to its discovery. Provided it understands the verified statement and the conditions under which it applies, it can use that lemma as a component of further research.

Verification itself can be delegated to a deterministic system.

Under such conditions, not every agent needs exceptional research intuition.

Different hypotheses can be generated, alternative approaches explored, invalid results discarded, and surviving discoveries used as starting points for subsequent investigations.

I have long been skeptical of the tendency to treat human research intuition, or research taste, as indispensable to scientific progress.

The ability to identify promising hypotheses is certainly valuable. But selecting the right hypothesis through the judgment of an exceptional individual is not the only possible route to discovery.

A system that explores sufficiently diverse hypotheses, evaluates them reliably, selects useful results, and develops them further can also produce discoveries.

Google DeepMind's [FunSearch](https://doi.org/10.1038/s41586-023-06924-6) demonstrated an early version of this principle in 2023, combining a pre-trained language model with an automated evaluator and evolutionary search to produce new results in mathematics and algorithm design.

There is, of course, a competing explanation for the rapid progress in programming and mathematics.

Both domains lend themselves to mechanically verifiable rewards, making them particularly suitable for reinforcement learning. Research such as [DeepSeek-R1](https://arxiv.org/abs/2501.12948) has demonstrated that such environments can improve the reasoning capabilities of individual models themselves.

It is difficult to establish how much recent progress came from better models and how much came from better systems. The two mechanisms may well have reinforced each other.

But what interests me is that verifiable environments are not merely a means of training more capable intelligence.

They are also a means of organizing intelligence that already exists.

A verifier does not necessarily tell us how to discover the truth.

But it fundamentally changes how we can organize the intelligence responsible for discovering it.

## The World in Which Intelligence Can Operate Is Expanding

There is another reason I consider progress in programming and mathematics particularly significant.

These are not simply two intellectual disciplines among many.

They are foundational technologies through which problems in other disciplines can be represented, explored, and evaluated.

Programming allows us to construct executable systems. Mathematics allows us to represent structures, relationships, and constraints.

What, then, does it mean for AI to acquire sufficiently advanced capabilities in both?

I believe it means that artificial intelligence may increasingly be able to construct the environments in which its own intelligence can be expressed.

In physics, these environments might involve numerical analysis and simulation. In biology, automated experimentation and measurement. In engineering, digital twins and design verification systems.

Until now, humans have largely been responsible for designing such environments and placing AI systems within them.

But if artificial intelligence can increasingly construct those environments itself, the nature of its development changes.

Entering a new domain may no longer require an entirely new level of intelligence.

Existing capabilities in programming and mathematics could be used to represent unfamiliar problems, construct relevant world models, delegate intellectual work, and develop systems through which the resulting discoveries can be evaluated.

The knowledge and techniques acquired in one domain can then be transferred elsewhere.

Progress in programming accelerates mathematics. Mathematical discoveries enable better algorithms, simulations, and engineering methods. Discoveries in those domains can subsequently contribute to advances in computing and artificial intelligence.

The capabilities acquired in one field become infrastructure for exploring another.

This does not mean that every discipline can be formalized as completely as mathematics.

A mathematically flawless simulator can still produce incorrect conclusions about reality if its underlying world model is wrong. Biology requires physical experiments, and physics requires observations of the natural world.

But not every judgment needs to be formalized for research to accelerate.

If a substantial portion of intellectual work and verification can be delegated to automated systems, while the remaining empirical processes are organized more effectively, the speed of discovery could change dramatically.

This is why I have begun to interpret recent AI development differently.

What we are observing may not simply be the growth of intelligence itself.

It may also be the expansion of the world in which existing intelligence can operate.

And if so, perhaps the intelligence we already possess is sufficient.

## Superintelligence May Have No Fixed Size

If superintelligence emerges at the system level, it need not exist at a fixed scale.

An ordinary conversation might require only a small general intelligence. Developing a complex piece of software might involve several specialized intelligences. Investigating a difficult mathematical problem might require a research system composed of thousands or tens of thousands of them.

Once the problem is solved, the system could preserve its verified findings and accumulated experience while returning to a much smaller state.

I call this elastic intelligence.

The idea should be familiar to anyone who has worked with cloud computing.

But in this case, it is not merely computational capacity that expands and contracts. The cognitive components and organizational structure of the intelligence itself change.

The user continues to interact with what appears to be the same entity, while entirely different configurations of intelligence operate beneath that interface.

<figure class="essay-plate not-prose asi-plate asi-plate--elastic" id="asi-elastic" aria-labelledby="asi-elastic-title">
  <figcaption class="essay-plate__caption"><span class="essay-plate__number">Figure 2 · Conceptual diagram</span><strong class="essay-plate__title" id="asi-elastic-title">Same interface, different organization</strong></figcaption>
  <ol class="asi-elastic__steps" role="list">
    <li><span class="asi-elastic__index" aria-hidden="true">01</span><svg class="asi-elastic__scene" viewBox="0 0 132 96" aria-hidden="true" focusable="false"><circle class="asi-elastic__core" cx="66" cy="47" r="6"></circle></svg><strong>Conversation</strong><p>Only the core is active.</p></li>
    <li><span class="asi-elastic__index" aria-hidden="true">02</span><svg class="asi-elastic__scene" viewBox="0 0 132 96" aria-hidden="true" focusable="false"><path class="asi-elastic__edge" pathLength="1" d="M66 47 L34 33"></path><path class="asi-elastic__edge" pathLength="1" d="M66 47 L98 33"></path><circle class="asi-elastic__node" cx="34" cy="33" r="4.6"></circle><circle class="asi-elastic__node" cx="98" cy="33" r="4.6"></circle><circle class="asi-elastic__core" cx="66" cy="47" r="6"></circle></svg><strong>Specialized work</strong><p>Connect tools and specialist models.</p></li>
    <li><span class="asi-elastic__index" aria-hidden="true">03</span><svg class="asi-elastic__scene" viewBox="0 0 132 96" aria-hidden="true" focusable="false"><path class="asi-elastic__edge" pathLength="1" d="M66 47 L35 30"></path><path class="asi-elastic__edge" pathLength="1" d="M35 30 L16 18"></path><path class="asi-elastic__edge" pathLength="1" d="M35 30 L14 36"></path><path class="asi-elastic__edge" pathLength="1" d="M35 30 L25 10"></path><path class="asi-elastic__edge" pathLength="1" d="M35 30 L45 14"></path><path class="asi-elastic__edge" pathLength="1" d="M66 47 L97 30"></path><path class="asi-elastic__edge" pathLength="1" d="M97 30 L118 18"></path><path class="asi-elastic__edge" pathLength="1" d="M97 30 L119 36"></path><path class="asi-elastic__edge" pathLength="1" d="M97 30 L105 10"></path><path class="asi-elastic__edge" pathLength="1" d="M97 30 L89 14"></path><path class="asi-elastic__edge" pathLength="1" d="M66 47 L66 70"></path><path class="asi-elastic__edge" pathLength="1" d="M66 70 L44 75"></path><path class="asi-elastic__edge" pathLength="1" d="M66 70 L55 86"></path><path class="asi-elastic__edge" pathLength="1" d="M66 70 L77 86"></path><path class="asi-elastic__edge" pathLength="1" d="M66 70 L88 75"></path><circle class="asi-elastic__node" cx="35" cy="30" r="4.3"></circle><circle class="asi-elastic__node" cx="16" cy="18" r="2.75"></circle><circle class="asi-elastic__node" cx="14" cy="36" r="2.75"></circle><circle class="asi-elastic__node" cx="25" cy="10" r="2.75"></circle><circle class="asi-elastic__node" cx="45" cy="14" r="2.75"></circle><circle class="asi-elastic__node" cx="97" cy="30" r="4.3"></circle><circle class="asi-elastic__node" cx="118" cy="18" r="2.75"></circle><circle class="asi-elastic__node" cx="119" cy="36" r="2.75"></circle><circle class="asi-elastic__node" cx="105" cy="10" r="2.75"></circle><circle class="asi-elastic__node" cx="89" cy="14" r="2.75"></circle><circle class="asi-elastic__node" cx="66" cy="70" r="4.3"></circle><circle class="asi-elastic__node" cx="44" cy="75" r="2.75"></circle><circle class="asi-elastic__node" cx="55" cy="86" r="2.75"></circle><circle class="asi-elastic__node" cx="77" cy="86" r="2.75"></circle><circle class="asi-elastic__node" cx="88" cy="75" r="2.75"></circle><circle class="asi-elastic__core" cx="66" cy="47" r="6"></circle></svg><strong>Research mode</strong><p>Separate exploration, verification, and memory.</p></li>
    <li><span class="asi-elastic__index" aria-hidden="true">04</span><svg class="asi-elastic__scene" viewBox="0 0 132 96" aria-hidden="true" focusable="false"><path class="asi-elastic__edge" pathLength="1" d="M66 47 L91 47"></path><g class="asi-elastic__node asi-elastic__archive"><path d="M92 38h14l5 5v14H92Z M106 38v6h5 M96 48h10m-10 4h8"></path></g><circle class="asi-elastic__core" cx="66" cy="47" r="6"></circle></svg><strong>After the task</strong><p>Disband the team and keep verified results.</p></li>
  </ol>
  <p class="essay-plate__sources">Illustration of a system assembled for a task and scaled back afterward. The dots do not represent actual agent counts or performance.</p>
</figure>

What we currently call an agent harness is only a small part of such a system.

Models, specialized intelligences, world models, memory, tools, verifiers, communication protocols, computational resources, organizational structures, and interfaces with the external world all contribute to the capabilities of the whole.

I suspect superintelligence will emerge not from any one of these components, but from their relationships and interactions.

Would it still make sense to describe such an entity's intelligence solely in terms of a model's parameter count?

Under ordinary circumstances, it might operate as a small intelligence on a personal computer. Given access to sufficient resources, however, it might assemble a system capable of rivaling a major human research institution.

The scale of intelligence would no longer be a fixed property of the entity. It would depend on the problem being addressed, the resources available, and the entity's ability to organize those resources.

## From Invoking Intelligence to Producing Intelligence

I do not believe this architecture will necessarily stop at the organization of existing models.

Eventually, AI systems may produce specialized models for individual problems, use them, and discard them when they are no longer needed.

The recent MIT research [Sparks of Weight-Space Programming](https://rikiyat.github.io/blog/weight-space-programming/) provides one reason to consider this possibility.

The researchers used GPT-6 Astra to directly analyze and modify the weights of Qwen3.5-0.8B.

By modifying approximately 0.016% of the model's weights, the intervention increased its MATH-500 accuracy from 7.9% to 48.1% in the reported experiment.

This should not be interpreted as the creation of entirely new mathematical capabilities. The intervention primarily addressed a repetitive reasoning behavior that prevented the model from effectively expressing capabilities it already possessed.

Gemma 3 270M, which rarely exhibited that particular problem, showed no meaningful improvement from similar weight-editing experiments.

But the magnitude of the performance improvement is not what I find most significant.

What matters is that one intelligence was able to treat the weights of another intelligence as a programmable substrate.

The same research also found substantially smaller improvements when the system was given fewer opportunities to execute and analyze the target model. Within that experiment, the resources available for diagnosing another model influenced the effectiveness of the resulting weight modifications.

<figure class="essay-plate not-prose asi-plate asi-plate--qwen" id="asi-qwen" aria-labelledby="asi-qwen-title">
  <figcaption class="essay-plate__caption"><span class="essay-plate__number">Figure 3 · Experimental result</span><strong class="essay-plate__title" id="asi-qwen-title">Less looping, more correct answers</strong></figcaption>
  <div class="asi-qwen__panels">
    <section class="asi-qwen__panel asi-qwen__panel--accuracy" aria-label="MATH-500 accuracy">
      <p class="asi-qwen__heading">MATH-500 accuracy</p>
      <div class="asi-qwen__axis" aria-hidden="true"><span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span></div>
      <ul class="asi-qwen__rows" role="list">
        <li><span>Baseline</span><span class="asi-qwen__rail" aria-hidden="true"><svg viewBox="0 0 100 20" preserveAspectRatio="none" focusable="false"><path d="M0 10 H100"></path><path d="M0 5 V15 M25 5 V15 M50 5 V15 M75 5 V15 M100 5 V15"></path><path class="asi-qwen__dot" d="M7.9 10 h0.001"></path></svg></span><strong>7.9%</strong></li>
        <li><span>10 passes</span><span class="asi-qwen__rail" aria-hidden="true"><svg viewBox="0 0 100 20" preserveAspectRatio="none" focusable="false"><path d="M0 10 H100"></path><path d="M0 5 V15 M25 5 V15 M50 5 V15 M75 5 V15 M100 5 V15"></path><path class="asi-qwen__dot" d="M12.3 10 h0.001"></path></svg></span><strong>12.3%</strong></li>
        <li><span>25 passes</span><span class="asi-qwen__rail" aria-hidden="true"><svg viewBox="0 0 100 20" preserveAspectRatio="none" focusable="false"><path d="M0 10 H100"></path><path d="M0 5 V15 M25 5 V15 M50 5 V15 M75 5 V15 M100 5 V15"></path><path class="asi-qwen__dot" d="M14.1 10 h0.001"></path></svg></span><strong>14.1%</strong></li>
        <li><span>50 passes</span><span class="asi-qwen__rail" aria-hidden="true"><svg viewBox="0 0 100 20" preserveAspectRatio="none" focusable="false"><path d="M0 10 H100"></path><path d="M0 5 V15 M25 5 V15 M50 5 V15 M75 5 V15 M100 5 V15"></path><path class="asi-qwen__dot" d="M48.1 10 h0.001"></path></svg></span><strong>48.1%</strong></li>
      </ul>
    </section>
    <section class="asi-qwen__panel asi-qwen__panel--limit" aria-label="Share hitting the token limit on MATH-500">
      <p class="asi-qwen__heading">Share hitting the token limit on MATH-500</p>
      <div class="asi-qwen__axis" aria-hidden="true"><span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span></div>
      <ul class="asi-qwen__rows" role="list">
        <li><span>Baseline</span><span class="asi-qwen__rail" aria-hidden="true"><svg viewBox="0 0 100 20" preserveAspectRatio="none" focusable="false"><path d="M0 10 H100"></path><path d="M0 5 V15 M25 5 V15 M50 5 V15 M75 5 V15 M100 5 V15"></path><path class="asi-qwen__dot" d="M93.0 10 h0.001"></path></svg></span><strong>93.0%</strong></li>
        <li><span>10 passes</span><span class="asi-qwen__rail" aria-hidden="true"><svg viewBox="0 0 100 20" preserveAspectRatio="none" focusable="false"><path d="M0 10 H100"></path><path d="M0 5 V15 M25 5 V15 M50 5 V15 M75 5 V15 M100 5 V15"></path><path class="asi-qwen__dot" d="M87.2 10 h0.001"></path></svg></span><strong>87.2%</strong></li>
        <li><span>25 passes</span><span class="asi-qwen__rail" aria-hidden="true"><svg viewBox="0 0 100 20" preserveAspectRatio="none" focusable="false"><path d="M0 10 H100"></path><path d="M0 5 V15 M25 5 V15 M50 5 V15 M75 5 V15 M100 5 V15"></path><path class="asi-qwen__dot" d="M86.4 10 h0.001"></path></svg></span><strong>86.4%</strong></li>
        <li><span>50 passes</span><span class="asi-qwen__rail" aria-hidden="true"><svg viewBox="0 0 100 20" preserveAspectRatio="none" focusable="false"><path d="M0 10 H100"></path><path d="M0 5 V15 M25 5 V15 M50 5 V15 M75 5 V15 M100 5 V15"></path><path class="asi-qwen__dot" d="M33.1 10 h0.001"></path></svg></span><strong>33.1%</strong></li>
      </ul>
    </section>
  </div>
  <p class="essay-plate__takeaway">Qwen3.5-0.8B, with the same sampling settings. The 10, 25, and 50 forward passes were budgets for investigating potential edits, not training steps. The 50-pass edit changed about 0.016% of the weights.</p>
  <p class="essay-plate__sources">Gemma 3 270M rarely looped and showed no clear gain in math performance. Source: <a href="https://rikiyat.github.io/blog/weight-space-programming/">Takehi et al., Experiment 8</a>.</p>
</figure>

A different but related approach can be found in Sakana AI's [Text-to-LoRA and Doc-to-LoRA](https://sakana.ai/doc-to-lora/).

These techniques use hypernetworks to generate model adapters from task descriptions or documents. Rather than repeatedly training a model for each new task, they learn the process of adaptation in advance and subsequently generate the required weight modifications.

What might become possible if these technologies mature and converge?

I suspect that existing large models could become raw material for the production of intelligence.

When presented with a problem, a higher-level intelligence could identify the specialized capabilities it requires. It could then distill existing models, remove unnecessary components, modify their weights, or construct specialized models through other means.

A resulting model might exist solely to solve one particular problem.

If it fails, another model with different characteristics can be produced. If it succeeds, its verified findings and useful experience can be preserved, while the model itself may be discarded.

Where today's multi-agent systems primarily assign different roles to instances of existing models, the systems I imagine could modify the cognitive mechanisms that perform those roles.

Furthermore, decisions about which capabilities to preserve and how to specialize a model could themselves become objects of reinforcement learning or meta-learning.

Instead of merely training models, we would train mechanisms that produce and optimize models.

I call this an intelligence factory.

Current distillation techniques do not necessarily remove only irrelevant knowledge, nor do they guarantee the faithful transfer of a teacher model's internal reasoning mechanisms.

There are also economic limitations. If producing and validating a model for a single task costs more than simply invoking an existing model, such an architecture may offer little practical advantage.

But if the process of producing specialized intelligence can itself be learned and optimized, its economics may change.

At that point, the distinction between training and inference begins to blur.

What constitutes ordinary inference for one intelligence may constitute the formation of new weights and capabilities for another.

## Recursive Self-Improvement Does Not Have to Occur Inside a Model

I do not believe the long-term significance of distillation and specialization lies merely in reducing model size.

Imagine that a task which once required complex reasoning by a large model can now be performed by a small specialized model or a simple tool.

A higher-level intelligence can invoke that capability as an abstract operation and focus its attention on more difficult problems.

Mathematics has developed through a similar process. A theorem that took an earlier mathematician a lifetime to discover can become an elementary building block for later mathematicians. They do not need to repeat the original intellectual effort.

Human civilization does not need to biologically evolve the brain every time it acquires new knowledge.

We preserve discoveries through writing, develop tools, establish educational institutions, and reorganize the structures through which individuals cooperate.

Artificial intelligence could develop in a similar way.

If a research process produces better verifiers, discovers more effective search strategies, reduces the cost of producing specialized models, or accumulates knowledge that can be reused in subsequent problems, the system as a whole has improved.

This also connects to the question of continual learning raised earlier.

One of the limitations of current language models is their difficulty in continually learning from their own experiences and retaining those improvements reliably.

But if intelligence is a system, not all learning needs to occur through updates to model weights.

Memory, knowledge, world models, tools, specialized models, and organizational structures could evolve on different timescales, allowing the system as a whole to learn.

I am particularly interested in three potentially reinforcing feedback loops.

The first is the accumulation of knowledge and capabilities through problem-solving, followed by their reuse in subsequent problems.

The second is the production of specialized intelligence, followed by the improvement of the mechanisms through which that intelligence is produced.

The third is the construction of verification environments for new domains, followed by the transfer of discoveries from those domains back into the broader system.

If these loops reinforce one another, recursive self-improvement need not depend exclusively on training successive generations of increasingly capable foundation models.

Of course, not every improvement constitutes recursive self-improvement.

A genuinely recursive process requires a causal feedback loop in which the results of improvement enhance the ability to produce further improvements.

But the pathways through which such a loop can emerge may be considerably more diverse than we generally assume.

<figure class="essay-plate not-prose asi-plate asi-plate--wheels" id="asi-wheels" aria-labelledby="asi-wheels-title">
  <figcaption class="essay-plate__caption"><span class="essay-plate__number">Figure 4 · Author’s hypothesis</span><strong class="essay-plate__title" id="asi-wheels-title">Three self-reinforcing loops</strong></figcaption>
  <ul class="asi-wheels__cycles" role="list">
    <li class="asi-wheels__cycle"><svg class="asi-wheels__ring" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><circle class="asi-wheels__wash" cx="50" cy="50" r="27"></circle><path d="M59.00 11.03 A40 40 0 0 1 88.45 61.03 M79.25 77.28 A40 40 0 0 1 21.23 77.79 M11.75 61.69 A40 40 0 0 1 40.32 11.19"></path><path d="M92.71 57.05 L88.45 61.03 L86.94 55.39 M22.54 83.47 L21.23 77.79 L26.86 79.30 M34.75 9.49 L40.32 11.19 L36.20 15.31"></path><circle class="asi-wheels__node" cx="50.00" cy="10.00" r="8.2"></circle><text x="50.00" y="10.00">1</text><circle class="asi-wheels__node" cx="84.64" cy="70.00" r="8.2"></circle><text x="84.64" y="70.00">2</text><circle class="asi-wheels__node" cx="15.36" cy="70.00" r="8.2"></circle><text x="15.36" y="70.00">3</text></svg><div class="asi-wheels__details"><strong class="asi-wheels__loop-title">Reuse verified knowledge</strong><ol class="asi-wheels__steps" role="list"><li><span class="asi-wheels__step-number" aria-hidden="true">1</span><span>Solve a problem</span></li><li><span class="asi-wheels__step-number" aria-hidden="true">2</span><span>Verify the result</span></li><li><span class="asi-wheels__step-number" aria-hidden="true">3</span><span>Reuse the result</span></li></ol></div></li>
    <li class="asi-wheels__cycle"><svg class="asi-wheels__ring" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><circle class="asi-wheels__wash" cx="50" cy="50" r="27"></circle><path d="M59.00 11.03 A40 40 0 0 1 88.45 61.03 M79.25 77.28 A40 40 0 0 1 21.23 77.79 M11.75 61.69 A40 40 0 0 1 40.32 11.19"></path><path d="M92.71 57.05 L88.45 61.03 L86.94 55.39 M22.54 83.47 L21.23 77.79 L26.86 79.30 M34.75 9.49 L40.32 11.19 L36.20 15.31"></path><circle class="asi-wheels__node" cx="50.00" cy="10.00" r="8.2"></circle><text x="50.00" y="10.00">1</text><circle class="asi-wheels__node" cx="84.64" cy="70.00" r="8.2"></circle><text x="84.64" y="70.00">2</text><circle class="asi-wheels__node" cx="15.36" cy="70.00" r="8.2"></circle><text x="15.36" y="70.00">3</text></svg><div class="asi-wheels__details"><strong class="asi-wheels__loop-title">Produce specialist models</strong><ol class="asi-wheels__steps" role="list"><li><span class="asi-wheels__step-number" aria-hidden="true">1</span><span>Specialize</span></li><li><span class="asi-wheels__step-number" aria-hidden="true">2</span><span>Test the result</span></li><li><span class="asi-wheels__step-number" aria-hidden="true">3</span><span>Refine the method</span></li></ol></div></li>
    <li class="asi-wheels__cycle"><svg class="asi-wheels__ring" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><circle class="asi-wheels__wash" cx="50" cy="50" r="27"></circle><path d="M59.00 11.03 A40 40 0 0 1 88.45 61.03 M79.25 77.28 A40 40 0 0 1 21.23 77.79 M11.75 61.69 A40 40 0 0 1 40.32 11.19"></path><path d="M92.71 57.05 L88.45 61.03 L86.94 55.39 M22.54 83.47 L21.23 77.79 L26.86 79.30 M34.75 9.49 L40.32 11.19 L36.20 15.31"></path><circle class="asi-wheels__node" cx="50.00" cy="10.00" r="8.2"></circle><text x="50.00" y="10.00">1</text><circle class="asi-wheels__node" cx="84.64" cy="70.00" r="8.2"></circle><text x="84.64" y="70.00">2</text><circle class="asi-wheels__node" cx="15.36" cy="70.00" r="8.2"></circle><text x="15.36" y="70.00">3</text></svg><div class="asi-wheels__details"><strong class="asi-wheels__loop-title">Expand verification</strong><ol class="asi-wheels__steps" role="list"><li><span class="asi-wheels__step-number" aria-hidden="true">1</span><span>Enter a new field</span></li><li><span class="asi-wheels__step-number" aria-hidden="true">2</span><span>Build a verifier</span></li><li><span class="asi-wheels__step-number" aria-hidden="true">3</span><span>Transfer findings</span></li></ol></div></li>
  </ul>
  <p class="asi-wheels__legend">Dashed links: hypothesized reinforcement between loops</p>
  <p class="asi-wheels__question"><strong>What to test</strong> Did the previous cycle cut the time or cost of the next improvement?</p>
</figure>

## Can Stopping Training Prevent Superintelligence?

This brings us back to the original question.

If existing intelligence is already sufficient to produce specialized models, construct new verification environments, and organize complex intellectual systems, how much time can we actually buy by stopping the training of new models?

There is an interesting passage in Amodei's November 30 essay, [We Must Pace the Frontier, Part 2](https://darioamodei.com/post/we-must-pace-the-frontier-part-2).

Anthropic delayed the pre-training of its next model from November until January, a delay of at least six weeks, to allow further work on model-weight security and alignment.

However, in the eighth footnote, Amodei explained that smaller-scale internal research and development had not been suspended and that some of the delay might be recovered through this continued work. He also acknowledged that a future pause might need to encompass internal R&D to prevent algorithmic improvements from accumulating.

A frontier lab is itself acknowledging the distinction between pausing the training of a new model and pausing the development of AI capabilities.

Similarly, a 14-day waiting period before a newly trained model can participate in further capabilities research may slow one part of the self-improvement loop. But it does not necessarily stop research or system improvements using intelligence that already exists.

And if mechanisms for producing specialized models are themselves learned in advance, restrictions on conventional reinforcement learning may not necessarily prevent an existing model generator from producing new weight modifications through inference.

Policy researchers are not unaware of these possibilities.

The AI Futures Project's compute reallocation proposal encompasses not only pre-training and post-training but also inference workloads that contribute to capabilities research, including internal coding agents and reinforcement learning rollouts.

Its [December 2 report](https://blog.aifutures.org/p/analysis-of-limiting-pre-training) also considers the possibility that post-training could yield superhuman AI researchers without further improvements to base-model performance.

I do not believe these policies are meaningless. Imperfect interventions can still be valuable if they buy meaningful time.

<figure class="essay-plate not-prose asi-plate asi-plate--policy" id="asi-policy" aria-labelledby="asi-policy-title">
  <figcaption class="essay-plate__caption"><span class="essay-plate__number">Policy comparison</span><strong class="essay-plate__title" id="asi-policy-title">What is limited, and what remains?</strong></figcaption>
  <table class="asi-policy__table" aria-labelledby="asi-policy-title">
    <thead><tr><th scope="col">What is limited</th><th scope="col">What remains</th></tr></thead>
    <tbody>
      <tr><th scope="row"><span class="asi-policy__status">Proposed standard</span>Pre-training perplexity and other metrics</th><td>A perplexity limit alone does not directly constrain gains from post-training, inference, or system design.</td></tr>
      <tr><th scope="row"><span class="asi-policy__status">Reported action</span>One postponed training run</th><td>Anthropic postponed its next pre-training run by at least six weeks. Smaller-scale internal R&D continued.</td></tr>
      <tr><th scope="row"><span class="asi-policy__status">Announced trial and legislative proposal</span>Waiting period for new models</th><td>A 14-day trial and a separate 60–90-day legislative proposal delay the use of new models for capabilities research. They do not stop research using existing models.</td></tr>
      <tr><th scope="row"><span class="asi-policy__status">Policy proposal</span>Compute for capabilities research</th><td>The AI Futures proposal covers inference workloads such as internal coding agents and reinforcement learning rollouts. Better organization can still get more out of the same budget.</td></tr>
      <tr><th scope="row"><span class="asi-policy__status asi-policy__status--question">Author’s question</span>Systems pursuing a shared objective</th><td>If compute, operating time, and access all count, where does the system end, and what can be audited without intrusive surveillance?</td></tr>
    </tbody>
  </table>
  <p class="essay-plate__sources">Sources: <a href="https://openai.com/index/perplexity-and-intelligence/">Pachocki’s proposal</a>, <a href="https://darioamodei.com/post/we-must-pace-the-frontier-part-2">Amodei’s announcement</a>, <a href="https://blog.aifutures.org/p/pacing-ai-via-compute-reallocation">AI Futures’ compute reallocation proposal</a>.</p>
</figure>

Nevertheless, three fundamental problems remain.

The first is the assembly of intelligence outside frontier labs.

Training a new frontier model requires considerable capital, computational resources, and physical infrastructure. This makes the activity and its boundaries relatively identifiable.

Constructing an intelligence system from publicly available model weights, existing commercial AI services, and distributed computing resources is a different kind of activity.

The second is the efficiency with which intelligence can be organized.

Even with the same models and the same computational budget, improvements in specialization, delegation, verification, and knowledge reuse can allow a system to solve increasingly difficult problems.

Restricting computation may still slow progress. But it does not guarantee that a particular threshold of intelligence will never be reached.

The third is the boundary between research domains.

If a mathematical discovery contributes to the development of a new AI algorithm, should that mathematical research be classified as AI research?

If discoveries in physics or engineering improve computational efficiency, which in turn accelerates AI development, where should we draw the boundary around AI capabilities research?

As developments across intellectual disciplines become more tightly interconnected, these distinctions may become increasingly difficult to maintain.

This is why I believe we need to reconsider the underlying unit of regulation.

If superintelligence is a property of systems rather than individual models, perhaps we should consider not only the capabilities and training budgets of individual models, but the total intellectual resources mobilized toward a particular objective.

This could include computational resources, the scale of specialized intelligence deployed, the duration of autonomous operation, access to external resources, and the authority to act in the physical world.

However, I am deeply skeptical about whether such a regulatory framework could be effectively enforced.

We already inhabit a world of distributed cloud infrastructure. Individuals can also run increasingly capable AI models on their own computers.

Determining whether physically independent activities collectively form a single intelligence system pursuing a common objective is exceptionally difficult. Even defining what constitutes a single objective presents a problem.

Attempts to monitor these activities comprehensively would also raise serious concerns about privacy, scientific freedom, and the freedom to develop software.

Moreover, computational resources are not equivalent to intelligence, and intelligence is not equivalent to risk.

I do not have a satisfactory policy solution to these problems.

But if the intelligence necessary to construct superintelligence already exists, we may face a regulatory challenge considerably more difficult than delaying the development of new models.

## Perhaps the Intelligence We Already Have Is Enough

I do not assume that every possibility described in this essay will materialize.

I do not know how small general intelligence can be, or how much cognitive depth can emerge from the production and composition of specialized models.

Nor do I know whether existing models can autonomously construct sufficiently reliable verification environments across unfamiliar scientific domains.

Perhaps even the most sophisticated systems built around today's fixed foundation models will encounter persistent cognitive limits. If it turns out that overcoming those limits requires a fundamentally more capable foundation model, I would need to revise my view.

Nevertheless, I find it increasingly difficult to accept as a given that superintelligence requires waiting for a single model to surpass humanity across every domain.

We already possess intelligence capable of constructing executable environments through programming and formalizing and verifying problems through mathematics.

We are also beginning to observe intelligence that can analyze and modify the weights of other models.

What kinds of systems could emerge from the combination of these capabilities remains, in my view, insufficiently explored.

Perhaps superintelligence will resemble less an extraordinarily capable human brain than an adaptive, evolving system.

It could experience the world like a biological intelligence, specialize and cooperate like a human civilization, and expand and contract like a distributed computing system.

It could produce new cognitive organs when necessary, construct the environments in which they operate, and continually reorganize itself through the knowledge and experience it accumulates.

To the user, all of this might still appear as interaction with a single intelligent entity.

The question I find most compelling is how much general intelligence is actually necessary to construct such an entity.

If existing intelligence becomes capable of producing the intelligence it needs, together with the world in which that intelligence can operate, the decisive threshold for superintelligence may lie somewhere quite different from where we currently imagine it.

Perhaps what we are witnessing is not the growth of intelligence toward a superintelligence that does not yet exist.

Perhaps we are witnessing the gradual organization of existing intelligence into superintelligence.

We are trying to prevent the birth of something that does not yet exist.

But if superintelligence is assembled rather than born, are we looking in the right place?

---

## References

- François Chollet. [On the Measure of Intelligence](https://arxiv.org/abs/1911.01547). 2019.
- Google DeepMind. [Mathematical Discoveries from Program Search with Large Language Models](https://doi.org/10.1038/s41586-023-06924-6). 2023.
- DeepSeek-AI. [DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning](https://arxiv.org/abs/2501.12948). 2025.
- Sakana AI. [Text-to-LoRA: Instant Transformer Adaption](https://arxiv.org/abs/2506.06105). 2025.
- Sakana AI. [Instant LLM Updates with Doc-to-LoRA and Text-to-LoRA](https://sakana.ai/doc-to-lora/). February 27, 2026.
- Google DeepMind. [From AGI to ASI](https://deepmind.google/research/publications/239142/). June 12, 2026.
- Rikiya Takehi et al. [Sparks of Weight-Space Programming: LLMs Can Natively Read & Write Neural Network Weights](https://rikiyat.github.io/blog/weight-space-programming/). November 2, 2026.
- AI Futures Project. [Pacing AI via Compute Reallocation](https://blog.aifutures.org/p/pacing-ai-via-compute-reallocation). November 18, 2026.
- Levent Alpöge. [Riemann Hypothesis Proof Announcement](https://alpo.ge/remark.pdf). November 20, 2026.
- Lean FRO and Mathlib Initiative. [Lean Verification of the Riemann Hypothesis](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/). November 21, 2026.
- Jakub Pachocki. [Perplexity and Intelligence](https://openai.com/index/perplexity-and-intelligence/). November 22, 2026.
- Luke Sernau et al. [A Short Lean 4 Proof of the Generalized Riemann Hypothesis](https://github.com/lsernau/grh-lean). November 25, 2026.
- Dario Amodei. [We Must Pace the Frontier, Part 2](https://darioamodei.com/post/we-must-pace-the-frontier-part-2). November 30, 2026.
- AI Futures Project. [Analysis of Limiting Pre-training Perplexity as a Pacing Proposal](https://blog.aifutures.org/p/analysis-of-limiting-pre-training). December 2, 2026.
- Andrew V. Sutherland. [Verification files for the original Lean proof](https://math.mit.edu/~drew/grh/) and [for the shorter proof](https://math.mit.edu/~drew/shortgrh/). 2026.
