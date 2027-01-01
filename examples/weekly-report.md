# 🗓️ Weekly report · W2027-01

📊 **2** items

# 🆕 Opus 5.6 and Sonnet 5.6 are now the Claude Code default

> A new default model is no reason to party or panic: measure it on your own repo before you believe the chart.

| | |
|---|---|
| ⚖️ Verdict | **depends** |
| 🏷️ Kind | news |
| 📅 Date | 2026-12-21 |
| #️⃣ Tags | `#claude` `#models` `#cost` `#opus` `#sonnet` |

**What it is.** In version 2.1.354 (2026-12-21) Claude Code made Claude Opus 5.6 (`claude-opus-5-6`) and Claude Sonnet 5.6 (`claude-sonnet-5-6`) the default on most plans and providers. The changelog says: 1M context, Opus at US$4/US$20 per million tokens (input/output), Sonnet at US$2/US$10.

**Verdict: depends.** If you pay per API call, the default changed under you and so will your bill. On a subscription the real question is different: does the new model solve your tasks with fewer rounds? No announcement answers that for you.

**What to do.**
- Pin the model in projects where cost or repeatability matter (`/model` or `model` in settings) instead of letting the default decide.
- Run the same 3 real tasks from your repo on both models and compare passing tests, time and tokens.
- 1M context is not an invitation to dump the whole repo: a big messy context still gives messy answers.

### 🔗 Sources

- https://code.claude.com/docs/en/changelog

---

# 🆕 Claude Code can now subscribe to MCP server events (beta)

> The agent stops asking "anything new?" every minute. Good, if the server on the other end deserves your trust.

| | |
|---|---|
| ⚖️ Verdict | **depends** |
| 🏷️ Kind | news |
| 📅 Date | 2026-12-16 |
| #️⃣ Tags | `#mcp` `#claude` `#events` `#agents` |

**What it is.** In 2.1.349 (2026-12-16) Claude Code added subscribing to events from MCP servers, an opt-in beta on Pro, Max and Ultra. Instead of polling, the agent is told when something happens (a build finished, a comment arrived).

**Verdict: depends.** If you had your agent looping to check things, this saves tokens and patience. But an event is text that lands in your session unasked: from a third-party server it is one more door for prompt injection.

**What to do.**
- Turn it on only for your own servers or vendors you already trust with your code.
- Treat event content as data, never as orders: keep approval on for actions that reach outside the repo.
- It's a beta: don't build a production flow on it without a plan B.

### 🔗 Sources

- https://code.claude.com/docs/en/changelog

---

🎁 Free plan: 1 query every 10 days (the radar report or one layout's code).
🚀 Want to be a Founder? Keys 1 to 100, with the MCP for life: https://gestcode.com/#planos
