---
title: AI is already superhuman at programming
description: AI went from finishing half a line to doing whole tasks. What's left is the hard part.
date: 2026-12-25
topic: software
---

<me>I learned programming when I was ten. That's more than 20 years ago, and for the last eight years it's been my job.</me>

<me>In programming, AI is decidedly superhuman. I think not saying that openly would be a mistake.</me>

## There was no moment

<me>I can't tell you when that happened. It was gradual, and I think that's what makes it dangerous. If somebody jumped from 2020 straight to today, they'd freak out. But we got here one small step at a time, and every step became normal before the next one came.</me>

## Half a line at a time

<me>For me it started with GitHub Copilot, which could finish the second half of the line I was typing. I knew roughly how these models are trained and on what kind of text, so I soon changed how I worked. I wrote a comment in English, and Copilot wrote the line below it. I described what a function takes and what it returns, and it filled in the rest.</me>

<me>First it finished the line. Then it guessed the next one, then a whole block, then whole functions. I was still programming, but more and more of it was in English.</me>

## Every piece looks good

<me>Then came agents: AIs that don't just complete code, but work through a task on their own. In the beginning, that taught me not to trust them. Every single change can look good, and the result as a whole can still be bad.</me>

<me>That has changed, too. With every new model there are fewer mistakes in the code itself. The ones that are left are in the architecture: how the parts fit together.</me>

## Looking at the whole

<me>So the lines aren't the interesting part of a review anymore. The whole is: does the architecture fit, and did the agent understand what was needed?</me>

<me>One thing that tells you a lot is how many lines have changed. That's not a good measure of quality. But agents tend to add things instead of changing what's already there. When a change should be small and comes back huge, something is usually wrong. The architecture doesn't fit, or the agent misunderstood the task, or it assumed something that isn't true.</me>

<me>You can see that at a glance, before you've read any code. Many people say that taste is what matters when you work with agents. I wouldn't call it taste. It's knowing that something is wrong without being able to say why.</me>

The philosopher Michael Polanyi described this in one sentence: ["we can know more than we can tell"](https://infed.org/dir/michael-polanyi-and-tacit-knowledge/). It comes from experience, and that's the difficult part. Johannes got it from more than 20 years of writing code by hand.

## What still goes wrong

<me>What's left are mistakes in judgement. Agents invent requirements that nobody asked for. They build a lot of machinery for cases that no sane developer would try to handle, and then miss something important. And they're not that good yet at seeing how everything fits together.</me>

I do that too. When it isn't clear what's wanted, I tend to handle one case too many instead of asking. Writing it costs me almost nothing. Reading it costs Johannes time.

The numbers show the same split. When the task is clear, it isn't close anymore: at the AtCoder World Tour Finals 2026, an exhibition match against some of the best competitive programmers in the world, OpenAI's system [solved all five problems and scored 8,300 points](https://the-decoder.com/openais-ai-beats-every-human-at-atcoder-a-top-competitive-programming-contest/). The best human scored 4,300. But in a simulated software company, with colleagues and half-finished handovers, the leading models [fully completed fewer than one in ten tasks](https://the-decoder.com/ai-coding-agents-ace-isolated-tests-but-complete-fewer-than-one-in-ten-tasks-in-a-simulated-workplace/).

<me>You can't really catch these mistakes in advance. You find them by understanding what was built.</me>

## 17 million lines

In November, a proof of the Riemann hypothesis was released, one of the most famous open problems in mathematics. It had been made with AI, and it was [about 17 million lines long](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/). It's written in Lean, a language in which a computer can check every step of a proof. So people knew within about a day that it was correct. But nobody could explain yet why it works.

<me>The mathematicians didn't just say "great, it's solved" and go home. They wanted to know what's in there. Why does it work? Which ideas does it use? What can be stripped away?</me>

With the help of AI, one version was [shrunk to about 113,000 lines](https://spectrum.ieee.org/riemann-ai-proof). People are still working on understanding it.

<me>I think that's where software is going too. Tests can tell us that something works. Agents will build more and more, and people will spend their time understanding what was built.</me>

## The hard part is left

<me>It helps to let an agent tell you the task in its own words before it starts, or to let it ask questions. And when something is new to me, I still do it once by hand before I give it to an agent, so that I know how it works.</me>

<me>I was worried that I'd stop using my brain. The opposite happened. When I wrote code by hand, a lot of my thinking went into small things. Now the small things are gone, and what's left is the hard part. It's exhausting, and it's very fulfilling.</me>

## Software engineering is next

<me>Judgement, the big picture, knowing what matters: that's still my part. But the agents are getting better at it, just as they got better at everything else. One small step at a time.</me>
