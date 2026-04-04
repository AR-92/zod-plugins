#!/usr/bin/env node

/**
 * Remove frontmatter from all pattern files and keep only the prompt content
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROMPTS_DIR = path.join(__dirname, '..', 'prompts');

function removeFrontmatter(content) {
  // Remove YAML frontmatter (--- ... ---)
  const result = content.replace(/^---\n[\s\S]*?\n---\n\n?/, '');
  return result;
}

function processDirectory(dirPath) {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  
  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    
    if (entry.isDirectory()) {
      processDirectory(fullPath);
    } else if (entry.name.endsWith('.md')) {
      const content = fs.readFileSync(fullPath, 'utf8');
      const cleaned = removeFrontmatter(content);
      fs.writeFileSync(fullPath, cleaned);
      console.log(`✓ Cleaned: ${path.relative(PROMPTS_DIR, fullPath)}`);
    }
  }
}

console.log('Removing frontmatter from all pattern files...\n');
processDirectory(PROMPTS_DIR);
console.log('\nDone!');
