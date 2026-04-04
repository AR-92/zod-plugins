#!/usr/bin/env node

/**
 * Fetch Fabric patterns and convert to zod-plugins format
 * Categories: analysis, creation, writing, coding, security, productivity, communication
 */

import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const OUTPUT_DIR = path.join(__dirname, '..', 'prompts');
const BASE_URL = 'https://raw.githubusercontent.com/danielmiessler/fabric/main/data/patterns';

// Category definitions with patterns
const CATEGORIES = {
  analysis: {
    description: 'Analysis and evaluation patterns',
    patterns: [
      'analyze_claims', 'analyze_comments', 'analyze_debate', 'analyze_discord_structure',
      'analyze_email_headers', 'analyze_incident', 'analyze_interviewer_techniques',
      'analyze_logs', 'analyze_malware', 'analyze_military_strategy', 'analyze_mistakes',
      'analyze_paper', 'analyze_paper_simple', 'analyze_patent', 'analyze_personality',
      'analyze_presentation', 'analyze_product_feedback', 'analyze_risk', 'analyze_sales_call',
      'analyze_spiritual_text', 'analyze_tech_impact', 'analyze_terraform_plan',
      'analyze_threat_report', 'analyze_threat_report_cmds', 'analyze_threat_report_trends',
      'analyze_bill', 'analyze_bill_short', 'analyze_candidates', 'analyze_cfp_submission',
      'analyze_proposition', 'analyze_prose', 'analyze_prose_json', 'analyze_prose_pinker',
      'analyze_answers', 'check_falsifiability', 'concall_summary'
    ]
  },
  creation: {
    description: 'Content and project creation patterns',
    patterns: [
      'create_coding_project', 'create_coding_feature', 'create_design_document',
      'create_design_system', 'create_diy', 'create_excalidraw_visualization',
      'create_flash_cards', 'create_graph_from_input', 'create_hormozi_offer',
      'create_idea_compass', 'create_investigation_visualization', 'create_keynote',
      'create_loe_document', 'create_logo', 'create_markmap_visualization',
      'create_mermaid_visualization', 'create_mermaid_visualization_for_github',
      'create_network_threat_landscape', 'create_newsletter_entry', 'create_npc',
      'create_prd', 'create_prediction_block', 'create_quiz', 'create_reading_plan',
      'create_recursive_outline', 'create_report_finding', 'create_rpg_summary',
      'create_security_update', 'create_show_intro', 'create_sigma_rules', 'create_slides',
      'create_story_about_people_interaction', 'create_story_about_person',
      'create_story_explanation', 'create_academic_paper', 'create_ai_jobs_analysis',
      'create_aphorisms', 'create_art_prompt', 'create_bd_issue', 'create_better_frame',
      'create_command', 'create_conceptmap', 'create_cyber_summary', 'create_formal_email',
      'create_git_diff_commit', 'create_golden_rules', 'create_micro_summary',
      'create_mnemonic_phrases', 'create_pattern', 'create_5_sentence_summary'
    ]
  },
  writing: {
    description: 'Writing and text transformation patterns',
    patterns: [
      'capture_thinkers_work', 'clean_text', 'compare_and_contrast', 'convert_to_markdown',
      'apply_ul_tags'
    ]
  },
  coding: {
    description: 'Programming and development patterns',
    patterns: [
      'coding_master', 'create_command', 'create_git_diff_commit', 'create_sigma_rules',
      'analyze_malware', 'analyze_terraform_plan', 'create_coding_feature',
      'create_coding_project'
    ]
  },
  security: {
    description: 'Security analysis and implementation patterns',
    patterns: [
      'analyze_threat_report', 'analyze_threat_report_cmds', 'analyze_threat_report_trends',
      'analyze_malware', 'analyze_incident', 'analyze_risk', 'create_network_threat_landscape',
      'create_security_update', 'create_sigma_rules', 'audit_consent', 'audit_transparency',
      'ask_secure_by_design_questions'
    ]
  },
  productivity: {
    description: 'Productivity and learning patterns',
    patterns: [
      'create_micro_summary', 'create_5_sentence_summary', 'create_flash_cards',
      'create_reading_plan', 'create_quiz', 'create_mnemonic_phrases', 'create_idea_compass',
      'create_recursive_outline', 'agility_story', 'ai'
    ]
  },
  communication: {
    description: 'Communication and presentation patterns',
    patterns: [
      'create_formal_email', 'create_slides', 'create_keynote', 'create_show_intro',
      'create_newsletter_entry', 'concall_summary', 'create_story_about_people_interaction',
      'create_story_about_person', 'answer_interview_question', 'analyze_sales_call',
      'analyze_presentation'
    ]
  }
};

function titleCase(str) {
  return str
    .replace(/_/g, ' ')
    .replace(/\b\w/g, char => char.toUpperCase());
}

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        fetchUrl(res.headers.location).then(resolve).catch(reject);
        return;
      }
      
      if (res.statusCode !== 200) {
        reject(new Error(`HTTP ${res.statusCode}: ${url}`));
        return;
      }

      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

async function fetchPattern(patternName) {
  const url = `${BASE_URL}/${patternName}/system.md`;
  return await fetchUrl(url);
}

async function processCategory(categoryName) {
  const category = CATEGORIES[categoryName];
  const categoryDir = path.join(OUTPUT_DIR, categoryName);
  
  // Create category directory
  if (!fs.existsSync(categoryDir)) {
    fs.mkdirSync(categoryDir, { recursive: true });
  }

  console.log(`\nProcessing category: ${categoryName} (${category.description})`);
  
  let successCount = 0;
  let failCount = 0;

  for (const pattern of category.patterns) {
    try {
      console.log(`  Fetching: ${pattern}...`);
      const content = await fetchPattern(pattern);
      
      // Create frontmatter
      const frontmatter = `---
id: ${pattern}
name: ${titleCase(pattern)}
category: ${categoryName}
description: ${category.description}
source: fabric
url: https://github.com/danielmiessler/fabric/tree/main/data/patterns/${pattern}
---

`;

      // Write file
      const outputFile = path.join(categoryDir, `${pattern}.md`);
      fs.writeFileSync(outputFile, frontmatter + content);
      console.log(`    ✓ Saved to ${outputFile}`);
      successCount++;
    } catch (error) {
      console.log(`    ✗ Failed: ${error.message}`);
      failCount++;
    }
  }

  console.log(`\n  ${categoryName}: ${successCount} succeeded, ${failCount} failed`);
  return { success: successCount, failed: failCount };
}

async function updateIndexJson() {
  const indexPath = path.join(OUTPUT_DIR, '..', 'index.json');
  const index = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
  
  // Collect all prompt files from categories
  const promptFiles = [];
  const categories = fs.readdirSync(OUTPUT_DIR).filter(f => 
    fs.statSync(path.join(OUTPUT_DIR, f)).isDirectory()
  );

  for (const category of categories) {
    const categoryDir = path.join(OUTPUT_DIR, category);
    const files = fs.readdirSync(categoryDir).filter(f => f.endsWith('.md'));
    for (const file of files) {
      promptFiles.push(`${category}/${file}`);
    }
  }

  // Keep existing prompts and add new ones
  const existingPrompts = index.prompts || [];
  index.prompts = [...existingPrompts, ...promptFiles];
  
  fs.writeFileSync(indexPath, JSON.stringify(index, null, 2) + '\n');
  console.log('\nUpdated index.json with new prompts');
}

async function main() {
  console.log('Fetching Fabric patterns for zod-plugins...\n');
  
  const results = { totalSuccess: 0, totalFailed: 0 };
  
  // Process each category
  for (const category of Object.keys(CATEGORIES)) {
    const result = await processCategory(category);
    results.totalSuccess += result.success;
    results.totalFailed += result.failed;
  }

  console.log('\n' + '='.repeat(60));
  console.log(`Total: ${results.totalSuccess} succeeded, ${results.totalFailed} failed`);
  console.log('='.repeat(60));

  // Update index
  console.log('\nUpdating index.json...');
  await updateIndexJson();

  console.log('\nDone! Categories created:');
  console.log(Object.keys(CATEGORIES).map(c => `  - ${c}`).join('\n'));
}

main().catch(console.error);
