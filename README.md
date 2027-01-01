<div align="center">

# 📡 GestCode MCP · free

**Stop checking every AI launch by hand. Your AI asks the radar for you.**

A free MCP server for Claude Code, Cursor, Codex and VS Code: what came out this week in AI coding tools, skills,
rules and security, each with a blunt verdict (✅ worth it · ⚖️ depends · 💨 hype) and its sources.

🚀 **Launch: Monday, January 4, 2027, 18:00 (Madrid)** · [gestcode.com](https://gestcode.com)

</div>

---

## ✨ What you get for free

| | Free | Paid plans |
|:-:|---|---|
| 📰 | Radar headlines, any time (`whats_new`, `list_setups`) | ✔ |
| 🗓️ | **1 full weekly report** (`weekly_report`): every item of the week with verdict, text and sources | ✔ unlimited |
| 🔎 | | Single items on demand (`read_news`), 60 to 300 a month |
| 🤖 | | Setup guides with a ready prompt for your own AI (`get_setup_prompt`) |
| 🧩 | | 100+ ready-made layouts with code (dashboards, landings, mobile, widgets), through the MCP on the yearly plan |

Every answer comes back as a ready report: emojis, tables and fixed sections, in English, Portuguese or Spanish
(your AI translates to any other language). Example: [examples/weekly-report.md](examples/weekly-report.md).

## ⚡ Connect in one minute

> ⏳ Free keys open with the launch, **January 4, 2027, 18:00 (Madrid)**. Star or watch this repo to get the signal.

**1. Get your free key.** Sign in at [gestcode.com/login](https://gestcode.com/login), open **My account** and press
**Create key**. It starts with `rl_` and is shown only once.

**2. Add it to your tool.**

<details open><summary><b>Claude Code</b></summary>

```bash
claude mcp add --transport http --scope user gestcode https://gestcode.com/mcp --header "Authorization: Bearer rl_..."
```
</details>

<details><summary><b>Cursor</b> · <code>~/.cursor/mcp.json</code></summary>

```json
{
  "mcpServers": {
    "gestcode": {
      "url": "https://gestcode.com/mcp",
      "headers": { "Authorization": "Bearer rl_..." }
    }
  }
}
```
</details>

<details><summary><b>Codex</b> · <code>~/.codex/config.toml</code></summary>

```toml
[mcp_servers.gestcode]
url = "https://gestcode.com/mcp"
bearer_token_env_var = "GESTCODE_KEY"
```
Then `export GESTCODE_KEY=rl_...`.
</details>

<details><summary><b>VS Code</b> · <code>.vscode/mcp.json</code></summary>

```json
{
  "servers": {
    "gestcode": {
      "type": "http",
      "url": "https://gestcode.com/mcp",
      "headers": { "Authorization": "Bearer ${input:gestcode-key}" }
    }
  },
  "inputs": [{ "id": "gestcode-key", "type": "promptString", "description": "GestCode key (rl_...)", "password": true }]
}
```
</details>

All files are also in [examples/](examples/).

**3. Ask your AI.**

> 💬 "What's new in AI coding this week?"
> 💬 "Give me this week's GestCode report."
> 💬 "Any security alert about MCP servers lately?"

## 🩺 Check your key

No install, Node 18 or newer:

```bash
GESTCODE_KEY=rl_... node check.mjs
```

It says hello to the server, lists the tools your key opens and prints the latest headlines. It never spends your
weekly report.

## 🔐 Good to know

- 🔑 The key goes only in your tool's config or an environment variable. Never commit it. If it leaks, make a new one
  in My account and the old one stops working.
- 🧾 The free report renews every Monday (ISO week). Asking again in the same week is free.
- 🛰️ Everything runs on our server; this repository only holds setup files and the checker, under the MIT licence.
- 🧪 Every radar item is reviewed by a person before it goes out, and cites its sources. Still, check the date: this
  field changes every week.

## 🇧🇷 Em português

MCP grátis da GestCode: manchetes do radar de IA quando quiser e **1 relatório completo por semana**, com veredito e
fontes. A partir do lançamento, crie a chave grátis em [gestcode.com](https://gestcode.com) (Minha conta) e use os comandos acima. Lançamento:
**segunda, 4 de janeiro de 2027, 18:00 de Madri**.

## 🇪🇸 En español

MCP gratis de GestCode: titulares del radar de IA cuando quieras y **1 informe completo por semana**, con veredicto y
fuentes. Desde el lanzamiento, crea tu clave gratis en [gestcode.com](https://gestcode.com) (Mi cuenta) y usa los comandos de arriba.
Lanzamiento: **lunes 4 de enero de 2027, 18:00 de Madrid**.

---

<div align="center">

Made by [GestCode](https://gestcode.com) · ⭐ Star the repo to follow the launch

</div>
