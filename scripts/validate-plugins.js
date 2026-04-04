/**
 * Validate Plugins Script
 * Run: node scripts/validate-plugins.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..');

let errors = 0;
let warnings = 0;

function log(message, type = 'info') {
  const colors = {
    info: '\x1b[36m',
    success: '\x1b[32m',
    error: '\x1b[31m',
    warning: '\x1b[33m',
    reset: '\x1b[0m'
  };
  console.log(`${colors[type]}${message}${colors.reset}`);
}

function validateIndexJson() {
  log('Validating index.json...');
  
  const indexPath = path.join(rootDir, 'index.json');
  if (!fs.existsSync(indexPath)) {
    log('❌ index.json not found', 'error');
    errors++;
    return null;
  }

  try {
    const index = JSON.parse(fs.readFileSync(indexPath, 'utf-8'));
    
    // Validate structure
    const validKeys = ['version', 'tools', 'agents', 'skills', 'prompts', 'mcp'];
    for (const key of Object.keys(index)) {
      if (!validKeys.includes(key)) {
        log(`⚠️  Unknown key in index.json: ${key}`, 'warning');
        warnings++;
      }
    }

    // Validate arrays
    for (const key of ['tools', 'agents', 'skills', 'prompts', 'mcp']) {
      if (index[key] && !Array.isArray(index[key])) {
        log(`❌ ${key} must be an array`, 'error');
        errors++;
      }
    }

    log(`✓ index.json is valid`, 'success');
    return index;
  } catch (err) {
    log(`❌ index.json is not valid JSON: ${err.message}`, 'error');
    errors++;
    return null;
  }
}

function validateFileExists(filePath, type) {
  const fullPath = path.join(rootDir, filePath);
  if (!fs.existsSync(fullPath)) {
    log(`❌ ${type} file not found: ${filePath}`, 'error');
    errors++;
    return false;
  }
  return true;
}

function validateToolFile(filePath) {
  log(`  Checking ${filePath}...`);
  
  if (!validateFileExists(filePath, 'Tool')) {
    return;
  }

  const fullPath = path.join(rootDir, filePath);
  const content = fs.readFileSync(fullPath, 'utf-8');

  // Check for required exports
  if (!content.includes('export default') && !content.includes('module.exports')) {
    log(`  ⚠️  No default export found`, 'warning');
    warnings++;
  }

  // Check for execute function
  if (!content.includes('execute')) {
    log(`  ⚠️  No execute function found`, 'warning');
    warnings++;
  }

  // Check for id
  if (!content.includes('id:')) {
    log(`  ⚠️  No id property found`, 'warning');
    warnings++;
  }
}

function validateMarkdownFile(filePath, type) {
  log(`  Checking ${filePath}...`);
  
  if (!validateFileExists(filePath, type)) {
    return;
  }

  const fullPath = path.join(rootDir, filePath);
  const content = fs.readFileSync(fullPath, 'utf-8');

  // Check for frontmatter
  if (!content.startsWith('---')) {
    log(`  ⚠️  No frontmatter found (---)`, 'warning');
    warnings++;
  }

  // Check for id in frontmatter
  if (!content.match(/id:\s*\w+/)) {
    log(`  ⚠️  No id in frontmatter`, 'warning');
    warnings++;
  }
}

function validateTools(index) {
  if (!index?.tools) return;
  
  log('\nValidating tools...');
  for (const tool of index.tools) {
    validateToolFile(tool);
  }
}

function validateMarkdownType(index, type, name) {
  if (!index?.[type]) return;
  
  log(`\nValidating ${name}...`);
  for (const file of index[type]) {
    validateMarkdownFile(file, name.slice(0, -1));
  }
}

function validateMCP(index) {
  if (!index?.mcp) return;
  
  log('\nValidating MCP...');
  for (const file of index.mcp) {
    validateToolFile(file);
  }
}

function main() {
  log('🔍 Zod Plugins Validator\n', 'info');
  
  const index = validateIndexJson();
  
  validateTools(index);
  validateMarkdownType(index, 'agents', 'agents');
  validateMarkdownType(index, 'skills', 'skills');
  validateMarkdownType(index, 'prompts', 'prompts');
  validateMCP(index);
  
  log('\n' + '='.repeat(40), 'info');
  log(`Validation complete: ${errors} errors, ${warnings} warnings`, 
      errors > 0 ? 'error' : warnings > 0 ? 'warning' : 'success');
  
  process.exit(errors > 0 ? 1 : 0);
}

main();
