# Zod Plugins

External plugins for zod-studio - loaded at runtime via HTTP.

## Stats

- **927 Skills** from OpenClaw (898), Anthropic (17), Vercel Labs (8), and original (4)
- **189 Agents** across 24 categories from OpenClaw
- **132 Prompts** across 7 categories from Fabric
- **58 MCP Configs** across 16 categories (official + community servers)
- **8 Tools** (JavaScript utilities)

## Structure

```
zod-plugins/
├── tools/          # JavaScript tools (10 files)
├── agents/         # AI agents (189 files, 24 categories)
│   ├── automation/       # 6 agents
│   ├── business/         # 13 agents
│   ├── compliance/       # 4 agents
│   ├── creative/         # 10 agents
│   ├── customer-success/ # 3 agents
│   ├── data/             # 9 agents
│   ├── development/      # 18 agents
│   ├── devops/           # 9 agents
│   ├── ecommerce/        # 7 agents
│   ├── education/        # 8 agents
│   ├── finance/          # 9 agents
│   ├── freelance/        # 4 agents
│   ├── healthcare/       # 7 agents
│   ├── hr/               # 8 agents
│   ├── legal/            # 6 agents
│   ├── marketing/        # 23 agents
│   ├── personal/         # 7 agents
│   ├── productivity/     # 9 agents
│   ├── real-estate/      # 5 agents
│   ├── saas/             # 6 agents
│   ├── security/         # 6 agents
│   ├── supply-chain/     # 3 agents
│   └── voice/            # 3 agents
├── skills/         # Expert skills (927 files)
│   ├── anthropic-*         # 17 official Anthropic skills
│   ├── react-*, deploy-*, composition-*  # 7 Vercel skills
│   ├── *-expert.md         # 4 original skills
│   └── openclaw/           # 898 OpenClaw skills (27 categories)
│       ├── development/    # 96 skills (git, refactor, generator, etc.)
│       ├── social-media/   # 59 skills (twitter, linkedin, reddit, etc.)
│       ├── utilities/      # 51 skills (cli, tools, converters, etc.)
│       ├── agent-frameworks/ # 51 skills (mcp, orchestrator, workflow)
│       ├── media/          # 37 skills (video, audio, image, voice)
│       ├── ai-core/        # 37 skills (llm, prompt, model config)
│       ├── research/       # 35 skills (search, scrape, analyze)
│       ├── devops/         # 30 skills (docker, k8s, terraform, deploy)
│       ├── data/           # 30 skills (sql, etl, analytics)
│       ├── writing/        # 27 skills (blog, article, newsletter)
│       ├── security/       # 24 skills (auth, vuln, audit, password)
│       ├── productivity/   # 24 skills (task, file, crm, calendar)
│       ├── finance/        # 22 skills (trading, stock, crypto, budget)
│       ├── frontend/       # 20 skills (react, css, tailwind, ui)
│       ├── documents/      # 18 skills (pdf, docx, xlsx, pptx, notion)
│       ├── web/            # 15 skills (fetch, scrape, http, api)
│       ├── communication/  # 15 skills (email, calendar, meet)
│       ├── messaging/      # 14 skills (slack, discord, telegram)
│       ├── health/         # 13 skills (fitness, meal, symptom)
│       ├── apple/          # 13 skills (mail, notes, photos, music)
│       ├── smart-home/     # 11 skills (alexa, home assistant)
│       ├── backend/        # 11 skills (api, fastapi, graphql)
│       ├── knowledge/      # 9 skills (obsidian, memory, notes)
│       ├── testing/        # 8 skills (test, playwright, vitest)
│       ├── other/          # 224 skills (miscellaneous)
│       ├── travel/         # 2 skills
│       └── ecommerce/      # 2 skills
├── prompts/        # Prompt templates (132 files, 7 categories)
│   ├── analysis/       # 36 patterns from Fabric
│   ├── creation/       # 50 patterns from Fabric
│   ├── coding/         # 8 patterns from Fabric
│   ├── communication/  # 11 patterns from Fabric
│   ├── security/       # 12 patterns from Fabric
│   ├── productivity/   # 10 patterns from Fabric
│   └── writing/        # 5 patterns from Fabric
├── mcp/            # MCP server configs (58 files)
│   ├── servers/
│   │   ├── file-systems/     # 2 configs (filesystem, golang-filesystem)
│   │   ├── version-control/  # 4 configs (git, github, gitlab)
│   │   ├── databases/        # 9 configs (postgres, sqlite, mongodb, redis, mysql, etc.)
│   │   ├── search/           # 5 configs (brave, kagi, exa, tavily, everything-search)
│   │   ├── browser/          # 2 configs (puppeteer, playwright)
│   │   ├── web/              # 3 configs (fetch, firecrawl, brightdata)
│   │   ├── communication/    # 2 configs (slack, atlassian)
│   │   ├── monitoring/       # 2 configs (sentry, raygun)
│   │   ├── note-taking/      # 3 configs (notion, obsidian, confluence)
│   │   ├── project-management/ # 2 configs (linear, jira)
│   │   ├── devops/           # 1 config (docker)
│   │   ├── sandbox/          # 1 config (e2b)
│   │   ├── location/         # 1 config (google-maps)
│   │   ├── ai/               # 2 configs (sequentialthinking, memory)
│   │   ├── cloud-storage/    # 1 config (gdrive)
│   │   ├── development/      # 1 config (everything)
│   │   ├── *.json            # 16 combined category configs
│   │   ├── all-servers.json  # Master config with all servers
│   │   └── README.md         # MCP documentation
└── index.json      # Plugin registry
```

## Plugin Types

### Tools (`.js` files)
Executable JavaScript functions that agents can call.

### Agents (`.md` files)
Agent personas with system prompts and behaviors. Source: [awesome-openclaw-agents](https://github.com/mergisi/awesome-openclaw-agents)

**Categories:** Automation, Business, Compliance, Creative, Data, Development, DevOps, E-Commerce, Education, Finance, Healthcare, HR, Legal, Marketing, Productivity, Security, and more.

### Skills (`.md` files)
Expert personas with specialized knowledge. Sources:
- [anthropics/skills](https://github.com/anthropics/skills) - 17 official Anthropic skills (docx, pdf, pptx, xlsx, mcp-builder, skill-creator, etc.)
- [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) - 7 skills (react, deployment, composition)
- [vercel-labs/skills](https://github.com/vercel-labs/skills) - 1 skill (find-skills)
- [awesome-openclaw-skills](https://github.com/sundial-org/awesome-openclaw-skills) - 898 skills across 27 categories
- 4 original skills (javascript-expert, python-expert, sql-expert, technical-writer)

### Prompts (`.md` files)
Prompt templates with variables. Source: [danielmiessler/fabric](https://github.com/danielmiessler/fabric) - 132 patterns across 7 categories.

### MCP Configs (`.json` files)
Client-side Model Context Protocol server configurations. Sources:
- [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) - 16 official servers
- [appcypher/awesome-mcp-servers](https://github.com/appcypher/awesome-mcp-servers) - 25 community servers
- 16 combined category configs + 1 master config

**Categories:** file-systems, version-control, databases, search, browser, web, communication, monitoring, note-taking, project-management, devops, sandbox, location, ai, cloud-storage, development.

## Usage

Plugins are loaded at runtime from a URL:

```javascript
import { createPluginLoader } from './utils/pluginLoader.js';

const loader = createPluginLoader({
  baseUrl: 'https://your-server.com/zod-plugins'
});

await loader.loadAll(toolManager);
```

## Adding a Tool

```javascript
// tools/my-tool.js
export default {
  id: 'my-tool',
  name: 'My Tool',
  description: 'What this tool does',
  parameters: {
    type: 'object',
    properties: {
      input: { type: 'string', description: 'Input description' }
    },
    required: ['input']
  },
  execute: async (args) => {
    // Your implementation
    return {
      content: [{ type: 'text', text: 'Result' }]
    };
  }
};
```

## Adding an Agent/Skill/Prompt

```markdown
<!-- agents/my-agent.md -->
---
id: my-agent
name: My Agent
description: Agent description
---

## System Prompt

You are a helpful assistant...

## Capabilities

- Capability 1
- Capability 2
```

## Registry

Update `index.json` to register new plugins:

```json
{
  "tools": ["tools/my-tool.js"],
  "agents": ["agents/my-agent.md"],
  "skills": ["skills/my-skill.md"],
  "prompts": ["prompts/my-prompt.md"]
}
```
