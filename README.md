# Zod Plugins

External plugins for zod-studio - loaded at runtime via HTTP.

## Stats

| Type     | Count | Categories |
|----------|-------|------------|
| Tools    | 8     | —          |
| Agents   | 189   | 24         |
| Skills   | 927   | 28         |
| Prompts  | 132   | 7          |
| MCP      | 42    | 15         |
| **Total**| **1298** | |

## Structure

```
zod-plugins/
├── tools/          # JavaScript tools
├── agents/         # AI agents (category/file.md)
├── skills/         # Expert skills (category/file.md)
├── prompts/        # Prompt templates (category/file.md)
├── mcp/            # MCP server configs (category/file.json)
├── index.json      # Auto-generated plugin registry
├── build.ts        # Bun script: generates index.json
└── package.json
```

## Usage

### Install

```bash
git clone https://github.com/your-org/zod-plugins
cd zod-plugins
```

### Build Index

```bash
bun run build
# Generates index.json with all file paths and category hashtags
```

### Reference a Plugin

```
category/file.md  →  hashtag: #category
```

All categories in `index.json` have a `hashtag` field for filtering:

```json
{
  "skills": {
    "ai-core": {
      "files": ["skills/ai-core/anthropic-docx.md", ...],
      "hashtag": "#aicore"
    }
  }
}
```

## Sources

- **Skills**: [anthropics/skills](https://github.com/anthropics/skills), [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills), [vercel-labs/skills](https://github.com/vercel-labs/skills), [awesome-openclaw-skills](https://github.com/sundial-org/awesome-openclaw-skills)
- **Agents**: [awesome-openclaw-agents](https://github.com/mergisi/awesome-openclaw-agents)
- **Prompts**: [danielmiessler/fabric](https://github.com/danielmiessler/fabric)
- **MCP**: [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers), [awesome-mcp-servers](https://github.com/appcypher/awesome-mcp-servers)

## License

MIT
