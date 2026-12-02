---
title: "The World After Superintelligence Will Be Far Stranger Than We Imagine"
date: 2026-11-27
description: "A software engineer reflects on how AI recombines knowledge across disciplines, and why a world shaped by superintelligence may defy our forecasts."
tags: ["AI", "superintelligence", "scientific discovery", "technology"]
ogImage: "/og/essays/the-world-after-superintelligence.png"
ogImageAlt: "A pastel grid unfolds into a loose fan of curved, overlapping paths"
draft: false
---

## Mathematics Was Different

As a software engineer, I’ve spent the past few years watching AI gradually take over much of what I do.

At first, I was impressed that it could write a small function. Then I began handing it entire features. Eventually, I found myself delegating much of the design, implementation, and testing of systems. These days, I spend more time building environments in which AI can write and verify code than I do writing code myself.

Looking back, this was a remarkable change. Yet throughout much of it, I found it difficult to pinpoint the moment at which AI had surpassed human intelligence.

Programming has no obvious boundary that marks the limits of human intellect. There are always larger systems to build, more demanding requirements to satisfy, and harder optimization problems to solve.

Mathematics, however, was different.

There are problems in mathematics that humanity has openly acknowledged as being beyond its reach. The Millennium Prize Problems are perhaps the most familiar examples. Some have resisted generations of brilliant mathematicians for decades, others for well over a century.

Recently, those boundaries have begun to look less permanent.

On November 20, the mathematician Levent Alpöge released a [proposed proof of the Riemann hypothesis](https://alpo.ge/remark.pdf) in Lean, developed with Claude. In his [independent verification record](https://math.mit.edu/~drew/grh/), Andrew Sutherland reports that multiple checkers accepted the proof and that the formal statement matched the reference statement. On November 23, a [preprint arguing that VP and VNP are distinct](https://github.com/openai/math/blob/main/preprints/VP-and-VNP-are-different-November-23-2026/README.md) appeared. That is a result about arithmetic circuits; it does not resolve P versus NP.

Passing a formal check is one thing. Understanding the ideas that make the proof work and reaching a consensus among mathematicians are another. The [Clay Mathematics Institute’s prize review](https://www.claymath.org/millennium-problems/rules/) also follows a separate process. Even so, watching these developments unfold felt fundamentally different from anything I had experienced with AI before.

Here were problems that humanity had come to regard as landmarks of its own intellectual limitations, and those landmarks were suddenly under serious challenge.

What struck me most, though, was the speed.

It took AI quite some time to reach its current level of competence in programming. Once that competence was established, however, progress at the frontier of mathematics seemed to unfold remarkably quickly.

Of course, the interval between public announcements tells us little about how long the underlying research actually took. The [release history](https://github.com/openai/math/blob/main/history.md#november-23-2026) dates the VP and VNP result to November 6, more than two weeks before it became public. Nevertheless, I found myself returning to the same question.

Why was it happening so quickly?

## Perhaps We Already Had the Pieces

A few recent developments have been particularly fascinating to me.

I’ve watched general-purpose language models [compete with specialized models on some physical and simulated robotics tasks](https://www.withplayground.ai/research/robot-intelligence-index). I’ve also seen them [propose protein structures through reasoning and ordinary code](https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities/), without calling a dedicated protein model to generate those designs.

These systems are not yet superior to specialized models across the board. In the protein research, proposing a design was distinct from choosing which candidates to test and verifying that they worked. The researchers used specialized models to help select candidates, then tested them in the lab.

But the performance itself was not what surprised me most.

It was the fact that essentially the same kind of intelligence I had been using to write software could also produce mathematical proofs, reason about protein structures, and work with robotic systems.

It made me wonder whether humanity might already have had much of what it needed.

Over thousands of years, we have accumulated an extraordinary body of knowledge. Mathematics, physics, chemistry, biology, computer science, control theory: each contains sophisticated ideas and tools that generations of researchers have devoted their lives to developing.

Yet there is an enormous gap between the knowledge humanity collectively possesses and the knowledge any individual human can put to use.

Even an exceptional mathematician would struggle to keep up with the frontier of molecular biology or materials science. Within mathematics itself, moving far enough from one’s specialty can require years of additional study.

Specialization is, in large part, an adaptation to the limitations of human cognition.

We have developed ways of compensating for this. We publish papers, organize conferences, and bring experts from different disciplines together. But communicating a piece of knowledge is considerably easier than understanding it well enough to use it somewhere else.

A discovery in one field can sit for decades before someone recognizes its relevance to another.

Perhaps some of the limits we have encountered in science were less a consequence of missing knowledge than of our inability to make full use of the knowledge we already possessed.

This is where AI begins to differ from us.

A general-purpose model can draw on principles from one discipline and apply them to problems in another. It can build specialized tools when necessary. One agent can pass a discovery to another, which can incorporate it into subsequent research.

Consider the difference between a human researcher spending several years acquiring the mathematical background needed to make use of a new theorem, and an AI system with much of that background already in place receiving the theorem, its proof, and the tools needed to verify it.

These activities take place on very different timescales.

Now consider what happens when thousands of such research processes can run in parallel.

A discovery in one discipline can be put to work across several others. The resulting discoveries can then feed back into the original field. The connections between existing pieces of knowledge may turn out to be at least as valuable as the addition of new knowledge itself.

And the intelligence making those connections is also improving.

Throughout this year, I’ve followed reports such as AI 2027 and tried to develop my own understanding of the pace of AI development. One concern I kept coming back to was that forecasts tended to give insufficient weight to the systems surrounding the models themselves.

The harnesses, verification tools, shared memory, collaboration between agents, and the growing capabilities of humans working alongside AI all contribute to the effective intelligence of a research system. Improvements in these areas can compound even without a corresponding leap in the capabilities of the underlying model.

Anthropic’s [account of migrating its customer-facing Messages API to Rust](https://www.anthropic.com/research/migrating-api-to-rust) offered an interesting example. In April, the Rust version passed about 98% of its tests, yet it matched the Python version on only about a quarter of the production inputs they compared. The two numbers measure different things, but passing the test suite clearly did not guarantee parity in production. Agents tested hypotheses and proposed fixes. Engineers reviewed the fixes, which were checked again against live traffic. Lessons from that process became rules and tests for the next agents.

<figure class="essay-plate not-prose essay-plate--research" id="research-loop-figure" aria-labelledby="research-loop-figure-title">
  <figcaption class="essay-plate__caption">
    <span class="essay-plate__number">Figure 1</span>
    <strong class="essay-plate__title" id="research-loop-figure-title">How a discovery feeds the next study</strong>
  </figcaption>
  <div class="essay-research-loop">
    <svg class="essay-research-loop__lines" viewBox="0 0 400 240" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs><marker id="research-loop-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" orient="auto"><path d="M1 1 L8 5 L1 9" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" /></marker></defs>
      <path class="essay-research-loop__edge" d="M178 46 H222" marker-end="url(#research-loop-arrow)" />
      <path class="essay-research-loop__edge" d="M315 93 V146" marker-end="url(#research-loop-arrow)" />
      <path class="essay-research-loop__edge" d="M222 194 H178" marker-end="url(#research-loop-arrow)" />
      <path class="essay-research-loop__edge essay-research-loop__edge--return" d="M85 146 V93" marker-end="url(#research-loop-arrow)" />
    </svg>
    <ol class="essay-research-loop__nodes" role="list">
      <li><strong>Prior knowledge</strong><span>Theory, tools, earlier results</span></li>
      <li><strong>Parallel search</strong><span>Test multiple hypotheses</span></li>
      <li><strong>Verification</strong><span>Check what actually worked</span></li>
      <li><strong>Sharing</strong><span>Record results and lessons from failure</span></li>
    </ol>
  </div>
  <p class="essay-plate__takeaway"><span aria-hidden="true">↶ </span>Shared rules and tests become starting material for later research.</p>
  <p class="essay-plate__sources">A conceptual diagram. The verification and sharing steps draw on <a href="https://www.anthropic.com/research/migrating-api-to-rust#verification-loops">Anthropic’s Rust migration</a>. Large-scale parallelism and transfer across fields (dashed return) are hypotheses in this essay.</p>
</figure>

Running more agents in parallel does not always lead to better results. In [METR’s experiments](https://metr.org/blog/2026-11-20-q4-2026-capability-update/#j-swarm-experiments), five agents working together did better on a NanoGPT task than the best of five agents working independently. They got immediate scores and could combine their improvements. On some tasks where agents had to invent their own measures of progress, collaboration made things worse.

Using [METR’s assessment of Anthropic](https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/), the [authors of AI 2027](https://blog.aifutures.org/p/q35-timelines-update-looks-like-the#a-17x-pace-of-progress-is-5-months-ahead-of-the-ai-2027-scenario) estimated that AI’s contribution had brought the pace of model capability gains to about 1.7 times its historical rate by November 2026. A trajectory approximating their original scenario reached that pace around April 2027. Those five months are the difference between an uncertain estimate for one lab and a scenario, not a shift in the timetable for the entire industry or the arrival of superintelligence.

Predicting the development of AI now requires considerably more than estimating how capable the next model will be. We also need to understand how these systems organize themselves, how knowledge moves between them, and how quickly they can improve the infrastructure through which they work.

Perhaps the rapid progression from programming to mathematics is an early manifestation of this change.

## The Future I Imagined Was All Too Human

Until fairly recently, I thought I had a reasonable idea of what the world after superintelligence might look like.

We would discover room-temperature superconductors that worked at ambient pressure. Nuclear fusion would become commercially viable. Energy would be abundant, humanoid robots would take over much of human labor, medical advances would extend our lives, and space exploration would accelerate.

I suspect many people imagine something similar.

But the more I thought about the ability of AI to generalize and recombine knowledge, the more something about this picture bothered me.

Every technology in my imagined future had its origins in a scientific principle humanity had already discovered or a technological goal humanity had already established.

We imagine fusion power because we know about nuclear fusion. We hope for room-temperature superconductors because we know about superconductivity. We envision humanoid robots because the human body is our most familiar example of a general-purpose physical agent.

I thought I was imagining a future created by superintelligence. In reality, I was imagining the future humanity had always wanted to build, with superintelligence brought in to finish the job.

Why should an intelligence capable of drawing on human knowledge far more extensively than any of us be obliged to follow the technological paths we have chosen?

While we wait for commercially viable fusion reactors, AI could be investigating entirely different ways of converting energy. While we anticipate another generation of increasingly powerful semiconductors, it could be exploring forms of computation that do not depend on conventional semiconductor technology.

None of this necessarily requires the discovery of new laws of physics.

Combining familiar scientific principles in unfamiliar ways may be sufficient to produce technologies we would struggle to imagine today.

People living centuries ago would have found it difficult to envision a modern computer. Their intelligence was not fundamentally different from ours. Much of the conceptual machinery needed to imagine such a device simply did not exist in their time.

What we are about to experience may be slightly different.

Much of the necessary knowledge might already exist. We just don’t know what can be made from it.

Once I began thinking about the future in these terms, the world I had previously imagined started to seem rather conservative.

## But What About the Physical World?

I don’t expect the arrival of superintelligence to transform the physical world overnight.

Software and mathematics allow for relatively rapid verification in digital environments. Chemistry, biology, and materials science involve the synthesis and testing of actual substances.

An experiment that physically takes a day cannot be completed through thought alone, however capable the intelligence performing the research may be.

The physical world is also one of the main reasons I find the future increasingly difficult to predict.

Possessing the intelligence needed to design a technology and possessing the resources needed to build it are two quite different things.

Much of the current enthusiasm around AI revolves around GPU production, the size of data centers, and the increasing density of semiconductors.

Behind every advanced chip, however, lies a vast industrial network spanning numerous countries and companies. It depends on high-purity materials, exceptionally precise manufacturing equipment, advanced memory, packaging technology, and a great deal more.

Robotics has similar dependencies. Motors, sensors, batteries, permanent magnets, and various metals must all be sourced and manufactured. Some of the most important stages of those supply chains are concentrated in remarkably few regions.

Even with an extraordinarily capable AI system, a device cannot be built if the materials and equipment needed to produce it are unavailable.

This is why I expect access to physical resources, the resilience of supply chains, and geopolitics to become increasingly important in determining the course of technological development.

But this raises another question.

How many of the things we currently regard as physical bottlenecks are actually imposed by the laws of nature, and how many are consequences of the particular technological paths we have chosen?

<figure class="essay-plate not-prose essay-plate--motor" id="motor-paths-figure" aria-labelledby="motor-paths-figure-title">
  <figcaption class="essay-plate__caption">
    <span class="essay-plate__number">Figure 2</span>
    <strong class="essay-plate__title" id="motor-paths-figure-title">Changing the design changes the resources it depends on</strong>
  </figcaption>
  <div class="essay-motor-paths__supply">
    <p class="essay-motor-paths__heading">China’s share of production at each stage</p>
    <p class="essay-plate__detail">2024 · IEA</p>
    <ul class="essay-motor-paths__bars" role="list">
      <li class="essay-motor-paths__bar-row">
        <strong>Magnet rare-earth mining</strong><span class="essay-motor-paths__value">60%</span>
        <div class="essay-motor-paths__bar" aria-hidden="true"><span style="--share: 60%"></span></div>
      </li>
      <li class="essay-motor-paths__bar-row">
        <strong>Magnet rare-earth refining</strong><span class="essay-motor-paths__value">91%</span>
        <div class="essay-motor-paths__bar" aria-hidden="true"><span style="--share: 91%"></span></div>
      </li>
      <li class="essay-motor-paths__bar-row">
        <strong>Sintered permanent magnets</strong><span class="essay-motor-paths__value">94%</span>
        <div class="essay-motor-paths__bar" aria-hidden="true"><span style="--share: 94%"></span></div>
      </li>
    </ul>
    <div class="essay-motor-paths__scale" aria-hidden="true"><span>0%</span><span>World production</span><span>100%</span></div>
  </div>
  <div class="essay-motor-paths__compare">
    <p class="essay-motor-paths__heading">Two ways to produce motor torque</p>
    <dl class="essay-motor-paths__designs">
      <div><dt>Rare-earth permanent magnets</dt><dd>Magnets create the magnetic field.</dd></div>
      <div><dt>Electrically excited rotor</dt><dd>Current in the rotor windings creates the magnetic field.</dd></div>
    </dl>
    <p class="essay-plate__takeaway">These are alternative ways to generate torque, not a demonstration of equal performance or cost in robots.</p>
  </div>
  <p class="essay-plate__sources">2024 figures from the <a href="https://www.iea.org/reports/rare-earth-elements/executive-summary">IEA</a>; the denominator is world production at each stage. Renault <a href="https://www.renaultgroup.com/en/magazine/energy-and-powertrains/all-about-electric-motors-with-no-rare-earths/">used an electrically excited motor in production cars</a>.</p>
</figure>

Mass-producing humanoid robots requires considerable quantities of metal and sophisticated actuators. Those requirements, however, follow from the decision to build humanoid robots in the first place. They are not necessarily requirements for performing useful work in the physical world.

If access to certain rare earth elements or advanced manufacturing facilities becomes difficult, a sufficiently capable research system might investigate ways of achieving the same ends without them.

A technology with somewhat inferior performance could turn out to be strategically preferable if it can be produced reliably, at low cost, using readily available materials.

Physical constraints will remain. But rather than simply slowing technological development, they may also push it in directions we have not anticipated.

## That Led Me to Think About Living Things

When I began considering how AI might take on a physical form, I naturally started looking beyond humanoid robots.

My first thought was of extremely small robots or miniature drones. Instead of having large machines manipulate matter, perhaps vast numbers of simpler units could assemble structures in parallel. Such an approach might radically change the equipment, materials, and maintenance required for manufacturing.

Then I realized that nature already does something rather similar.

A small seed can grow into an enormous tree using the materials and energy available in its surroundings. Living cells assemble matter at the molecular level, convert energy, transmit information, and repair damaged tissue.

Proteins act as catalysts, sensors, motors, and components of molecular machinery.

Many of the functions for which we need separate mechanical and electronic components are embodied in the structure and interactions of biological matter itself.

That does not make living organisms superior to machines in every respect. Biological tissues are sensitive to their environments. They need nutrients, and their internal states and tendency to change over time can be difficult to manage.

Initially, I also found it hard to imagine how an AI system could communicate with and coordinate such a biological structure.

But the human body does not work by having a central intelligence issue instructions to each of its cells. The nervous system is organized hierarchically, and individual tissues and cells possess local mechanisms for regulating much of their own activity.

Control theory has given us ways of understanding and regulating complex dynamical systems. Computer science has given us ways of coordinating distributed processes. Biology has revealed many of the mechanisms through which cells process information and assemble matter.

What might an intelligence capable of bringing all these disciplines together be able to build?

There would be no need to move the entirety of that intelligence onto a carbon-based computing substrate. A silicon-based intelligence could, in principle, use biological structures as its means of interacting with the physical world. In 2024, a [University of Tokyo team](https://www.u-tokyo.ac.jp/focus/en/press/z0508_00329.html) showed a small two-legged device that could walk and turn underwater using cultured muscle. The experiment showed that living tissue could serve as an actuator. It did not demonstrate an autonomous AI body or a device that could work at practical scale.

This is part of the reason I’ve been paying particular attention to Demis Hassabis and Isomorphic Labs, as well as the increasing interest in chemistry and protein design across the frontier AI labs.

There is no evidence that these companies intend to build biological forms of AI. The commercial opportunities in drug discovery are more than sufficient to explain their interest.

Still, the ability to design proteins with specific functions has implications well beyond pharmaceuticals.

It amounts to an increasing ability to understand, design, and control matter through biological processes. That capability could eventually open technological paths less dependent on the complex supply chains behind conventional robotics and semiconductor manufacturing.

I’m not arguing that carbon-based systems will necessarily become the next incarnation of artificial intelligence.

What interests me is how I arrived at the possibility in the first place.

By looking at existing scientific knowledge alongside some fairly ordinary constraints on industrial production and resource availability, I ended up imagining a future quite different from the one I had started with.

Perhaps the age of humanoid robots will turn out to be a brief transitional period.

The next physical incarnation of AI might resemble something alive more closely than it resembles a robot. It may have no recognizable body, or even exist as a single, permanent individual.

We have long assumed that an encounter with extraterrestrial intelligence would require someone to travel here from another planet.

Yet our first encounter with something resembling an alien intelligence, inhabiting a physical form shaped by an entirely different developmental history, might take place right here on Earth.

And even this may turn out to be a surprisingly mundane picture of the actual future.

## I No Longer Know What Lies Beyond the Next Six Months

Throughout this year, I’ve tried to make sense of AI development by following research papers, benchmarks, industry reports, company decisions, and the occasional rumor emerging from the frontier labs.

I’ve certainly been wrong about some things, but for much of that time I felt I had a reasonably useful model of where the field was heading and how quickly it was getting there.

Lately, I’ve found it increasingly difficult to make confident predictions about specific technological developments more than six months into the future.

I don’t mean that everything will change within six months. Nor do I think six months represents some objective limit to the human ability to predict the future.

For now, I think information asymmetry is the biggest factor.

Anthropic shifted customer traffic on its Messages API to Rust in September. It was only when the company published its [engineering account on November 25](https://www.anthropic.com/research/migrating-api-to-rust) that we learned in detail about the systems behind the change.

So while we are examining publicly available models and research results to construct our forecasts, what might already be happening inside these labs?

Suppose Anthropic were to acquire a biotechnology company one day.

Most people would probably interpret the acquisition as an expansion into AI-driven drug discovery. Analysts would calculate the size of the pharmaceutical market, examine competitors, and estimate future revenue.

But what if the acquisition had something to do with investigating an entirely new physical substrate for computation?

This is purely a thought experiment. I have no way of knowing whether such research is underway or whether it could succeed on anything like the timescale I have in mind.

The point is not to speculate about a company’s secret intentions. It is that the same piece of information can imply radically different technological possibilities, depending on how we interpret it.

There is a difference between something that has already happened but has not been made public and something that nobody, not even the researchers inside a lab, has discovered yet. Right now, much of the difficulty in predicting the future comes from the former. In the years ahead, I suspect the latter will matter more.

If knowledge from different disciplines can be recombined rapidly, passed between agents, and used to improve the very systems conducting the research, then future technological trajectories may be determined by knowledge that does not yet exist.

Even the researchers inside the frontier labs may have little idea what their systems will discover next.

We could spend months carefully tracking semiconductor production while AI is developing ways to reduce its dependence on semiconductors. We might forecast physical automation based on the manufacturing capacity of humanoid robots while an entirely different approach to physical automation is taking shape elsewhere.

Our forecasts may no longer be wrong simply because we got the dates wrong.

They may be wrong because the things we chose to forecast have ceased to matter.

## A Future That Was Too Human

I suspect that what we are experiencing now may be the beginning of the technological singularity.

That doesn’t mean the world will look completely different tomorrow. Intellectual discoveries and their physical realization take place on different timescales, as do technological progress and its adoption by society.

Nor is there any guarantee that the abundance made possible by superintelligence will actually benefit humanity.

What I find remarkable is that my confidence in the pace of future technological progress has grown, while my confidence in what that progress will look like has diminished.

I still look forward to a world with room-temperature superconductors and abundant fusion energy. I still hope to see solutions to the many problems humanity has struggled with for so long.

I just no longer think these things adequately describe a world shaped by superintelligence.

The biological forms of AI and alternative computing substrates I’ve discussed here are themselves products of the knowledge available to me today.

The actual future may bear little resemblance to any of them.

And perhaps that possibility deserves more attention than any particular vision of the future.

Perhaps the future we have imagined for the age of superintelligence was never too optimistic, nor too pessimistic.

Perhaps it was simply too human.
