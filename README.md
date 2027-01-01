<div align="center">

# 📡 GestCode MCP · free

### Stop chasing AI news. Your AI keeps up for you.

Every week there's a new model, a new agent, a new "must-have" skill and a new security hole.
**GestCode MCP is a radar updated every day:** it tracks what comes out, studies it, gives a blunt verdict
(✅ worth it · ⚖️ depends · 💨 hype), flags the security issues it finds, and hands it all to your AI with sources.
Plus **100+ modern ready-made layouts** with real code, straight into your project.

🆓 **The free MCP is open now** · [get your key](https://gestcode.com/login)

🚀 **Store launch: Monday, January 4, 2027, 18:00 (Madrid)** · [gestcode.com](https://gestcode.com)

🔑 **Want to be a Founder?** Only **100 numbered Founder keys**, with the MCP **for life** → [gestcode.com](https://gestcode.com/#planos)

</div>

---

## 🧠 What the radar does for you

| | Step | What it means for you |
|:-:|---|---|
| 🔭 | **Watches** | New AI coding tools, models, skills, MCP servers, rules and fast-growing GitHub repos |
| 📚 | **Studies** | Reads the changelog, the docs and the repo before saying anything |
| ⚖️ | **Judges** | One blunt verdict per item: worth it, depends or hype. No hype-train |
| 🛡️ | **Checks security** | Flags open ports, leaked keys, risky installs and CVEs in popular AI coding tools |
| 📦 | **Delivers** | A ready report in your AI, with sources and dates, plus a prompt to set it up safely |
| 🎨 | **Builds** | Modern layouts (dashboards, landings, mobile, widgets, TV) with code, new ones every day |

> 💬 "What's new in AI coding this week?" · "Any security alert about MCP servers?" · "Bring me a dashboard layout for a bakery."

## 🎁 Free vs plans

| | 🆓 Free | Monthly | Quarterly | Yearly | 🔑 Founder (keys 1–100) |
|---|:-:|:-:|:-:|:-:|:-:|
| 📰 Radar headlines and layout list | ✔ any time | ✔ | ✔ | ✔ | ✔ |
| 🗓️ Weekly radar report | **1 query every 10 days** (the report *or* one layout) | ✔ unlimited | ✔ unlimited | ✔ unlimited | ✔ unlimited |
| 🔎 Single items and setup prompts | · | 60/mo | 120/mo | 300/mo | 300/mo, for life |
| 🎨 Layout code through the MCP | inside the free query | 15/mo | 25/mo | 40/mo + code API | its 60 layouts, for life |
| ✨ New layouts every day | · | ✔ | ✔ | ✔ | · |

Prices and details at [gestcode.com](https://gestcode.com/#planos). Sales open at the launch, Monday January 4, 18:00 (Madrid).

Every answer comes back as a ready report: emojis, tables and fixed sections, in English, Portuguese or Spanish
(your AI translates to any other language). Example: [examples/weekly-report.md](examples/weekly-report.md).

## 🤖 Let your AI install it

Paste this into Claude Code, Cursor, Codex or VS Code:

```text
Install the free GestCode MCP for me.
1. Ask me to open https://gestcode.com/login, create an account, open My account, press "Create key"
   and paste the key here (it starts with rl_). Wait for it.
2. Add an HTTP MCP server named "gestcode", URL https://gestcode.com/mcp, header
   "Authorization: Bearer <my key>", in MY USER config for the tool you are running in
   (Claude Code: claude mcp add --transport http --scope user gestcode https://gestcode.com/mcp --header "Authorization: Bearer <key>";
   Cursor: ~/.cursor/mcp.json; Codex: ~/.codex/config.toml with bearer_token_env_var; VS Code: .vscode/mcp.json with an input).
   Never write the key into a project file that goes to git.
3. Check it is connected (Claude Code: claude mcp list) and call whats_new to show me the radar.
```

## ⚡ Connect in one minute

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
free query.

## 🔐 Good to know

- 🔑 The key goes only in your tool's config or an environment variable. Never commit it. If it leaks, make a new one
  in My account and the old one stops working.
- 🧾 The free query opens a 10-day window; the answer tells you the date of the next one. Asking again for the same report or layout in that window is free.
- 🛰️ Everything runs on our server; this repository only holds setup files and the checker, under the MIT licence.
- 🧪 Every radar item is checked against its sources before it goes out and says on which date. Still, no tool is
  ever 100% safe: read what you install.

## 🇧🇷 Em português

**Nunca mais fique para trás em IA.** O MCP da GestCode é um radar que não para: acompanha o que sai, estuda, dá um
veredito direto, confere a segurança de cada mudança e entrega tudo para a sua IA, com fontes. E ainda traz mais de
100 layouts modernos com código pronto. Grátis e **já aberto**: manchetes e lista de layouts quando quiser e **1 consulta completa a
cada 10 dias** (o relatório do radar ou o código de um layout): [pegue a sua chave](https://gestcode.com/login). Lançamento da loja: **segunda, 4 de janeiro de 2027, 18:00 de
Madri**. **Quer ser Fundador?** São só 100 chaves numeradas, com o MCP para sempre: [gestcode.com](https://gestcode.com/#planos)

## 🇪🇸 En español

**No vuelvas a quedarte atrás en IA.** El MCP de GestCode es un radar que no para: sigue lo que sale, lo estudia, da un
veredicto directo, revisa la seguridad de cada cambio y se lo entrega a tu IA, con fuentes. Y trae más de 100 diseños
modernos con código listo. Gratis y **ya abierto**: titulares y lista de diseños cuando quieras y **1 consulta completa cada 10 días**
(el informe del radar o el código de un diseño): [consigue tu clave](https://gestcode.com/login). Lanzamiento de la tienda: **lunes 4 de enero de 2027, 18:00 de Madrid**.
**¿Quieres ser Fundador?** Solo 100 claves numeradas, con el MCP para siempre: [gestcode.com](https://gestcode.com/#planos)

---

<div align="center">

Made by [GestCode](https://gestcode.com) · ⭐ Star the repo to follow the launch · 🔑 [Become a Founder](https://gestcode.com/#planos)

</div>
