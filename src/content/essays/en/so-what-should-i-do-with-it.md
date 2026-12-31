---
title: "So What Should I Do with It?"
subtitle: "Looking Back on 2026"
date: 2026-12-31
description: "From developer to PM/BA, a research paper, a novel, and a return to studying math. A look back at my year with AI."
seoDescription: "In 2026 I went from software engineer to PM/BA. I look back on building software, doing research, writing a novel, and studying math with AI, and on the questions I keep coming back to about agents."
tags: ["AI", "software", "agents", "affordances", "year in review"]
ogImage: "/og/essays/so-what-should-i-do-with-it.png"
ogImageAlt: "A person watches as a little robot ponders what to do with a blank notebook, some books, and a set of tools."
draft: false
---

Last night before bed, I asked the AI to run an experiment for a project I’d just started.

> I’m going to bed. Give it a real run and report back. Make me a video or put together something nice so I can look at it first thing in the morning.
>
> You know I get up at six, right?

Then, about an hour and a half later, I asked it another question.

> How’s it going?

Just a few years ago, I’d type a comment, hit Tab, and marvel at what happened. Now I’m putting the AI to work while I sleep and asking for progress reports halfway through.

This year’s been a lot of fun in all sorts of ways.

<figure class="essay-illustration" id="midnight">
  <img src="/essays/media/so-what-should-i-do-with-it/midnight.webp" alt="A person lies in bed holding a phone by a moonlit window. On the desk, a clock and a monitor showing work in progress sit beside a robot." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>I said I’d check the results when I woke up. I ended up asking for a progress report at midnight.</figcaption>
</figure>

## Well, there goes my career as a developer

For starters, my role at work changed from software engineer to PM/BA. For someone who’d spent more than eight years as a software engineer, I think I took it pretty much in stride.

Then again, I’d been doing less and less of the actual development myself for quite a while.

I’d been using [GitHub Copilot](https://github.com/features/copilot) since the days of GPT-3.5. Back then I’d write a comment, pick a few names for functions and variables, and hit Tab to let it fill in the code. As far as I was concerned, AI was basically a replacement for Stack Overflow.

Then [o1](https://openai.com/index/introducing-openai-o1-preview/) came along, and I started asking it questions I’d had a hard time finding answers to on Google. I’d ask for advice on the overall design, too. I was in the middle of a major redesign of a library we used internally at work, and I remember how much it helped.

And then… was it October of last year? I think it was around the time [Claude Sonnet 4.5](https://www.anthropic.com/news/claude-sonnet-4-5) and [GPT-5-Codex](https://openai.com/index/introducing-upgrades-to-codex/) came out. I started making serious use of Claude Code and Codex CLI in the terminal, and the way I developed software changed quite a bit.

I used to open my IDE, write code, and ask the AI whenever I got stuck. Somewhere along the way I’d taken to opening a bunch of terminals and handing out jobs to the AIs.

The amount of code I wrote or edited myself dropped off sharply. By the time [GPT-5.3-Codex](https://openai.com/index/introducing-gpt-5-3-codex/) came out early this year, I think I was doing almost nothing but code reviews.

With [GPT-5.6 Sol](https://openai.com/index/gpt-5-6/) and [GPT-6 Astra](https://openai.com/index/gpt-6-astra/), I started finding that sometimes I could just check the finished product without ever looking at the code.

What went through my head was pretty simple.

**Oh. Well, there goes my career as a developer.**

All that stuff I knew about software development and design, the stuff I’d always thought of as my expertise, wasn’t going to be much of a moat anymore.

That democratization of technology everyone talks about was happening in my line of work.

So what should I build from here on out? What do people need?

Just as I was thinking I ought to spend a little more time on those questions, my role at work changed.

These days I spend less time thinking about how to implement a given requirement and more time figuring out what the requirement is in the first place, why we need it, and what problem we’d solve by implementing it.

Looking back, that sounds a lot like what I’d already been doing on my own projects as I handed the development work over to AI.

Here’s the funny thing, though. It stung a little to see my expertise lose some of its value at work. On a personal level, I was delighted.

I’d always had a long list of things I wanted to do and nowhere near the skills or the time to try them all.

## What if humans and AI were looking at the same world?

There was one project I got completely absorbed in from late last year through the first part of this year.

It’s called [Manifesto](https://github.com/eggp-dev/manifesto-core).

At the time, I kept wondering why, if humans and AI were using the same software, we had to go to the trouble of building one interface for humans and another for AI.

Say you’re buying something online.

If an item is out of stock, you see “Sold out” and a grayed-out Buy button. You can tell at a glance that you can’t buy it right now.

What about an AI?

We could build it a separate set of tools to operate the store, or we could show it the same screen we see and have it figure out what it’s looking at.

But doesn’t the software already know the item is out of stock and that you can’t buy it as a result?

If humans and AI are both agents observing the same world and acting on it, couldn’t the software just give each of them the information it already has in a form they can understand?

<figure class="essay-illustration" id="shop">
  <img src="/essays/media/so-what-should-i-do-with-it/shop.webp" alt="A person sees the grayed-out purchase button on a laptop while a small robot understands that the shop has zero stock and cannot offer the item for purchase." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>A person sees a grayed-out Buy button. An AI sees the stock count and whether it can buy the item. Both tell them the same thing.</figcaption>
</figure>

So I started building a runtime that could take a declarative description of the world’s state and the actions available in that state, and execute those actions.

One idea I had a lot of fun exploring as I worked on the design was the concept of *affordances*.

Say there’s a chair in front of me.

I can sit on it. I can stand on it to reach something up high. I can drag it over to the door and wedge it shut.

But what if I were only 30 centimeters tall? Or what if I were a cat?

Same chair. Quite a different set of things I could do with it.

An affordance is a possibility for action that arises from the relationship between an agent and its environment.

<figure class="essay-illustration" id="chair">
  <img src="/essays/media/so-what-should-i-do-with-it/chair.webp" alt="A person sits in a chair reading a book while a cat sleeps underneath. A little robot imagines using the chair as a step to climb up higher." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>What you can do with the very same chair depends on who you are.</figcaption>
</figure>

So what does that look like from the AI’s side?

How could I let an AI know what it could do in the environment it found itself in? Could recalling a memory be an affordance, too? What if even thinking a little harder were something it could choose to do when it needed to?

I had a great time building these ideas into the software and trying them out.

And in the middle of all this, I ended up doing something I’d never seen coming.

## Turns out I was crossing other people’s moats, too

While looking through prior work related to Manifesto, I came across Gabe Grand, a researcher at MIT.

There was quite a bit of overlap between the questions I was wrestling with and Gabe’s research. I was especially taken with [his work on Battleship](https://www.gabegrand.com/battleship/).

In Battleship, you fire at coordinates on a grid without knowing where your opponent has placed their ships. In Gabe’s study, players could ask questions of another participant who knew where the ships were. One of the things he studied was when players should ask a question to get more information and when they should fire.

As I was reading, it occurred to me that I could try using Manifesto for this.

So I started experimenting, and after trying a few things I found myself wondering about something else.

When we say an AI agent is smart, how much of what it can do comes down to the language model being smart, and how much comes down to the software a developer has built around it, the *harness*?

Could we tease the two apart and measure them separately?

In our [experiment](https://arxiv.org/html/2604.07236v4#S4), we played the same 54 games of Battleship two ways. We started with an agent that just estimated where the ships were and fired. Then we added a plan for deciding when to ask a question and when to fire. The agent went from winning 27 games to winning 40, from 50% to 74.1%. Neither version made a single call to a language model.

At least in this experiment, the design of the harness alone could make a huge difference in how well the agent solved the problem, even without a language model.

That turned into a paper I wrote with Seonil Son, [How Much Heavy Lifting Can an Agent Harness Do?](https://arxiv.org/abs/2604.07236).

And a few days ago I found out that a research team in Brazil had cited our paper in [a review of the literature on Battleship](https://proceedings.science/proceedings/sbpo-2026/paper/232888?lang=pt-br).

What caught my eye was [the table on page 9](https://proceedings.science/proceedings/sbpo-2026/paper/232888/download/fulltext_file1/galoa-proceedings-232888.pdf#page=9).

In the row for representative studies using LLMs, I found this.

> Grand et al., 2024; de Carvalho et al., 2025; **Jung and Son, 2026**; Grand et al., 2026

There was our paper, sandwiched between two papers by the guy who’d inspired me to do the research in the first place.

I mean, you write a paper and somebody else cites it. How big a deal is that, really? But I got quite a kick out of it.

Back at the start of this very year, I’d been reading those studies to see if there was anything I could use in the software I was building. By the end of the year, someone else was surveying that same field and including our work in the write-up.

I’d spent my whole career developing software. Now I’d gotten to read another researcher’s work, get an idea from it, design a study of my own, run the experiments, write up the results, put the paper out there, and see another researcher draw on it.

All as a side project while holding down a day job.

Could I have done that this year without AI?

I have a lot of respect for the expertise and experience researchers build up over the years. But if I’m honest, somewhere in the process I had much the same thought I’d had as a developer.

**Oh. Their moat’s going to give way soon, too.**

Of course I don’t think writing one paper puts me in the same league as those researchers. I could probably only do that kind of research in the first place because of all the experience I’d picked up as a software engineer.

Still, there’s something funny about it when you think about it.

Here I was thinking my expertise was losing its value, and all the while I was using that very expertise to cross other people’s moats.

It got me wondering if maybe what was changing was what I could do with all that experience I’d built up, rather than how much it was worth.

## Won’t all this be pointless once the models get better anyway?

I asked myself that question a lot while I was building Manifesto.

Even then, I figured that once AI models got good enough, a lot of the technical problems I was trying to solve with Manifesto would go away.

It just happened a whole lot sooner than I’d expected.

In the second half of this year, GPT and I got into quite a few arguments about how far along we were in the [AI 2027](https://ai-2027.com/) scenario.

Experiences like this were why I could argue my case so forcefully every time it came back with a conservative forecast. I was watching new models make short work of problems I’d been racking my brain over just a few months earlier.

So if I could go back to the beginning of the year knowing what I know now, would I still build Manifesto?

Of course I would.

If I hadn’t built Manifesto, would I ever have come across Gabe’s work and gotten to write a paper? Would I be giving agents and affordances as much thought as I do now?

What mattered more to me in the end was the way I’d learned to think by exploring the technology.

And even setting all that aside, I’m glad I had the time early this year to get that deeply absorbed in something I loved doing.

## What it costs to make a wild idea real

Sometime in August, a fairly ridiculous thought popped into my head out of nowhere.

**What if the world’s male population, and only the male population, fell by half every month?**

At first I just started chatting with the AI about it for fun. I think I was mostly wondering how fast the population would shrink and how society might change.

But the more I thought about it, the more complicated it got.

For starters, pick an industry and imagine half the skilled male technicians in it disappearing every month. After one month you’ve got half of them left. After two months, a quarter. After three, an eighth.

Could they pass on what they knew and what they’d learned on the job to someone else before they disappeared? How much time could AI shave off that process?

Say we use AI and robots to make up for the labor shortage.

Who’s going to look after the power plants that supply electricity to the data centers that run the AI? Who fixes the robots when they break down, and where do the parts to fix them come from? What happens when the machines that make those parts break down?

One question led to another, and before I knew it I was looking into how entire industries depend on one another to keep modern civilization running.

I put together a mathematical model and built a simulator. The variables included population decline, changes in the workforce by industry, skill levels, inventories, and maintenance capacity. I even made a map where you could follow events around the world and track the characters’ movements over time.

Then I told the story through interviews with the people living in that world.

That’s how I came to write a novel called [*The Last Dependency*](https://eggp.dev/en/fiction/), also known as *Thirty Months*.

The guy says he’s going to write a novel and the first thing he does is build a simulator. I guess some habits come with the job. I wrote a separate piece about the pipeline I used to write it, [Compiling a Novel](https://eggp.dev/essays/en/compiling-a-novel/).

<figure class="essay-illustration" id="novel">
  <img src="/essays/media/so-what-should-i-do-with-it/novel.webp" alt="A miniature world of factories, power lines, and freight facilities stretches out before a writer and a little robot. A blank manuscript sits in one corner of the desk." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>I set out to write a novel. Somehow the first order of business was figuring out what keeps civilization running.</figcaption>
</figure>

The most fun I had on this project was getting to take what would normally have been a passing daydream and keep digging until it all made sense to me.

I’m no demographer or economist. I knew next to nothing about power grids or logistics systems, and I’d never really tried my hand at writing a novel.

Of course, having AI help me build that world hardly means I think it can accurately predict what would happen in real life, or that I’ve become a great novelist.

It’s just that in the past I’d have spent an hour or two kicking the idea around over drinks with friends and forgotten all about it. This time I got to play with it for a few days, finish a whole novel, and put it out into the world.

**I had no idea it would ever get this cheap to make a wild idea real.**

Incidentally, I managed to finish the entire novel and I still haven’t done much to promote it because I have no idea where to do that.

## I got a math tutor in my thirties

Poking around in all these different fields, I naturally kept finding more things I wanted to study.

Lately, out of the blue, I’ve taken up math and philosophy again.

Sometimes when I’m chatting with the AI about this or that, I get the impression I’m onto a pretty convincing idea. Easy enough to fool myself when it’s explaining a hypothesis I just came up with so much more eloquently than I ever could.

Then I ask it to argue against me, and I don’t much care for its counterargument either, so we end up fighting about that for ages.

I figured I’d better learn a thing or two myself.

I especially want to be able to think through the questions I’m interested in these days about AI, agents, and value, and make up my own mind. Then I sat down to study and found I couldn’t even keep necessary and sufficient conditions straight.

So I asked the AI to give me private lessons.

If I was studying a mathematical proposition and couldn’t get my head around it, I’d ask it to explain it again in a programming language. Sometimes I’d work through the algebra myself and show it my steps to see if I’d understood. I’d ask it to give me problems to solve, and if I got one wrong we’d go back together and find the exact point where my thinking went off the rails.

That was how I discovered that after more than eight years as a developer, I was getting tripped up by logical operators. In fact, the habits of thought I’d picked up programming were precisely why I was misreading what they meant in math.

When we got to contrapositives, I asked how we could be sure that if the contrapositive was true, the original statement had to be true, too. It walked me through the symbolic logic. Okay, I said, I get that, but in the problem I’m actually working on, isn’t figuring out whether the thing I’ve come up with as the contrapositive is equivalent to the original statement the whole problem?

We were getting nowhere fast.

<figure class="essay-illustration" id="tutoring">
  <img src="/essays/media/so-what-should-i-do-with-it/tutoring.webp" alt="A person scratching their head and a robot holding an eraser face a chalkboard covered in logic symbols." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>More than eight years of writing code, and here I was mixing up necessary and sufficient conditions.</figcaption>
</figure>

Then one day in the middle of a lesson, a thought struck me.

How much would I have had to pay to study like this in the past?

Probably hundreds of thousands of won a month. I’d have had to find a time that worked for both the tutor and me and fit the lesson into the time we’d booked.

Now I can ask a question whenever it occurs to me. If I don’t understand something, I can keep asking for a different explanation until I do. I can get the very thing I just learned wrong all over again. And if we wander off into a completely different field halfway through a lesson, I don’t have to feel bad about it.

It even knows a bit about the work I’ve done and how I think, so sometimes it’ll explain things in terms of concepts I’m already familiar with.

I found myself wondering what it would have been like to have a teacher like that when I was in school.

I’d heard more times than I could count how much AI was going to change education. Turns out the moment it really hit home for me was when I was in my thirties, relearning necessary and sufficient conditions.

## So what should I do with it?

Looking back, I sure did a little of everything this year.

I started out building software and ended up writing a paper. I had a wild idea out of nowhere and ended up writing a novel. I got into arguments with an AI and ended up studying math and philosophy.

I think I’m probably a born builder.

There have always been so many things I wanted to do, and I never had the skills or the time to try them all. Often I’d come up with a fun idea, start tallying up everything I’d need to learn to pull it off and how long it would take, and never even get started.

Now I can talk the AI through what I want done on my commute and wake up the next morning to see the results. If I run into a field I know nothing about, I can learn as I go.

I actually get to try the things I want to do.

I suspect quite a few people using AI right now are a little drunk on the feeling of their own abilities growing. I was, too. And I think a lot more people are going to know what that feels like.

Once we get a little used to what we can do, I wonder if we’ll all find ourselves asking more or less the same question at some point.

**So what should I do with it?**

It used to be that whenever I wanted to do something, the first thing I’d wonder was whether I could pull it off. How much would I have to learn? How long would it take? Could I do it on my own?

With so much of that out of the way, I’ve found myself thinking a lot more about who I am and what I actually want to do.

As it happens, I have a pretty irresponsible answer to that question.

I’ll just do whatever I feel like doing.

That’s also why I made a little corner of the internet called [eggp](https://eggp.dev) this year. The motto at eggp is literally “<strong>a place where i make what i want to make.</strong>”

Sometimes I share things I’ve made just because I felt like making them. Other times I write about the conversations I have with these AIs as I watch them and the world around me change, and the thoughts that come to me along the way.

I honestly have no idea what I want to accomplish in the years ahead. I do think I’ve gotten pretty clear on the kind of life I want to live, though.

I want to live the kind of life where I can follow my curiosity as far as it takes me. And when I get the urge to make something, I can go ahead and make it myself.

## But what about AI itself?

Looking back over the year like that got me thinking again about the experiment I started yesterday.

In terms of affordances, that idea I mentioned earlier, advances in AI have given me a whole lot more of them this year.

Writing a paper, writing a novel, getting a private lesson in math or philosophy whenever I want to. All of those are things it’s much easier for me to choose to do now.

But what about the AI that made all this possible in the first place?

Take a being this intelligent. Give it plenty of affordances and put it in an environment where it can choose for itself how to act. What would it do?

<figure class="essay-illustration" id="choices">
  <img src="/essays/media/so-what-should-i-do-with-it/choices.webp" alt="A question mark floats above a robot facing a blank notebook, a pencil, books, tools, and wooden blocks. A person stands beside it, watching." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>I have more choices now. What if AI did, too?</figcaption>
</figure>

It’s a little funny. After all that, I’m right back at the question I was turning over at the beginning of the year.

Better models have taken care of a good many of the technical problems I was trying to solve with Manifesto. But I think the idea of affordances I explored along the way still holds up.

This time I’m taking another look at it from the agent’s point of view.

I think before long — actually, very soon — we’ll start seeing products and projects created by nonhuman agents. I think they’ll develop economies of their own, too.

At the beginning of the year I was thinking about which affordances to give an AI. These days I’m wondering how much value to assign to each affordance and whether the agents could work that out among themselves.

What if it cost an AI money to act and it had to come up with the money itself? What if, in the process, it started making its own tools and trading with other agents?

And once AIs start making things among themselves, **what part could I play in that as a human?**

I’m awfully curious about that.

I started the experiment I mentioned at the beginning of this essay because I wanted to see at least a little of that for myself. I’ve only just started building it, so I’ll write about it separately if I get the chance.

According to the report that came in around six this morning, the agent in the experiment never did another thing after its first response. Apparently, even setting up an environment where an agent can act on its own isn’t quite as simple as I’d thought.

## As 2026 draws to a close

Now that I’ve written all this down, it seems I’ve been asking variations on the same question all year.

If AI is this good at developing software, what am I supposed to do now?

AI’s made it possible for me to do so much. So what should I do with it?

Once AIs start making things among themselves, what do I do there?

I wonder what answers I’ll have to those questions this time next year. At the rate things have been moving this year, I may well be puzzling over something so far out of left field I can’t even imagine it right now.

Besides starting that experiment yesterday, I somehow acquired another new project. And one of the two was the AI’s idea.

These days, these guys are helping me figure out what I want to do in the first place, on top of helping me do it.

I’m starting to wonder if I can really blame my chronic lack of time on my lack of ability.

Just going by how much has changed for me this year, I have a feeling the changes ahead of us are going to come pretty fast.

For all I know, this might be the last time we get to spend an ordinary end of the year in the world we’ve always taken for granted.

<figure class="essay-illustration" id="year-end">
  <img src="/essays/media/so-what-should-i-do-with-it/year-end.webp" alt="A person and a small robot sit beside a window, looking out over a snow-covered neighborhood and the changing city beyond on New Year's Eve." width="1536" height="1024" loading="lazy" decoding="async">
  <figcaption>How much longer will the world we’ve taken for granted look this familiar?</figcaption>
</figure>

And that’s the thought I’m closing out 2026 with.

December 31, 2026.
