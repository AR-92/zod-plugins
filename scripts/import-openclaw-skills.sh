#!/bin/bash

SKILLS_DIR="/home/ranag/Documents/zod/zod-plugins/skills"
OPENCLAW_SKILLS="/tmp/skills-openclaw/skills"

echo "Importing OpenClaw skills..."

# Category mapping based on skill name patterns
categorize() {
  local name="$1"
  case "$name" in
    *agent*|*orchestrat*|*workflow*|*autonom*|*multi-agent*) echo "agent-frameworks" ;;
    *react*|*nextjs*|*vue*|*angular*|*frontend*|*css*|*tailwind*|*html*|*typescript*|*javascript*|*svelte*) echo "frontend" ;;
    *python*|*fastapi*|*django*|*flask*|*node*|*express*|*api*|*backend*|*graphql*|*rest*) echo "backend" ;;
    *docker*|*kubernetes*|*k8s*|*terraform*|*aws*|*gcp*|*azure*|*infra*|*deploy*|*ci*|*cd*|*github-action*|*pipeline*) echo "devops" ;;
    *sql*|*database*|*postgres*|*mysql*|*mongodb*|*redis*|*db*|*data*|*etl*|*warehouse*) echo "data" ;;
    *security*|*auth*|*vuln*|*pentest*|*audit*|*guard*|*secret*|*token*|*credential*) echo "security" ;;
    *test*|*qa*|*playwright*|*cypress*|*jest*|*vitest*|*e2e*|*unit-test*|*integration-test*) echo "testing" ;;
    *git*|*commit*|*pr*|*review*|*changelog*|*refactor*|*debug*|*code*) echo "development" ;;
    *doc*|*pdf*|*docx*|*xlsx*|*pptx*|*spreadsheet*|*presentation*|*slide*|*notion*|*document*) echo "documents" ;;
    *email*|*mail*|*gmail*|*outlook*|*calendar*|*meet*|*schedule*|*inbox*) echo "communication" ;;
    *slack*|*discord*|*teams*|*telegram*|*whatsapp*|*signal*|*chat*|*messenger*|*bluebubbles*) echo "messaging" ;;
    *twitter*|*x-*|*bluesky*|*linkedin*|*reddit*|*instagram*|*tiktok*|*youtube*|*social*) echo "social-media" ;;
    *finance*|*trading*|*stock*|*crypto*|*binance*|*wallet*|*payment*|*invoice*|*stripe*|*paypal*|*tax*|*budget*|*ynab*) echo "finance" ;;
    *health*|*medical*|*fitness*|*workout*|*meal*|*symptom*|*wellness*|*adhd*|*sleep*) echo "health" ;;
    *video*|*audio*|*music*|*spotify*|*podcast*|*media*|*image*|*photo*|*animation*|*generate*) echo "media" ;;
    *blog*|*write*|*content*|*seo*|*copy*|*article*|*newsletter*|*story*|*book*) echo "writing" ;;
    *research*|*search*|*brave*|*google*|*arxiv*|*paper*|*analyze*|*scraper*|*crawl*) echo "research" ;;
    *home*|*iot*|*smart*|*alexa*|*home-assistant*|*light*|*climate*) echo "smart-home" ;;
    *apple*|*ios*|*macos*|*iphone*|*contacts*|*remind*|*notes*|*calendar*|*music*|*photos*) echo "apple" ;;
    *1password*|*bitwarden*|*password*|*vault*) echo "security" ;;
    *shop*|*ecommerce*|*store*|*product*|*inventory*|*price*|*shopping*) echo "ecommerce" ;;
    *travel*|*flight*|*hotel*|*trip*) echo "travel" ;;
    *weather*|*news*|*bbc*|*xkcd*|*bible*) echo "utilities" ;;
    *notion*|*obsidian*|*roam*|*logseq*|*knowledge*|*memory*) echo "knowledge" ;;
    *linear*|*jira*|*asana*|*trello*|*todo*|*task*|*project*|*planner*) echo "productivity" ;;
    *web*|*browser*|*scrape*|*crawl*|*fetch*|*http*|*url*|*sitemap*) echo "web" ;;
    *ai*|*llm*|*model*|*prompt*|*claude*|*openai*|*gemini*|*antigravity*) echo "ai-core" ;;
    *) echo "other" ;;
  esac
}

count=0
empty=0
failed=0

for skill_dir in "$OPENCLAW_SKILLS"/*/; do
  skill_name=$(basename "$skill_dir")
  
  if [ -f "$skill_dir/SKILL.md" ]; then
    # Get file size
    file_size=$(wc -c < "$skill_dir/SKILL.md")
    
    if [ "$file_size" -gt 50 ]; then
      category=$(categorize "$skill_name")
      category_dir="$SKILLS_DIR/openclaw/$category"
      mkdir -p "$category_dir"
      
      cp "$skill_dir/SKILL.md" "$category_dir/${skill_name}.md"
      echo "  ✓ $category/$skill_name"
      ((count++))
    else
      ((empty++))
    fi
  else
    ((failed++))
  fi
done

echo ""
echo "✅ Import complete:"
echo "   Imported: $count"
echo "   Empty/Too small: $empty"
echo "   No SKILL.md: $failed"
