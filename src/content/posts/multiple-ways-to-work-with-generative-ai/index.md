---
title: Multiple Ways to Work With Generative AI
description: 'A high-level mental model of the ways to work with generative AI: who holds the plan, what each mode suits, and when to stay close to the work.'
published: 2026-12-28
tags:
  - ai
  - ai-agents
  - software-engineering
---

In [From Prompting to Orchestrating](/posts/ai-orchestration) I wrote about going from prompting AI to orchestrating it. After that I [gave two agents names and jobs](/posts/ai-agents-workflow) and let them work on my product.

Since then there are even more ways to work with generative AI. The vendors build different modes into their harnesses, the tools around the models, partly to make up for what the models can't do yet. I got confused about which one to use for what, mostly about when a chat harness suits best and when a bot is the better option.

I don't think there's one best interface. It depends on the task and what's at stake. For everyday tasks, I'd like a single assistant that I can ask for anything, and that works out the rest. For critical work, I want to be closer to the sessions or bots that do it, so I can steer it right.

So it helps to have a good mental model of the modes, and that's what this post is for. I keep it at a high level.

## A Few Words First

- **Model:** the generative AI itself, like Claude or GPT. On its own it can only answer.
- **Harness:** the tool around the model, like Claude Code or Codex. It gives the model access to files and tools, and runs the agents.
- **Agent:** a model in a harness that works on a task step by step until it's done.
- **Swarm:** several agents that work on the same job, led by one of them.
- **Bot:** an agent that keeps running. It has a role, a memory and logins, like an assistant.

## The Modes

The blue tag in the diagrams shows who holds the plan. The vendors' features change often, so see the lists of them as a snapshot.

### 1. Chat

![Diagram of a chat: you hold the plan and sit between the model and your work](./chat.webp)

You ask, you read, and you carry the answer to where it's needed.

**Suits:** questions, drafts and thinking out loud.

**Vendors:** Anthropic ([Claude](https://claude.com/product/overview)), OpenAI ([ChatGPT](https://chatgpt.com/overview)), Google ([Gemini](https://gemini.google/about/)), xAI ([Grok](https://grok.com)), Meta ([Meta AI](https://ai.meta.com/meta-ai/)).

### 2. Agent session

![Diagram of an agent session: you talk to one agent, which holds the plan and works directly on your work](./agent-session.webp)

One agent works on one task, with tools, until it's done. You follow along and correct it on the way. The [Ralph Wiggum technique](/posts/ai-orchestration#enter-the-ralph-wiggum-technique) from my orchestration post belongs here, and something close to it is now built in, like [`/goal`](https://code.claude.com/docs/en/goal) in Claude Code.

**Suits:** one piece of work with a clear end.

**Vendors:** Anthropic ([Claude Code](https://code.claude.com/docs/en/overview), [Cowork](https://claude.com/docs/cowork/surfaces)), OpenAI ([Codex](https://github.com/openai/codex)), Google ([Antigravity](https://antigravity.google/docs/), [Jules](https://jules.google/docs/)), xAI ([Grok Build](https://docs.grok.com/build/overview)).

### 3. Sessions side by side

![Diagram of sessions side by side: you hold the plan and talk to three separate agents, which each work on your work](./side-by-side.webp)

You start a few agents and hand out the work yourself. You are the coordinator.

**Suits:** a few independent tasks, when you already know how to split them.

**Vendors:** Anthropic ([agent view](https://code.claude.com/docs/en/agent-view) in Claude Code), OpenAI ([parallel projects](https://learn.chatgpt.com/docs/app) in the ChatGPT desktop app), Google ([concurrent tasks](https://jules.google/docs/usage-limits/) in Jules), xAI ([dashboard](https://docs.grok.com/build/features/dashboard) in Grok Build).

### 4. Orchestrated swarm

![Diagram of an orchestrated swarm: you talk to one coordinator, which holds the plan and runs three workers that do your work](./swarm.webp)

You give a goal to one agent, and it splits the work, starts the workers and reports back.

**Suits:** bigger work with many pieces, and an end you can check.

**Vendors:** Anthropic ([Projects](https://code.claude.com/docs/en/claude-projects) and [agent teams](https://code.claude.com/docs/en/agent-teams) in Claude Code), OpenAI ([subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents) in Codex), Google ([Swarm](https://antigravity.google/docs/swarm/) in Antigravity), xAI ([Projects](https://docs.grok.com/build/agents-window/agent/projects) in Grok Build), Cognition ([managed Devins](https://cognition.com/blog/devin-can-now-manage-devins)).

### 5. Scripted workflow

![Diagram of a scripted workflow: you start a script, which holds the plan and runs the same steps with many agents that do your work](./workflow.webp)

The plan moves into code. An agent writes a script, and the script starts the workers. A swarm splits one job into different tasks. A workflow runs the same steps over many items, and it can have agents check each other's results.

**Suits:** the same steps many times, like a big migration, and work you want to run again.

**Vendors:** Anthropic ([dynamic workflows](https://code.claude.com/docs/en/workflows) in Claude Code), Google ([dynamic workflows](https://antigravity.google/docs/dynamic-workflows/) in Antigravity), xAI ([workflows](https://docs.grok.com/build/features/workflows) in Grok Build).

### 6. Bot

![Diagram of a bot: a full assistant with its own plan, memory, computer and logins, which works directly on your work. A clock, a message or an event wakes it up, and it talks to you now and then](./bot.webp)

A bot is a full assistant, with a memory, a computer to work on and logins to the tools it needs. You give it a role instead of a task. A clock, a message or an event wakes it up, and it can hand building work to a session or a swarm.

It acts when you're not looking, so decide whose name it acts in. If it works for a team, I'd give it [its own account](https://claude.com/docs/claude-tag/concepts/agent-identity) with less access than you have yourself. Anything that sends, pays or deletes should wait for a person.

**Suits:** a lasting role, like watching, following up and sorting what comes in.

**Vendors:** Anthropic ([Claude Duet](https://claude.com/resources/articles/claude-duet-waitlist-lifted), and [Claude Tag](https://claude.com/docs/claude-tag/overview) in Slack), OpenAI ([dots](https://openai.com/index/introducing-dots/)), Google ([Gemini Spark](https://blog.google/intl/en-au/products/explore-get-answers/gemini-spark-australia/)), xAI ([Grok Bot](https://docs.grok.com/grok-bot/overview)), Meta ([Muse](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/)), open source ([OpenClaw](https://github.com/openclaw/openclaw), [Hermes Agent](https://hermesagent.com/docs)).

### 7. Team of bots

![Diagram of a team of bots: three bots, each with a plan of its own, pass work to each other and work directly on your work, and you talk to them now and then](./team-of-bots.webp)

Several bots, each with its own role and memory, that can pass work between them. A swarm is gone when the job is done. A team stays.

You can talk to all of them, like I did with [Max and Zoe](/posts/ai-agents-workflow) (two agents from a previous post). Or you can talk mostly to one, a chief of staff, who hands out the work to the others. I see people do this differently, and as far as I know there's no best practice yet. The vendors don't agree either. OpenAI gives you [a single dot](https://openai.com/index/introducing-dots/) for now. With Grok Bot you can have [several bots](https://docs.grok.com/grok-bot/bots), talk to each of them, and put them in [a group chat](https://docs.grok.com/grok-bot/chat-and-collaboration) together.

**Suits:** several lasting roles that need different knowledge, like development and marketing.

**Vendors:** xAI ([group chats](https://docs.grok.com/grok-bot/chat-and-collaboration) in Grok Bot), open source ([team preset](https://docs.openclaw.ai/concepts/multi-agent) in OpenClaw, [bot mode](https://hermesagent.com/docs/user-guide/bot-mode) in Hermes Agent, [Paperclip](https://github.com/paperclipai/paperclip)).

## Loops and Graphs

A lot of the talk this year has been about [loops](https://addyosmani.com/blog/loop-engineering/) and then [graphs](https://www.louisbouchard.ai/graph-engineering-explained/). A loop is an agent that works, checks the result and goes again until it's done. A graph is several loops connected to each other.

The modes fit well with that. An agent session is a loop, and a bot is a loop that never ends. Swarms and workflows are graphs. For everyday tasks, you shouldn't have to care about any of this.

## When One Is Enough, and When It Isn't

For everyday tasks, picture one assistant on top of it all. You give it a task, and it picks the mode for you. Today's bots are the start of this, and many harnesses already pick a mode based on the task. I assume the models will get smarter, and that the harnesses will run agents in parallel fully on their own.

When the work is critical, one assistant in front isn't enough for me. Then I want to be close to the sessions or bots that do the work, so I can steer before a small mistake becomes a big one.

So what's left for you to choose is how close to be. However many agents do the work, you decide when it's done.

<style>
  article img {
    border: none;
  }
</style>
