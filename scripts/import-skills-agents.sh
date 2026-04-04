#!/bin/bash
set -e

SKILLS_DIR="/home/ranag/Documents/zod/zod-plugins/skills"
AGENTS_DIR="/home/ranag/Documents/zod/zod-plugins/agents"

echo "Importing skills and agents from cloned repos..."

# Create directories
mkdir -p "$SKILLS_DIR" "$AGENTS_DIR"

# ===== IMPORT VERCEL AGENT-SKILLS =====
echo ""
echo "📦 Importing from vercel-labs/agent-skills..."
VERCEL_SKILLS="/tmp/skills-vercel/skills"
if [ -d "$VERCEL_SKILLS" ]; then
  for skill_folder in "$VERCEL_SKILLS"/*/; do
    skill_name=$(basename "$skill_folder")
    # Find SKILL.md or AGENTS.md
    if [ -f "$skill_folder/SKILL.md" ]; then
      cat "$skill_folder/SKILL.md" > "$SKILLS_DIR/${skill_name}.md"
      echo "  ✓ ${skill_name} (SKILL.md)"
    elif [ -f "$skill_folder/AGENTS.md" ]; then
      cat "$skill_folder/AGENTS.md" > "$SKILLS_DIR/${skill_name}.md"
      echo "  ✓ ${skill_name} (AGENTS.md)"
    fi
  done
fi

# ===== IMPORT ANTHROPIC SKILLS =====
echo ""
echo "📦 Importing from anthropics/skills..."
ANTHROPIC_SKILLS="/tmp/skills-anthropic/skills"
if [ -d "$ANTHROPIC_SKILLS" ]; then
  for skill_folder in "$ANTHROPIC_SKILLS"/*/; do
    skill_name=$(basename "$skill_folder")
    if [ -f "$skill_folder/SKILL.md" ]; then
      cat "$skill_folder/SKILL.md" > "$SKILLS_DIR/anthropic-${skill_name}.md"
      echo "  ✓ anthropic-${skill_name}"
    fi
  done
fi

# ===== IMPORT VERCEL-LABS SKILLS =====
echo ""
echo "📦 Importing from vercel-labs/skills..."
VERCEL_LABS_SKILLS="/tmp/skills-vercel-labs/skills"
if [ -d "$VERCEL_LABS_SKILLS" ]; then
  for skill_folder in "$VERCEL_LABS_SKILLS"/*/; do
    skill_name=$(basename "$skill_folder")
    if [ -f "$skill_folder/SKILL.md" ]; then
      cat "$skill_folder/SKILL.md" > "$SKILLS_DIR/${skill_name}.md"
      echo "  ✓ ${skill_name}"
    fi
  done
fi

# ===== IMPORT OPENCLAW AGENTS =====
echo ""
echo "📦 Importing from awesome-openclaw-agents..."
OPENCLAW_AGENTS="/tmp/agents-openclaw/agents"
if [ -d "$OPENCLAW_AGENTS" ]; then
  for category_dir in "$OPENCLAW_AGENTS"/*/; do
    category=$(basename "$category_dir")
    mkdir -p "$AGENTS_DIR/$category"
    for agent_folder in "$category_dir"/*/; do
      agent_name=$(basename "$agent_folder")
      # Try SOUL.md first, then README.md
      if [ -f "$agent_folder/SOUL.md" ]; then
        cat "$agent_folder/SOUL.md" > "$AGENTS_DIR/$category/${agent_name}.md"
        echo "  ✓ ${category}/${agent_name} (SOUL.md)"
      elif [ -f "$agent_folder/README.md" ]; then
        cat "$agent_folder/README.md" > "$AGENTS_DIR/$category/${agent_name}.md"
        echo "  ✓ ${category}/${agent_name} (README.md)"
      fi
    done
  done
fi

echo ""
echo "✅ Done!"
echo ""
echo "Skills imported: $(ls "$SKILLS_DIR"/*.md 2>/dev/null | wc -l) files"
echo "Agent categories: $(ls -d "$AGENTS_DIR"/*/ 2>/dev/null | wc -l)"
echo "Agent files: $(find "$AGENTS_DIR" -name "*.md" 2>/dev/null | wc -l)"
