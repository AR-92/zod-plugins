# MCP Server Configurations

Client-side JSON configurations for Model Context Protocol (MCP) servers.

## Structure

```
mcp/servers/
├── official/           # Official modelcontextprotocol/servers (16)
│   ├── filesystem.json
│   ├── git.json
│   ├── github.json
│   └── ...
├── community/          # Community MCP servers (25)
│   ├── playwright-mcp.json
│   ├── mcp-atlassian.json
│   └── ...
├── file-systems.json   # Combined: all filesystem servers
├── databases.json      # Combined: all database servers
├── search.json         # Combined: all search servers
└── all-servers.json    # Master: all servers combined
```

## Categories

| Category | Count | Servers |
|----------|-------|---------|
| file-systems | 3 | filesystem, everything-search, golang-filesystem |
| version-control | 4 | git, github, gitlab, github-mcp-server |
| databases | 8 | postgres, sqlite, neon, redis, mongo, mysql, bigquery, duckdb |
| search | 5 | brave-search, kagi, exa, tavily, everything-search |
| browser | 2 | puppeteer, playwright |
| web | 3 | fetch, firecrawl, brightdata |
| communication | 3 | slack, atlassian, jira |
| monitoring | 2 | sentry, raygun |
| note-taking | 3 | notion, obsidian, confluence |
| project-management | 2 | linear, jira |
| devops | 2 | docker, e2b |
| sandbox | 1 | e2b |
| location | 1 | google-maps |
| ai | 2 | sequentialthinking, memory |
| cloud-storage | 1 | gdrive |

## Usage

Copy the JSON from any server file into your MCP client config:

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/path/to/dir"]
    }
  }
}
```

Or use the combined category files to enable multiple servers at once.

## Sources

- [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) - Official servers
- [appcypher/awesome-mcp-servers](https://github.com/appcypher/awesome-mcp-servers) - Community curated
