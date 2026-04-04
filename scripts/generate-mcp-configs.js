#!/usr/bin/env node

/**
 * Generate clean MCP server config structure matching prompts/ layout
 *
 * mcp/servers/
 * ├── ai/             # sequentialthinking.md, memory.md
 * ├── browser/        # puppeteer.md, playwright.md
 * ├── databases/      # postgres.md, sqlite.md, mongodb.md, ...
 * └── ...
 *
 * Each file is the server's ready-to-use config JSON
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const MCP_DIR = path.join(__dirname, '..', 'mcp', 'servers');

// All MCP server configs organized by category
const CATEGORIES = {
  'ai': [
    {
      id: 'sequentialthinking',
      name: 'Sequential Thinking',
      description: 'Multi-step reasoning and problem solving',
      config: { command: 'npx', args: ['-y', '@modelcontextprotocol/server-sequentialthinking'] }
    },
    {
      id: 'memory',
      name: 'Memory',
      description: 'Local knowledge graph for persistent memory',
      config: { command: 'npx', args: ['-y', '@modelcontextprotocol/server-memory'] }
    }
  ],
  'browser': [
    {
      id: 'puppeteer',
      name: 'Puppeteer',
      description: 'Browser automation via Puppeteer',
      config: { command: 'npx', args: ['-y', '@modelcontextprotocol/server-puppeteer'] }
    },
    {
      id: 'playwright',
      name: 'Playwright',
      description: 'Browser automation via Playwright',
      config: { command: 'npx', args: ['-y', '@executeautomation/playwright-mcp-server'] }
    }
  ],
  'cloud-storage': [
    {
      id: 'gdrive',
      name: 'Google Drive',
      description: 'Google Drive file access and search',
      config: { command: 'npx', args: ['-y', '@modelcontextprotocol/server-gdrive'] }
    }
  ],
  'communication': [
    {
      id: 'slack',
      name: 'Slack',
      description: 'Slack messaging and channel management',
      config: { command: 'npx', args: ['-y', '@modelcontextprotocol/server-slack'], env: { SLACK_BOT_TOKEN: '${SLACK_TOKEN}', SLACK_TEAM_ID: '${SLACK_TEAM}' } }
    },
    {
      id: 'atlassian',
      name: 'Atlassian',
      description: 'Atlassian Confluence + Jira integration',
      config: { command: 'npx', args: ['-y', 'mcp-atlassian'], env: { JIRA_URL: 'https://your-domain.atlassian.net', JIRA_API_TOKEN: '${JIRA_TOKEN}', CONFLUENCE_URL: 'https://your-domain.atlassian.net/wiki', CONFLUENCE_API_TOKEN: '${CONFLUENCE_TOKEN}' } }
    }
  ],
  'databases': [
    {
      id: 'postgres',
      name: 'PostgreSQL',
      description: 'PostgreSQL - schema inspection, queries',
      config: { command: 'npx', args: ['-y', '@modelcontextprotocol/server-postgres', 'postgresql://localhost:5432/dbname'] }
    },
    {
      id: 'sqlite',
      name: 'SQLite',
      description: 'SQLite database operations with analysis',
      config: { command: 'npx', args: ['-y', '@modelcontextprotocol/server-sqlite', '/path/to/database.db'] }
    },
    {
      id: 'mysql',
      name: 'MySQL',
      description: 'MySQL database integration',
      config: { command: 'npx', args: ['-y', 'mysql_mcp_server'], env: { MYSQL_DATABASE_URL: 'mysql://user:pass@localhost:3306/db' } }
    },
    {
      id: 'mongodb',
      name: 'MongoDB',
      description: 'MongoDB database queries',
      config: { command: 'npx', args: ['-y', 'mcp-mongo-server'], env: { MONGO_URI: 'mongodb://localhost:27017' } }
    },
    {
      id: 'redis',
      name: 'Redis',
      description: 'Redis data management and search',
      config: { command: 'npx', args: ['-y', '@redis/mcp-redis'], env: { REDIS_URL: 'redis://localhost:6379' } }
    },
    {
      id: 'duckdb',
      name: 'DuckDB',
      description: 'DuckDB analytics',
      config: { command: 'npx', args: ['-y', 'mcp-server-duckdb', '/path/to/database.duckdb'] }
    },
    {
      id: 'bigquery',
      name: 'BigQuery',
      description: 'Google BigQuery read-only SQL',
      config: { command: 'npx', args: ['-y', 'mcp-server-bigquery'], env: { BIGQUERY_PROJECT_ID: '${PROJECT_ID}', GOOGLE_APPLICATION_CREDENTIALS: '${CREDENTIALS_PATH}' } }
    },
    {
      id: 'neon',
      name: 'Neon',
      description: 'Neon Postgres database management',
      config: { command: 'npx', args: ['-y', '@neondatabase/mcp-server-neon'], env: { NEON_API_KEY: '${NEON_API_KEY}' } }
    },
    {
      id: 'airtable',
      name: 'Airtable',
      description: 'Airtable read/write with schema inspection',
      config: { command: 'npx', args: ['-y', 'airtable-mcp-server'], env: { AIRTABLE_API_KEY: '${AIRTABLE_KEY}' } }
    }
  ],
  'devops': [
    {
      id: 'docker',
      name: 'Docker',
      description: 'Docker container and compose management',
      config: { command: 'npx', args: ['-y', 'docker-mcp'] }
    },
    {
      id: 'e2b',
      name: 'E2B Sandbox',
      description: 'E2B secure code execution sandbox',
      config: { command: 'npx', args: ['-y', '@e2b/mcp'], env: { E2B_API_KEY: '${E2B_API_KEY}' } }
    }
  ],
  'file-systems': [
    {
      id: 'filesystem',
      name: 'Filesystem',
      description: 'Local file system access - read, write, manage',
      config: { command: 'npx', args: ['-y', '@modelcontextprotocol/server-filesystem', '/path/to/allowed/dir'] }
    },
    {
      id: 'golang-filesystem',
      name: 'Filesystem (Go)',
      description: 'Golang filesystem server implementation',
      config: { command: 'npx', args: ['-y', 'mcp-filesystem-server', '/path/to/dir'] }
    }
  ],
  'location': [
    {
      id: 'google-maps',
      name: 'Google Maps',
      description: 'Directions, places, geocoding',
      config: { command: 'npx', args: ['-y', '@modelcontextprotocol/server-google-maps'], env: { GOOGLE_MAPS_API_KEY: '${GOOGLE_MAPS_KEY}' } }
    }
  ],
  'monitoring': [
    {
      id: 'sentry',
      name: 'Sentry',
      description: 'Error tracking and performance monitoring',
      config: { command: 'npx', args: ['-y', '@modelcontextprotocol/server-sentry'], env: { SENTRY_AUTH_TOKEN: '${SENTRY_TOKEN}' } }
    },
    {
      id: 'raygun',
      name: 'Raygun',
      description: 'Crash reporting integration',
      config: { command: 'npx', args: ['-y', 'mcp-server-raygun'], env: { RAYGUN_API_KEY: '${RAYGUN_KEY}' } }
    }
  ],
  'note-taking': [
    {
      id: 'notion',
      name: 'Notion',
      description: 'Notion workspace integration',
      config: { command: 'npx', args: ['-y', 'notion-mcp-server'], env: { NOTION_API_KEY: '${NOTION_TOKEN}' } }
    },
    {
      id: 'obsidian',
      name: 'Obsidian',
      description: 'Obsidian vault access',
      config: { command: 'npx', args: ['-y', 'mcp-obsidian', '/path/to/vault'] }
    },
    {
      id: 'confluence',
      name: 'Confluence',
      description: 'Confluence documentation access',
      config: { command: 'npx', args: ['-y', 'confluence-mcp-server'], env: { CONFLUENCE_URL: 'https://your-domain.atlassian.net/wiki', CONFLUENCE_API_TOKEN: '${CONFLUENCE_TOKEN}' } }
    }
  ],
  'project-management': [
    {
      id: 'linear',
      name: 'Linear',
      description: 'Linear issue tracking',
      config: { command: 'npx', args: ['-y', '@linear/mcp'], env: { LINEAR_API_KEY: '${LINEAR_TOKEN}' } }
    },
    {
      id: 'jira',
      name: 'Jira',
      description: 'Jira issue tracking',
      config: { command: 'npx', args: ['-y', 'jira-mcp-server'], env: { JIRA_URL: 'https://your-domain.atlassian.net', JIRA_API_TOKEN: '${JIRA_TOKEN}' } }
    }
  ],
  'search': [
    {
      id: 'brave-search',
      name: 'Brave Search',
      description: 'Web search via Brave Search API',
      config: { command: 'npx', args: ['-y', '@modelcontextprotocol/server-brave-search'], env: { BRAVE_API_KEY: '${BRAVE_API_KEY}' } }
    },
    {
      id: 'kagi',
      name: 'Kagi Search',
      description: 'Kagi privacy-focused search',
      config: { command: 'npx', args: ['-y', '@ac3xx/mcp-servers-kagi'], env: { KAGI_API_KEY: '${KAGI_API_KEY}' } }
    },
    {
      id: 'exa',
      name: 'Exa',
      description: 'Exa AI web search API',
      config: { command: 'npx', args: ['-y', 'exa-mcp-server'], env: { EXA_API_KEY: '${EXA_API_KEY}' } }
    },
    {
      id: 'tavily',
      name: 'Tavily',
      description: 'Tavily AI search API',
      config: { command: 'npx', args: ['-y', '@tavily/tavily-mcp'], env: { TAVILY_API_KEY: '${TAVILY_API_KEY}' } }
    },
    {
      id: 'everything-search',
      name: 'Everything Search',
      description: 'Windows file search via Everything SDK',
      config: { command: 'npx', args: ['-y', 'mcp-everything-search'] }
    }
  ],
  'version-control': [
    {
      id: 'git',
      name: 'Git',
      description: 'Local Git repository operations',
      config: { command: 'npx', args: ['-y', '@modelcontextprotocol/server-git', '/path/to/repo'] }
    },
    {
      id: 'github',
      name: 'GitHub',
      description: 'GitHub API - repos, PRs, issues, actions',
      config: { command: 'npx', args: ['-y', '@modelcontextprotocol/server-github'], env: { GITHUB_PERSONAL_ACCESS_TOKEN: '${GITHUB_TOKEN}' } }
    },
    {
      id: 'gitlab',
      name: 'GitLab',
      description: 'GitLab API - projects, issues, CI/CD',
      config: { command: 'npx', args: ['-y', '@modelcontextprotocol/server-gitlab'], env: { GITLAB_PERSONAL_ACCESS_TOKEN: '${GITLAB_TOKEN}', GITLAB_API_URL: 'https://gitlab.com' } }
    }
  ],
  'web': [
    {
      id: 'fetch',
      name: 'Fetch',
      description: 'Fetch and process web content',
      config: { command: 'npx', args: ['-y', '@modelcontextprotocol/server-fetch'] }
    },
    {
      id: 'firecrawl',
      name: 'Firecrawl',
      description: 'Web scraping and crawling',
      config: { command: 'npx', args: ['-y', 'firecrawl-mcp'], env: { FIRECRAWL_API_KEY: '${FIRECRAWL_KEY}' } }
    },
    {
      id: 'brightdata',
      name: 'Bright Data',
      description: 'Bright Data web scraping',
      config: { command: 'npx', args: ['-y', 'brightdata-mcp'], env: { BRIGHT_DATA_API_KEY: '${BRIGHT_DATA_KEY}' } }
    }
  ],
  'development': [
    {
      id: 'everything',
      name: 'Everything',
      description: 'Reference server with all MCP features',
      config: { command: 'npx', args: ['-y', '@modelcontextprotocol/server-everything'] }
    }
  ]
};

let totalFiles = 0;

// Write individual server configs
for (const [category, servers] of Object.entries(CATEGORIES)) {
  const catDir = path.join(MCP_DIR, category);
  fs.mkdirSync(catDir, { recursive: true });
  
  for (const server of servers) {
    // Each file IS the server config - just the JSON, ready to use
    const filePath = path.join(catDir, `${server.id}.json`);
    const config = {
      mcpServers: {
        [server.id]: server.config
      }
    };
    fs.writeFileSync(filePath, JSON.stringify(config, null, 2) + '\n');
    totalFiles++;
  }
}

// Write master config
const masterConfig = { mcpServers: {} };
for (const [, servers] of Object.entries(CATEGORIES)) {
  for (const server of servers) {
    masterConfig.mcpServers[server.id] = server.config;
  }
}
fs.writeFileSync(path.join(MCP_DIR, 'all-servers.json'), JSON.stringify(masterConfig, null, 2) + '\n');
totalFiles++;

// Write README
fs.writeFileSync(path.join(MCP_DIR, 'README.md'), `# MCP Server Configurations

Client-side JSON configs for Model Context Protocol servers.

## Structure

\`\`\`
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
\`\`\`

## Usage

Each \`.json\` file contains a complete MCP server config ready to use.

Copy the \`mcpServers\` object from any file into your MCP client config:

\`\`\`json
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
\`\`\`

Use \`all-servers.json\` to enable every server at once.

## Sources

- [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) - 16 official servers
- [appcypher/awesome-mcp-servers](https://github.com/appcypher/awesome-mcp-servers) - 25 community servers
`);
totalFiles++;

console.log(`Generated ${totalFiles} MCP config files across ${Object.keys(CATEGORIES).length} categories`);
console.log('Total servers:', Object.values(CATEGORIES).flat().length);
