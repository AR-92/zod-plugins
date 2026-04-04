#!/usr/bin/env node

/**
 * Generate MCP server configuration files from popular MCP servers
 * MCP configs are client-side JSON that define how to connect to servers
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const MCP_DIR = path.join(__dirname, '..', 'mcp');

// MCP Server configurations
const SERVERS = {
  // === OFFICIAL MCP SERVERS (modelcontextprotocol/servers) ===
  official: {
    'filesystem': {
      category: 'file-systems',
      description: 'Local file system access - read, write, manage files',
      config: {
        command: 'npx',
        args: ['-y', '@modelcontextprotocol/server-filesystem', '/path/to/allowed/dir']
      }
    },
    'git': {
      category: 'version-control',
      description: 'Git repository operations - read, search, analyze',
      config: {
        command: 'npx',
        args: ['-y', '@modelcontextprotocol/server-git', '/path/to/repo']
      }
    },
    'github': {
      category: 'version-control',
      description: 'GitHub API - repos, PRs, issues, actions',
      config: {
        command: 'npx',
        args: ['-y', '@modelcontextprotocol/server-github'],
        env: { GITHUB_PERSONAL_ACCESS_TOKEN: '${GITHUB_TOKEN}' }
      }
    },
    'gitlab': {
      category: 'version-control',
      description: 'GitLab API - projects, issues, CI/CD, merge requests',
      config: {
        command: 'npx',
        args: ['-y', '@modelcontextprotocol/server-gitlab'],
        env: {
          GITLAB_PERSONAL_ACCESS_TOKEN: '${GITLAB_TOKEN}',
          GITLAB_API_URL: 'https://gitlab.com'
        }
      }
    },
    'postgres': {
      category: 'databases',
      description: 'PostgreSQL database - schema inspection, queries',
      config: {
        command: 'npx',
        args: ['-y', '@modelcontextprotocol/server-postgres', 'postgresql://localhost:5432/dbname']
      }
    },
    'sqlite': {
      category: 'databases',
      description: 'SQLite database operations with analysis',
      config: {
        command: 'npx',
        args: ['-y', '@modelcontextprotocol/server-sqlite', '/path/to/database.db']
      }
    },
    'sentry': {
      category: 'monitoring',
      description: 'Sentry error tracking and performance monitoring',
      config: {
        command: 'npx',
        args: ['-y', '@modelcontextprotocol/server-sentry'],
        env: { SENTRY_AUTH_TOKEN: '${SENTRY_TOKEN}' }
      }
    },
    'google-maps': {
      category: 'location',
      description: 'Google Maps - directions, places, geocoding',
      config: {
        command: 'npx',
        args: ['-y', '@modelcontextprotocol/server-google-maps'],
        env: { GOOGLE_MAPS_API_KEY: '${GOOGLE_MAPS_KEY}' }
      }
    },
    'puppeteer': {
      category: 'browser',
      description: 'Browser automation via Puppeteer',
      config: {
        command: 'npx',
        args: ['-y', '@modelcontextprotocol/server-puppeteer']
      }
    },
    'brave-search': {
      category: 'search',
      description: 'Web search via Brave Search API',
      config: {
        command: 'npx',
        args: ['-y', '@modelcontextprotocol/server-brave-search'],
        env: { BRAVE_API_KEY: '${BRAVE_API_KEY}' }
      }
    },
    'fetch': {
      category: 'web',
      description: 'Fetch and process web content',
      config: {
        command: 'npx',
        args: ['-y', '@modelcontextprotocol/server-fetch']
      }
    },
    'sequentialthinking': {
      category: 'ai',
      description: 'Multi-step reasoning and problem solving',
      config: {
        command: 'npx',
        args: ['-y', '@modelcontextprotocol/server-sequentialthinking']
      }
    },
    'memory': {
      category: 'ai',
      description: 'Local knowledge graph for persistent memory',
      config: {
        command: 'npx',
        args: ['-y', '@modelcontextprotocol/server-memory']
      }
    },
    'gdrive': {
      category: 'cloud-storage',
      description: 'Google Drive file access and search',
      config: {
        command: 'npx',
        args: ['-y', '@modelcontextprotocol/server-gdrive']
      }
    },
    'slack': {
      category: 'communication',
      description: 'Slack messaging and channel management',
      config: {
        command: 'npx',
        args: ['-y', '@modelcontextprotocol/server-slack'],
        env: { SLACK_BOT_TOKEN: '${SLACK_TOKEN}', SLACK_TEAM_ID: '${SLACK_TEAM}' }
      }
    },
    'everything': {
      category: 'development',
      description: 'Reference server with all MCP features',
      config: {
        command: 'npx',
        args: ['-y', '@modelcontextprotocol/server-everything']
      }
    }
  },

  // === COMMUNITY MCP SERVERS ===
  community: {
    'mcp-everything-search': {
      category: 'search',
      description: 'Windows file search via Everything SDK',
      config: {
        command: 'npx',
        args: ['-y', 'mcp-everything-search']
      }
    },
    'mcp-filesystem-server': {
      category: 'file-systems',
      description: 'Golang filesystem server implementation',
      config: {
        command: 'npx',
        args: ['-y', 'mcp-filesystem-server', '/path/to/dir']
      }
    },
    'playwright-mcp': {
      category: 'browser',
      description: 'Browser automation via Playwright',
      config: {
        command: 'npx',
        args: ['-y', '@executeautomation/playwright-mcp-server']
      }
    },
    'mcp-atlassian': {
      category: 'communication',
      description: 'Atlassian Confluence + Jira integration',
      config: {
        command: 'npx',
        args: ['-y', 'mcp-atlassian'],
        env: {
          JIRA_URL: 'https://your-domain.atlassian.net',
          JIRA_API_TOKEN: '${JIRA_TOKEN}',
          CONFLUENCE_URL: 'https://your-domain.atlassian.net/wiki',
          CONFLUENCE_API_TOKEN: '${CONFLUENCE_TOKEN}'
        }
      }
    },
    'linear-mcp': {
      category: 'project-management',
      description: 'Linear issue tracking integration',
      config: {
        command: 'npx',
        args: ['-y', '@linear/mcp'],
        env: { LINEAR_API_KEY: '${LINEAR_TOKEN}' }
      }
    },
    'mcp-server-neon': {
      category: 'databases',
      description: 'Neon Postgres database management',
      config: {
        command: 'npx',
        args: ['-y', '@neondatabase/mcp-server-neon'],
        env: { NEON_API_KEY: '${NEON_API_KEY}' }
      }
    },
    'mcp-redis': {
      category: 'databases',
      description: 'Redis data management and search',
      config: {
        command: 'npx',
        args: ['-y', '@redis/mcp-redis'],
        env: { REDIS_URL: 'redis://localhost:6379' }
      }
    },
    'docker-mcp': {
      category: 'devops',
      description: 'Docker container and compose management',
      config: {
        command: 'npx',
        args: ['-y', 'docker-mcp']
      }
    },
    'mcp-server-duckdb': {
      category: 'databases',
      description: 'DuckDB analytics integration',
      config: {
        command: 'npx',
        args: ['-y', 'mcp-server-duckdb', '/path/to/database.duckdb']
      }
    },
    'mcp-mongo-server': {
      category: 'databases',
      description: 'MongoDB database queries',
      config: {
        command: 'npx',
        args: ['-y', 'mcp-mongo-server'],
        env: { MONGO_URI: 'mongodb://localhost:27017' }
      }
    },
    'airtable-mcp': {
      category: 'databases',
      description: 'Airtable database read/write with schema inspection',
      config: {
        command: 'npx',
        args: ['-y', 'airtable-mcp-server'],
        env: { AIRTABLE_API_KEY: '${AIRTABLE_KEY}' }
      }
    },
    'mcp-server-bigquery': {
      category: 'databases',
      description: 'Google BigQuery read-only SQL queries',
      config: {
        command: 'npx',
        args: ['-y', 'mcp-server-bigquery'],
        env: {
          BIGQUERY_PROJECT_ID: '${PROJECT_ID}',
          GOOGLE_APPLICATION_CREDENTIALS: '${CREDENTIALS_PATH}'
        }
      }
    },
    'firecrawl-mcp': {
      category: 'web',
      description: 'Web scraping and crawling via Firecrawl',
      config: {
        command: 'npx',
        args: ['-y', 'firecrawl-mcp'],
        env: { FIRECRAWL_API_KEY: '${FIRECRAWL_KEY}' }
      }
    },
    'exa-mcp': {
      category: 'search',
      description: 'Exa AI web search API',
      config: {
        command: 'npx',
        args: ['-y', 'exa-mcp-server'],
        env: { EXA_API_KEY: '${EXA_API_KEY}' }
      }
    },
    'tavily-mcp': {
      category: 'search',
      description: 'Tavily AI search API',
      config: {
        command: 'npx',
        args: ['-y', '@tavily/tavily-mcp'],
        env: { TAVILY_API_KEY: '${TAVILY_API_KEY}' }
      }
    },
    'github-mcp-server': {
      category: 'version-control',
      description: 'Full GitHub management - 80+ tools',
      config: {
        command: 'npx',
        args: ['-y', '@modelcontextprotocol/server-github'],
        env: { GITHUB_PERSONAL_ACCESS_TOKEN: '${GITHUB_TOKEN}' }
      }
    },
    'notion-mcp': {
      category: 'note-taking',
      description: 'Notion workspace integration',
      config: {
        command: 'npx',
        args: ['-y', 'notion-mcp-server'],
        env: { NOTION_API_KEY: '${NOTION_TOKEN}' }
      }
    },
    'obsidian-mcp': {
      category: 'note-taking',
      description: 'Obsidian vault access',
      config: {
        command: 'npx',
        args: ['-y', 'mcp-obsidian', '/path/to/vault']
      }
    },
    'mysql-mcp': {
      category: 'databases',
      description: 'MySQL database integration',
      config: {
        command: 'npx',
        args: ['-y', 'mysql_mcp_server'],
        env: { MYSQL_DATABASE_URL: 'mysql://user:pass@localhost:3306/db' }
      }
    },
    'mcp-server-raygun': {
      category: 'monitoring',
      description: 'Raygun crash reporting integration',
      config: {
        command: 'npx',
        args: ['-y', 'mcp-server-raygun'],
        env: { RAYGUN_API_KEY: '${RAYGUN_KEY}' }
      }
    },
    'brightdata-mcp': {
      category: 'web',
      description: 'Bright Data web scraping',
      config: {
        command: 'npx',
        args: ['-y', 'brightdata-mcp'],
        env: { BRIGHT_DATA_API_KEY: '${BRIGHT_DATA_KEY}' }
      }
    },
    'e2b-mcp': {
      category: 'sandbox',
      description: 'E2B secure code execution sandbox',
      config: {
        command: 'npx',
        args: ['-y', '@e2b/mcp'],
        env: { E2B_API_KEY: '${E2B_API_KEY}' }
      }
    },
    'kagi-search-mcp': {
      category: 'search',
      description: 'Kagi privacy-focused search',
      config: {
        command: 'npx',
        args: ['-y', '@ac3xx/mcp-servers-kagi'],
        env: { KAGI_API_KEY: '${KAGI_API_KEY}' }
      }
    },
    'jira-mcp': {
      category: 'project-management',
      description: 'Jira issue tracking standalone',
      config: {
        command: 'npx',
        args: ['-y', 'jira-mcp-server'],
        env: { JIRA_URL: 'https://your-domain.atlassian.net', JIRA_API_TOKEN: '${JIRA_TOKEN}' }
      }
    },
    'confluence-mcp': {
      category: 'note-taking',
      description: 'Confluence documentation access',
      config: {
        command: 'npx',
        args: ['-y', 'confluence-mcp-server'],
        env: { CONFLUENCE_URL: 'https://your-domain.atlassian.net/wiki', CONFLUENCE_API_TOKEN: '${CONFLUENCE_TOKEN}' }
      }
    }
  },

  // === COMBINED CONFIGS (all servers in one file) ===
  combined: {}
};

function writeServerConfig(name, server, categoryDir) {
  const categoryPath = path.join(MCP_DIR, 'servers', server.category);
  if (!fs.existsSync(categoryPath)) {
    fs.mkdirSync(categoryPath, { recursive: true });
  }

  // Individual server config
  const config = {
    name: name,
    description: server.description,
    category: server.category,
    source: 'official',
    mcpServers: {
      [name]: server.config
    }
  };

  const filePath = path.join(categoryPath, `${name}.json`);
  fs.writeFileSync(filePath, JSON.stringify(config, null, 2) + '\n');
  return filePath;
}

// Generate all server configs
let count = 0;

// Official servers
for (const [name, server] of Object.entries(SERVERS.official)) {
  writeServerConfig(name, server, 'official');
  count++;
}

// Community servers
for (const [name, server] of Object.entries(SERVERS.community)) {
  writeServerConfig(name, server, 'community');
  count++;
}

// Generate combined config files by category
const categories = {};
for (const [source, servers] of Object.entries(SERVERS)) {
  if (source === 'combined') continue;
  for (const [name, server] of Object.entries(servers)) {
    if (!categories[server.category]) {
      categories[server.category] = { mcpServers: {} };
    }
    categories[server.category].mcpServers[name] = server.config;
  }
}

// Write combined configs
for (const [category, config] of Object.entries(categories)) {
  config.name = category;
  config.description = `${category} MCP servers`;
  config.type = 'combined';
  
  const filePath = path.join(MCP_DIR, 'servers', `${category}.json`);
  fs.writeFileSync(filePath, JSON.stringify(config, null, 2) + '\n');
  count++;
}

// Generate master config with all servers
const masterConfig = {
  name: 'all-mcp-servers',
  description: 'Complete MCP server catalog - 40+ servers across all categories',
  type: 'master',
  mcpServers: {}
};

for (const [, servers] of Object.entries(SERVERS)) {
  for (const [name, server] of Object.entries(servers)) {
    if (typeof server === 'object' && server.config) {
      masterConfig.mcpServers[name] = server.config;
    }
  }
}

const masterPath = path.join(MCP_DIR, 'servers', 'all-servers.json');
fs.writeFileSync(masterPath, JSON.stringify(masterConfig, null, 2) + '\n');
count++;

// Write a README for MCP configs
const readmePath = path.join(MCP_DIR, 'servers', 'README.md');
const readme = `# MCP Server Configurations

Client-side JSON configurations for Model Context Protocol (MCP) servers.

## Structure

\`\`\`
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
\`\`\`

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

\`\`\`json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/path/to/dir"]
    }
  }
}
\`\`\`

Or use the combined category files to enable multiple servers at once.

## Sources

- [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) - Official servers
- [appcypher/awesome-mcp-servers](https://github.com/appcypher/awesome-mcp-servers) - Community curated
`;

fs.writeFileSync(readmePath, readme);

console.log(`Generated ${count} MCP config files`);
console.log('Categories:', Object.keys(categories).length);
console.log('Location:', path.join(MCP_DIR, 'servers'));
