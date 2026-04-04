/**
 * Auto-generate index.json from filesystem
 * Categories are derived from directory names as hashtags
 * Usage: bun run build
 */

import { readdirSync, statSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { basename } from 'node:path';

const ROOT = new URL('.', import.meta.url).pathname;

function walk(dir: string, base: string): string[] {
  const files: string[] = [];
  if (!existsSync(dir)) return files;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      files.push(...walk(full, base));
    } else if (entry.match(/\.(md|js|json)$/)) {
      files.push(relative(base, full));
    }
  }
  return files.sort();
}

function categories(dir: string): Record<string, { files: string[]; hashtag: string }> {
  const result: Record<string, { files: string[]; hashtag: string }> = {};
  if (!existsSync(dir)) return result;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      const files = walk(full, ROOT);
      result[entry] = {
        files,
        hashtag: `#${entry.replace(/[-_]/g, '')}`,
      };
    }
  }
  return result;
}

function fileCount(dir: string): number {
  return walk(dir, dir).length;
}

// Build index
const tools = walk(join(ROOT, 'tools'), ROOT);
const agents = walk(join(ROOT, 'agents'), ROOT);
const skills = walk(join(ROOT, 'skills'), ROOT);
const prompts = walk(join(ROOT, 'prompts'), ROOT);
const mcp = walk(join(ROOT, 'mcp'), ROOT);

const index = {
  version: '1.0.0',
  tools,
  agents: categories(join(ROOT, 'agents')),
  skills: categories(join(ROOT, 'skills')),
  prompts: categories(join(ROOT, 'prompts')),
  mcp: categories(join(ROOT, 'mcp')),
  stats: {
    tools: tools.length,
    agents: fileCount(join(ROOT, 'agents')),
    skills: fileCount(join(ROOT, 'skills')),
    prompts: fileCount(join(ROOT, 'prompts')),
    mcp: mcp.length,
    total: tools.length + fileCount(join(ROOT, 'agents')) + fileCount(join(ROOT, 'skills')) + fileCount(join(ROOT, 'prompts')) + mcp.length,
  },
};

writeFileSync(join(ROOT, 'index.json'), JSON.stringify(index, null, 2) + '\n');

console.log(`✓ index.json generated`);
console.log(`  Tools:     ${index.stats.tools}`);
console.log(`  Agents:    ${index.stats.agents} (${Object.keys(index.agents).length} categories)`);
console.log(`  Skills:    ${index.stats.skills} (${Object.keys(index.skills).length} categories)`);
console.log(`  Prompts:   ${index.stats.prompts} (${Object.keys(index.prompts).length} categories)`);
console.log(`  MCP:       ${index.stats.mcp} (${Object.keys(index.mcp).length} categories)`);
console.log(`  Total:     ${index.stats.total}`);
