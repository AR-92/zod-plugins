# MCP Server Configurations

Client-side JSON configs for Model Context Protocol servers.

## Structure

```
mcp/servers/
├── ai/               # 2 servers (sequential-thinking, memory)
├── browser/          # 2 servers (puppeteer, playwright)
├── cloud-storage/    # 1 server (google-drive)
├── communication/    # 2 servers (slack, atlassian)
├── databases/        # 9 servers (postgres, sqlite, mysql, mongodb, redis, duckdb, bigquery, neon, airtable)
├── devops/           # 2 servers (docker, e2b-sandbox)
├── file-systems/     # 2 servers (filesystem, golang-filesystem)
├── location/         # 1 server (google-maps)
├── monitoring/       # 2 servers (sentry, raygun)
├── note-taking/      # 3 servers (notion, obsidian, confluence)
├── project-management/ # 2 servers (linear, jira)
├── search/           # 5 servers (brave, kagi, exa, tavily, everything-search)
├── version-control/  # 3 servers (git, github, gitlab)
├── web/              # 3 servers (fetch, firecrawl, brightdata)
├── development/      # 1 server (everything)
└── all-servers.json  # All 41 servers combined
```

## Usage

Each `.json` file contains a complete MCP server config ready to use.

Copy the `mcpServers` object from any file into your MCP client config:

```json
{
  "mcpServers": {
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "your-token"
      }
    }
  }
}
```

Use `all-servers.json` to enable every server at once.

## Sources

- [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) - 16 official servers
- [appcypher/awesome-mcp-servers](https://github.com/appcypher/awesome-mcp-servers) - 25 community servers
