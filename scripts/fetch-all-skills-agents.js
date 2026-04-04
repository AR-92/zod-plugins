#!/usr/bin/env node

/**
 * Comprehensive fetcher for skills and agents from multiple AI repos
 * Sources: awesome-llm-skills, awesome-openclaw-skills, awesome-openclaw-agents, k3-agentic-skills, awesome-lists
 */

import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BASE_DIR = path.join(__dirname, '..');
const SKILLS_DIR = path.join(BASE_DIR, 'skills');
const AGENTS_DIR = path.join(BASE_DIR, 'agents');

// Source repos with actual content
const SOURCES = {
  'awesome-llm-skills': {
    owner: 'Prat011',
    repo: 'awesome-llm-skills',
    branch: 'main',
    type: 'skills',
    skillFolders: [
      'algorithmic-art', 'artifacts-builder', 'brand-guidelines', 'canvas-design',
      'changelog-generator', 'competitive-ads-extractor', 'content-research-writer',
      'domain-name-brainstormer', 'file-organizer', 'image-enhancer', 'internal-comms',
      'invoice-organizer', 'lead-research-assistant', 'mcp-builder',
      'meeting-insights-analyzer', 'raffle-winner-picker', 'skill-creator',
      'slack-gif-creator', 'theme-factory', 'video-downloader', 'webapp-testing'
    ]
  },
  'awesome-openclaw-skills': {
    owner: 'sundial-org',
    repo: 'awesome-openclaw-skills',
    branch: 'main',
    type: 'skills',
    categories: [
      'agent-core-memory', 'productivity-tasks', 'developer-tools', 'web-search',
      'communication-email', 'social-media', 'content-writing', 'video-youtube',
      'audio-speech', 'image-generation', 'finance-trading', 'smart-home',
      'notes-knowledge', 'research-education', 'security', 'documents-presentations',
      'health-wellness', 'cloud-infrastructure', 'lifestyle-fun', 'utilities'
    ]
  },
  'awesome-openclaw-agents': {
    owner: 'mergisi',
    repo: 'awesome-openclaw-agents',
    branch: 'main',
    type: 'agents',
    categories: [
      'Productivity', 'Development', 'Marketing-Content', 'Business', 'Personal',
      'DevOps', 'Finance', 'Education', 'Healthcare', 'Legal', 'HR', 'Creative',
      'Security', 'E-Commerce', 'Data', 'SaaS', 'Real-Estate', 'Freelance',
      'Supply-Chain', 'Compliance', 'Voice', 'Customer-Success', 'Automation'
    ]
  },
  'k3-agentic-skills': {
    owner: 'Fandry96',
    repo: 'k3-agentic-skills',
    branch: 'main',
    type: 'skills',
    skillFolders: [
      'ai-agents-architect', 'rag-engineer', 'prompt-engineer', 'langgraph',
      'gemini-api-dev', 'embedding-strategies', 'mcp-builder', 'deep-research',
      'react-patterns', 'nextjs-best-practices', 'frontend-design', 'frontend-developer',
      'react-best-practices', 'design-premium', 'design-luxury', 'design-glassmorphism',
      'python-pro', 'fastapi-pro', 'typescript-pro', 'golang-pro', 'rust-pro',
      'docker-expert', 'gcp-cloud-run', 'prisma-expert',
      'security-auditor', 'find-bugs', 'systematic-debugging',
      'codebase-audit-pre-push', 'verification-before-completion',
      'github-actions-templates', 'git-pushing', 'git-advanced-workflows',
      'design-elegant', 'design-editorial', 'design-corporate'
    ]
  }
};

function titleCase(str) {
  return str
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, char => char.toUpperCase());
}

function kebabCase(str) {
  return str.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
}

function sanitizeFilename(str) {
  return str.toLowerCase().replace(/[^a-z0-9-_]/g, '-').replace(/-+/g, '-');
}

function fetchRaw(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        fetchRaw(res.headers.location).then(resolve).catch(reject);
        return;
      }
      if (res.statusCode === 404) {
        reject(new Error(`404: ${url}`));
        return;
      }
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, data }));
    }).on('error', reject);
  });
}

function fetchRepoContents(owner, repo, branch, path = '') {
  const url = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${path}`;
  return fetchRaw(url);
}

function fetchGitHubAPI(owner, repo, branch, path = '') {
  return new Promise((resolve, reject) => {
    const url = `https://api.github.com/repos/${owner}/${repo}/contents/${path}?ref=${branch}`;
    const options = {
      hostname: 'api.github.com',
      path: `/repos/${owner}/${repo}/contents/${path}?ref=${branch}`,
      headers: { 'User-Agent': 'zod-plugins-fetcher' }
    };
    
    https.get(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

function cleanSkillContent(content, source) {
  // Remove YAML frontmatter if present
  let cleaned = content.replace(/^---\n[\s\S]*?\n---\n\n?/, '');
  // Add attribution comment
  return `<!-- Source: ${source} -->\n\n${cleaned.trim()}\n`;
}

function cleanAgentContent(content, source, name) {
  // Remove YAML frontmatter if present
  let cleaned = content.replace(/^---\n[\s\S]*?\n---\n\n?/, '');
  // Add attribution and name header
  return `<!-- Source: ${source} -->\n\n# ${titleCase(name)}\n\n${cleaned.trim()}\n`;
}

async function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

async function fetchAwesomeLlmSkills() {
  console.log('\n🔍 Fetching from awesome-llm-skills...');
  const source = SOURCES['awesome-llm-skills'];
  const { owner, repo, branch } = source;
  let successCount = 0;
  let failCount = 0;

  // Categories mapping
  const categoryMap = {
    'algorithmic-art': 'creative',
    'artifacts-builder': 'development',
    'brand-guidelines': 'business',
    'canvas-design': 'creative',
    'changelog-generator': 'development',
    'competitive-ads-extractor': 'marketing',
    'content-research-writer': 'writing',
    'domain-name-brainstormer': 'business',
    'file-organizer': 'productivity',
    'image-enhancer': 'creative',
    'internal-comms': 'business',
    'invoice-organizer': 'productivity',
    'lead-research-assistant': 'research',
    'mcp-builder': 'development',
    'meeting-insights-analyzer': 'productivity',
    'raffle-winner-picker': 'utilities',
    'skill-creator': 'development',
    'slack-gif-creator': 'communication',
    'theme-factory': 'creative',
    'video-downloader': 'utilities',
    'webapp-testing': 'development'
  };

  await ensureDir(SKILLS_DIR);

  for (const folder of source.skillFolders) {
    try {
      const url = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${folder}/SKILL.md`;
      const { status, data } = await fetchRaw(url);
      
      if (status === 200 && data && data.length > 50) {
        const category = categoryMap[folder] || 'general';
        const categoryDir = path.join(SKILLS_DIR, category);
        await ensureDir(categoryDir);
        
        const cleaned = cleanSkillContent(data, `awesome-llm-skills/${folder}`);
        const filename = `${sanitizeFilename(folder)}.md`;
        fs.writeFileSync(path.join(categoryDir, filename), cleaned);
        console.log(`  ✓ ${folder} -> ${category}/${filename}`);
        successCount++;
      } else {
        console.log(`  ✗ ${folder}: empty or not found`);
        failCount++;
      }
    } catch (e) {
      console.log(`  ✗ ${folder}: ${e.message}`);
      failCount++;
    }
  }

  console.log(`  Result: ${successCount} succeeded, ${failCount} failed`);
  return { success: successCount, failed: failCount };
}

async function fetchOpenclawSkills() {
  console.log('\n🔍 Fetching from awesome-openclaw-skills...');
  const source = SOURCES['awesome-openclaw-skills'];
  const { owner, repo, branch } = source;
  let successCount = 0;
  let failCount = 0;

  await ensureDir(SKILLS_DIR);

  for (const category of source.categories) {
    try {
      // List contents of each category folder
      const contents = await fetchGitHubAPI(owner, repo, branch, `skills/${category}`);
      
      if (Array.isArray(contents)) {
        const skillFolders = contents.filter(item => item.type === 'directory');
        
        for (const skill of skillFolders) {
          try {
            const skillName = skill.name;
            const url = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/skills/${category}/${skillName}/SKILL.md`;
            const { status, data } = await fetchRaw(url);
            
            if (status === 200 && data && data.length > 50) {
              const categoryDir = path.join(SKILLS_DIR, category);
              await ensureDir(categoryDir);
              
              const cleaned = cleanSkillContent(data, `awesome-openclaw-skills/${category}/${skillName}`);
              const filename = `${sanitizeFilename(skillName)}.md`;
              fs.writeFileSync(path.join(categoryDir, filename), cleaned);
              console.log(`  ✓ ${category}/${skillName}`);
              successCount++;
            }
          } catch (e) {
            // Skip if SKILL.md not found
          }
        }
      }
    } catch (e) {
      // Skip category if not found
    }
  }

  console.log(`  Result: ${successCount} succeeded, ${failCount} failed`);
  return { success: successCount, failed: failCount };
}

async function fetchOpenclawAgents() {
  console.log('\n🔍 Fetching from awesome-openclaw-agents...');
  const source = SOURCES['awesome-openclaw-agents'];
  const { owner, repo, branch } = source;
  let successCount = 0;
  let failCount = 0;

  await ensureDir(AGENTS_DIR);

  for (const category of source.categories) {
    try {
      const contents = await fetchGitHubAPI(owner, repo, branch, `agents/${category}`);
      
      if (Array.isArray(contents)) {
        const agentFolders = contents.filter(item => item.type === 'directory');
        
        for (const agent of agentFolders) {
          try {
            const agentName = agent.name;
            // Try SOUL.md first, then README.md
            let content = null;
            let sourceFile = '';
            
            const soulUrl = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/agents/${category}/${agentName}/SOUL.md`;
            const soulResult = await fetchRaw(soulUrl);
            
            if (soulResult.status === 200 && soulResult.data && soulResult.data.length > 50) {
              content = soulResult.data;
              sourceFile = 'SOUL.md';
            } else {
              const readmeUrl = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/agents/${category}/${agentName}/README.md`;
              const readmeResult = await fetchRaw(readmeUrl);
              if (readmeResult.status === 200 && readmeResult.data && readmeResult.data.length > 50) {
                content = readmeResult.data;
                sourceFile = 'README.md';
              }
            }
            
            if (content) {
              const categoryDir = path.join(AGENTS_DIR, category.toLowerCase().replace(/[^a-z0-9-]/g, ''));
              await ensureDir(categoryDir);
              
              const cleaned = cleanAgentContent(content, `awesome-openclaw-agents/${category}/${agentName}`, agentName);
              const filename = `${sanitizeFilename(agentName)}.md`;
              fs.writeFileSync(path.join(categoryDir, filename), cleaned);
              console.log(`  ✓ ${category}/${agentName} (from ${sourceFile})`);
              successCount++;
            }
          } catch (e) {
            // Skip
          }
        }
      }
    } catch (e) {
      // Skip category
    }
  }

  console.log(`  Result: ${successCount} succeeded, ${failCount} failed`);
  return { success: successCount, failed: failCount };
}

async function fetchK3AgenticSkills() {
  console.log('\n🔍 Fetching from k3-agentic-skills...');
  const source = SOURCES['k3-agentic-skills'];
  const { owner, repo, branch } = source;
  let successCount = 0;
  let failCount = 0;

  const categoryMap = {
    'ai-agents-architect': 'ai-agents',
    'rag-engineer': 'ai-agents',
    'prompt-engineer': 'ai-agents',
    'langgraph': 'ai-agents',
    'gemini-api-dev': 'ai-agents',
    'embedding-strategies': 'ai-agents',
    'mcp-builder': 'ai-agents',
    'deep-research': 'ai-agents',
    'react-patterns': 'frontend',
    'nextjs-best-practices': 'frontend',
    'frontend-design': 'frontend',
    'frontend-developer': 'frontend',
    'react-best-practices': 'frontend',
    'design-premium': 'design',
    'design-luxury': 'design',
    'design-glassmorphism': 'design',
    'design-elegant': 'design',
    'design-editorial': 'design',
    'design-corporate': 'design',
    'python-pro': 'backend',
    'fastapi-pro': 'backend',
    'typescript-pro': 'backend',
    'golang-pro': 'backend',
    'rust-pro': 'backend',
    'docker-expert': 'devops',
    'gcp-cloud-run': 'devops',
    'prisma-expert': 'backend',
    'security-auditor': 'security',
    'find-bugs': 'security',
    'systematic-debugging': 'security',
    'codebase-audit-pre-push': 'security',
    'verification-before-completion': 'security',
    'github-actions-templates': 'devops',
    'git-pushing': 'devops',
    'git-advanced-workflows': 'devops'
  };

  await ensureDir(SKILLS_DIR);

  for (const folder of source.skillFolders) {
    try {
      const url = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/skills/${folder}/SKILL.md`;
      const { status, data } = await fetchRaw(url);
      
      if (status === 200 && data && data.length > 50) {
        const category = categoryMap[folder] || 'general';
        const categoryDir = path.join(SKILLS_DIR, category);
        await ensureDir(categoryDir);
        
        const cleaned = cleanSkillContent(data, `k3-agentic-skills/${folder}`);
        const filename = `${sanitizeFilename(folder)}.md`;
        fs.writeFileSync(path.join(categoryDir, filename), cleaned);
        console.log(`  ✓ ${folder} -> ${category}/${filename}`);
        successCount++;
      } else {
        console.log(`  ✗ ${folder}: empty or not found`);
        failCount++;
      }
    } catch (e) {
      console.log(`  ✗ ${folder}: ${e.message}`);
      failCount++;
    }
  }

  console.log(`  Result: ${successCount} succeeded, ${failCount} failed`);
  return { success: successCount, failed: failCount };
}

async function updateIndex() {
  console.log('\n📝 Updating index.json...');
  
  const indexPath = path.join(BASE_DIR, 'index.json');
  const index = JSON.parse(fs.readFileSync(indexPath, 'utf8'));

  // Collect all skill files
  const skillFiles = [];
  if (fs.existsSync(SKILLS_DIR)) {
    const skillCategories = fs.readdirSync(SKILLS_DIR).filter(f => 
      fs.statSync(path.join(SKILLS_DIR, f)).isDirectory()
    );
    for (const cat of skillCategories) {
      const files = fs.readdirSync(path.join(SKILLS_DIR, cat)).filter(f => f.endsWith('.md'));
      for (const file of files) {
        skillFiles.push(`skills/${cat}/${file}`);
      }
    }
  }

  // Collect all agent files
  const agentFiles = [];
  if (fs.existsSync(AGENTS_DIR)) {
    const agentCategories = fs.readdirSync(AGENTS_DIR).filter(f => 
      fs.statSync(path.join(AGENTS_DIR, f)).isDirectory()
    );
    for (const cat of agentCategories) {
      const files = fs.readdirSync(path.join(AGENTS_DIR, cat)).filter(f => f.endsWith('.md'));
      for (const file of files) {
        agentFiles.push(`agents/${cat}/${file}`);
      }
    }
  }

  index.skills = skillFiles;
  index.agents = agentFiles;

  fs.writeFileSync(indexPath, JSON.stringify(index, null, 2) + '\n');
  console.log(`  Skills: ${skillFiles.length}, Agents: ${agentFiles.length}`);
}

async function main() {
  console.log('🚀 Fetching skills and agents from multiple sources...\n');
  console.log('=' .repeat(60));

  const results = {
    'awesome-llm-skills': await fetchAwesomeLlmSkills(),
    'awesome-openclaw-skills': await fetchOpenclawSkills(),
    'awesome-openclaw-agents': await fetchOpenclawAgents(),
    'k3-agentic-skills': await fetchK3AgenticSkills()
  };

  console.log('\n' + '='.repeat(60));
  console.log('📊 SUMMARY:');
  console.log('-'.repeat(60));
  
  let totalSuccess = 0;
  let totalFailed = 0;
  for (const [source, result] of Object.entries(results)) {
    console.log(`  ${source}: ${result.success} succeeded, ${result.failed} failed`);
    totalSuccess += result.success;
    totalFailed += result.failed;
  }
  
  console.log('-'.repeat(60));
  console.log(`TOTAL: ${totalSuccess} succeeded, ${totalFailed} failed`);
  console.log('='.repeat(60));

  await updateIndex();

  console.log('\n✅ Done!');
}

main().catch(console.error);
