# Zod Plugins Guide

## Overview

Zod Plugins is a separate repository containing external plugins that are loaded at runtime by zod-studio via HTTP. This allows your team to add tools, agents, skills, and prompts without modifying the main application code.

## Repository Structure

```
zod-plugins/
├── README.md              # This file
├── index.json             # Plugin registry (REQUIRED)
├── tools/                 # JavaScript tool files (.js)
├── agents/                # Agent markdown files (.md)
├── skills/                # Skill markdown files (.md)
├── prompts/               # Prompt markdown files (.md)
└── mcp/                   # MCP client modules (.js)
```

## Quick Start

### 1. Set Up the Plugin Repository

1. Create a new repository (private or public) for your plugins
2. Copy the contents of this `zod-plugins` folder to your repository
3. Host it on a web server or use GitHub Pages / Netlify / Vercel

### 2. Configure zod-studio

In zod-studio, set the plugins URL:

```javascript
// Option 1: In localStorage (browser)
localStorage.setItem('zod_plugins_url', 'https://your-server.com/zod-plugins');

// Option 2: In initializeHarness config
agentService.initializeHarness({
  pluginsUrl: 'https://your-server.com/zod-plugins'
});
```

### 3. Add a New Plugin

#### Adding a Tool (JavaScript)

1. Create a new file in `tools/`:

```javascript
// tools/my-custom-tool.js
export default {
  id: 'my-custom-tool',
  name: 'My Custom Tool',
  description: 'What this tool does',
  parameters: {
    type: 'object',
    properties: {
      input: {
        type: 'string',
        description: 'Description of input parameter'
      }
    },
    required: ['input']
  },
  execute: async (args) => {
    // Your implementation here
    const result = await doSomething(args.input);
    
    return {
      content: [{
        type: 'text',
        text: `Result: ${result}`
      }]
    };
  }
};
```

2. Add to `index.json`:
```json
{
  "tools": [
    "tools/my-custom-tool.js"
  ]
}
```

#### Adding an Agent (Markdown)

1. Create a new file in `agents/`:

```markdown
---
id: my-agent
name: My Agent
description: What this agent does
---

# My Agent

## System Prompt

You are a helpful assistant that...

## Capabilities

- Capability 1
- Capability 2
```

2. Add to `index.json`:
```json
{
  "agents": [
    "agents/my-agent.md"
  ]
}
```

#### Adding a Skill (Markdown)

1. Create a new file in `skills/`:

```markdown
---
id: my-skill
name: My Skill
description: Expertise area
---

# My Skill

## Persona

You are an expert in...

## Knowledge Areas

- Area 1
- Area 2
```

2. Add to `index.json`:
```json
{
  "skills": [
    "skills/my-skill.md"
  ]
}
```

#### Adding a Prompt Template (Markdown)

1. Create a new file in `prompts/`:

```markdown
---
id: my-prompt
name: My Prompt Template
description: What this template is for
tags: [tag1, tag2]
---

# Template

Here's a prompt with variables:

- Variable 1: {{variable1}}
- Variable 2: {{variable2}}
- Input: {{input}}
```

2. Add to `index.json`:
```json
{
  "prompts": [
    "prompts/my-prompt.md"
  ]
}
```

#### Adding an MCP Client (JavaScript)

1. Create a new file in `mcp/`:

```javascript
// mcp/my-mcp.js
export default {
  id: 'my-mcp',
  name: 'My MCP Server',
  description: 'Description',
  serverType: 'client-side',
  tools: [
    {
      id: 'mcp-tool-1',
      name: 'MCP Tool 1',
      description: 'What it does',
      parameters: { /* ... */ },
      execute: async (args) => {
        // Implementation
        return { content: [{ type: 'text', text: 'Result' }] };
      }
    }
  ]
};
```

2. Add to `index.json`:
```json
{
  "mcp": [
    "mcp/my-mcp.js"
  ]
}
```

## Plugin Registry (index.json)

The `index.json` file is the plugin registry. It must include:

```json
{
  "version": "1.0.0",
  "tools": ["tools/tool1.js", "tools/tool2.js"],
  "agents": ["agents/agent1.md"],
  "skills": ["skills/skill1.md"],
  "prompts": ["prompts/prompt1.md"],
  "mcp": ["mcp/mcp1.js"]
}
```

All arrays are optional - include only the plugin types you have.

## Tool Specification

### Required Fields

- `id`: Unique identifier (lowercase, hyphens allowed)
- `name`: Display name
- `execute`: Async function that runs the tool

### Optional Fields

- `description`: What the tool does
- `parameters`: JSON Schema for tool arguments
- `icon`: Icon name (from Lucide icons)
- `color`: Hex color for UI
- `metadata`: Additional metadata

### Execute Function

```javascript
execute: async (args, context) => {
  // args: The arguments passed to the tool
  // context: Additional context (store, agentService, etc.)
  
  return {
    content: [{
      type: 'text',        // 'text', 'json', 'markdown', etc.
      text: 'Result text'  // The actual content
    }]
  };
}
```

## Hosting Options

### Option 1: GitHub Pages

1. Push your plugins to a GitHub repository
2. Enable GitHub Pages in repository settings
3. Use URL: `https://username.github.io/repo-name/`

**Note:** JavaScript modules may need CORS headers.

### Option 2: Vercel / Netlify

1. Create a simple static site project
2. Add your plugins folder
3. Deploy to Vercel/Netlify
4. Use the provided URL

### Option 3: Internal Server

Host on your company's internal server with proper CORS:

```
Access-Control-Allow-Origin: *
Content-Type: application/javascript  (for .js files)
```

## Development Tips

### Local Development

For local testing, you can use a simple HTTP server:

```bash
# Using Python
cd zod-plugins
python -m http.server 8080

# Using Node
npx serve zod-plugins
```

Then set: `http://localhost:8080`

### CORS Issues

If you get CORS errors, your server needs these headers:

```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, OPTIONS
Access-Control-Allow-Headers: Content-Type
```

### Debugging

Enable debug logging in browser console:

```javascript
// Check plugin loading
const loader = createPluginLoader({ baseUrl: 'your-url' });
loader.loadAll(toolManager).then(console.log).catch(console.error);
```

## Security Considerations

1. **Code Review**: All JavaScript tools should be reviewed before deployment
2. **API Keys**: Never hardcode API keys - use environment variables
3. **CORS**: Configure CORS properly on your plugin server
4. **HTTPS**: Always use HTTPS in production
5. **Access Control**: Use authentication if plugins are private

## Team Workflow

1. **Developer** creates a new plugin in their branch
2. **PR** is created with the new plugin file
3. **Review** by team (especially for JavaScript tools)
4. **Merge** to main branch
5. **Deploy** to hosting (automatic with CI/CD)
6. **Update** `zod_plugins_url` in zod-studio if needed

## Troubleshooting

### Plugins Not Loading

1. Check the URL is correct and accessible
2. Verify `index.json` exists and is valid JSON
3. Check browser console for errors
4. Verify CORS headers are set correctly

### Tools Not Appearing

1. Ensure tool is in `index.json`
2. Check tool has required fields (id, name, execute)
3. Verify JavaScript syntax is valid
4. Check browser console for load errors

### MCP Not Working

1. MCP must be client-side (no external servers)
2. Check browser supports required APIs
3. Verify MCP tools array is properly formatted

## Examples

See the included example plugins:
- `tools/calculator.js` - Simple calculator
- `tools/web-search.js` - Web search with API
- `agents/code-reviewer.md` - Code review agent
- `skills/javascript-expert.md` - JavaScript expert
- `prompts/bug-fix.md` - Bug report template
- `mcp/filesystem.js` - File system access

## Support

For questions or issues:
1. Check this documentation
2. Review example plugins
3. Check browser console for errors
4. Contact the development team
