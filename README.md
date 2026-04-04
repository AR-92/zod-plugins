# Zod Plugins

External plugins for zod-studio - loaded at runtime via HTTP.

## Structure

```
zod-plugins/
├── tools/          # JavaScript files (.js)
├── agents/         # Markdown files (.md)
├── skills/         # Markdown files (.md)
├── prompts/        # Markdown files (.md) with categories
│   ├── analysis/       # 36 analysis patterns from Fabric
│   ├── creation/       # 50 creation patterns from Fabric
│   ├── writing/        # 5 writing patterns from Fabric
│   ├── coding/         # 8 coding patterns from Fabric
│   ├── security/       # 12 security patterns from Fabric
│   ├── productivity/   # 10 productivity patterns from Fabric
│   └── communication/  # 11 communication patterns from Fabric
└── index.json      # Plugin registry
```

## Plugin Types

### Tools (`.js` files)
Executable JavaScript functions that agents can call.

### Agents (`.md` files)
Agent personas with system prompts and behaviors.

### Skills (`.md` files)
Expert personas with specialized knowledge.

### Prompts (`.md` files)
Prompt templates with variables. Includes 132 patterns from [Fabric](https://github.com/danielmiessler/fabric) organized into categories.

## Prompt Categories

### Analysis (36 patterns)
Patterns for analyzing claims, debates, papers, personalities, security incidents, and more.

**Key patterns:** `analyze_claims`, `analyze_debate`, `analyze_paper`, `analyze_personality`, `analyze_threat_report`, `analyze_malware`, `analyze_risk`, `check_falsifiability`

### Creation (50 patterns)
Patterns for creating projects, documents, designs, visualizations, and content.

**Key patterns:** `create_coding_project`, `create_design_document`, `create_prd`, `create_slides`, `create_logo`, `create_quiz`, `create_flash_cards`, `create_sigma_rules`

### Writing (5 patterns)
Patterns for writing, editing, and transforming text.

**Patterns:** `clean_text`, `convert_to_markdown`, `compare_and_contrast`, `capture_thinkers_work`, `apply_ul_tags`

### Coding (8 patterns)
Patterns for programming, development workflows, and technical tasks.

**Key patterns:** `coding_master`, `create_coding_project`, `create_command`, `create_git_diff_commit`

### Security (12 patterns)
Patterns for security analysis, threat assessment, and secure design.

**Key patterns:** `analyze_threat_report`, `analyze_malware`, `analyze_incident`, `create_sigma_rules`, `audit_consent`, `ask_secure_by_design_questions`

### Productivity (10 patterns)
Patterns for learning, summarization, and personal productivity.

**Key patterns:** `create_micro_summary`, `create_5_sentence_summary`, `create_flash_cards`, `create_reading_plan`, `create_quiz`, `create_idea_compass`

### Communication (11 patterns)
Patterns for presentations, emails, storytelling, and professional communication.

**Key patterns:** `create_formal_email`, `create_slides`, `create_keynote`, `create_newsletter_entry`, `answer_interview_question`

## Usage

Plugins are loaded at runtime from a URL:

```javascript
import { createPluginLoader } from './utils/pluginLoader.js';

const loader = createPluginLoader({
  baseUrl: 'https://your-server.com/zod-plugins'
});

await loader.loadAll(toolManager);
```

## Adding a Tool

```javascript
// tools/my-tool.js
export default {
  id: 'my-tool',
  name: 'My Tool',
  description: 'What this tool does',
  parameters: {
    type: 'object',
    properties: {
      input: { type: 'string', description: 'Input description' }
    },
    required: ['input']
  },
  execute: async (args) => {
    // Your implementation
    return {
      content: [{ type: 'text', text: 'Result' }]
    };
  }
};
```

## Adding an Agent/Skill/Prompt

```markdown
<!-- agents/my-agent.md -->
---
id: my-agent
name: My Agent
description: Agent description
---

## System Prompt

You are a helpful assistant...

## Capabilities

- Capability 1
- Capability 2
```

## Registry

Update `index.json` to register new plugins:

```json
{
  "tools": ["tools/my-tool.js"],
  "agents": ["agents/my-agent.md"],
  "skills": ["skills/my-skill.md"],
  "prompts": ["prompts/my-prompt.md"]
}
```
