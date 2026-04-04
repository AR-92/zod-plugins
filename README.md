# Zod Plugins

External plugins for zod-studio - loaded at runtime via HTTP.

## Stats

- **927 Skills** from OpenClaw (898), Anthropic (17), Vercel Labs (8), and original (4)
- **189 Agents** across 24 categories from OpenClaw
- **132 Prompts** across 7 categories from Fabric
- **42 MCP Configs** across 15 categories (40 servers from official + community)
- **8 Tools** (JavaScript utilities)

## Structure

```
zod-plugins/
├── tools/          # JavaScript tools (8 files)
├── agents/         # AI agents (189 files, 24 categories)
├── skills/         # Expert skills (927 files, 31 categories)
├── prompts/        # Prompt templates (132 files, 7 categories)
├── mcp/            # MCP server configs (42 files, 15 categories)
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
