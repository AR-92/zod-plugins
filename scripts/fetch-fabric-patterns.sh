#!/bin/bash

# Script to fetch Fabric patterns and categorize them for zod-plugins

PATTERNS_URL="https://raw.githubusercontent.com/danielmiessler/fabric/main/data/patterns"
OUTPUT_DIR="/home/ranag/Documents/zod/zod-plugins/prompts"

# Define categories and their patterns
declare -A CATEGORIES

# Analysis patterns
CATEGORIES[analysis]="
analyze_claims
analyze_comments
analyze_debate
analyze_discord_structure
analyze_email_headers
analyze_incident
analyze_interviewer_techniques
analyze_logs
analyze_malware
analyze_military_strategy
analyze_mistakes
analyze_paper
analyze_paper_simple
analyze_patent
analyze_personality
analyze_presentation
analyze_product_feedback
analyze_risk
analyze_sales_call
analyze_spiritual_text
analyze_tech_impact
analyze_terraform_plan
analyze_threat_report
analyze_threat_report_cmds
analyze_threat_report_trends
analyze_bill
analyze_bill_short
analyze_candidates
analyze_cfp_submission
analyze_proposition
analyze_prose
analyze_prose_json
analyze_prose_pinker
analyze_answers
check_falsifiability
concall_summary
"

# Creation patterns
CATEGORIES[creation]="
create_coding_project
create_coding_feature
create_design_document
create_design_system
create_diy
create_excalidraw_visualization
create_flash_cards
create_graph_from_input
create_hormozi_offer
create_idea_compass
create_investigation_visualization
create_keynote
create_loe_document
create_logo
create_markmap_visualization
create_mermaid_visualization
create_mermaid_visualization_for_github
create_network_threat_landscape
create_newsletter_entry
create_npc
create_prd
create_prediction_block
create_quiz
create_reading_plan
create_recursive_outline
create_report_finding
create_rpg_summary
create_security_update
create_show_intro
create_sigma_rules
create_slides
create_story_about_people_interaction
create_story_about_person
create_story_explanation
create_academic_paper
create_ai_jobs_analysis
create_aphorisms
create_art_prompt
create_bd_issue
create_better_frame
create_command
create_conceptmap
create_cyber_summary
create_formal_email
create_git_diff_commit
create_golden_rules
create_micro_summary
create_mnemonic_phrases
create_pattern
create_5_sentence_summary
"

# Writing patterns
CATEGORIES[writing]="
capture_thinkers_work
clean_text
compare_and_contrast
convert_to_markdown
apply_ul_tags
"

# Coding patterns
CATEGORIES[coding]="
coding_master
create_command
create_git_diff_commit
create_sigma_rules
analyze_malware
analyze_terraform_plan
create_coding_feature
create_coding_project
"

# Security patterns
CATEGORIES[security]="
analyze_threat_report
analyze_threat_report_cmds
analyze_threat_report_trends
analyze_malware
analyze_incident
analyze_risk
create_network_threat_landscape
create_security_update
create_sigma_rules
audit_consent
audit_transparency
ask_secure_by_design_questions
"

# Productivity patterns
CATEGORIES[productivity]="
create_micro_summary
create_5_sentence_summary
create_flash_cards
create_reading_plan
create_quiz
create_mnemonic_phrases
create_idea_compass
create_recursive_outline
agility_story
ai
"

# Communication patterns
CATEGORIES[communication]="
create_formal_email
create_slides
create_keynote
create_show_intro
create_newsletter_entry
concall_summary
create_story_about_people_interaction
create_story_about_person
answer_interview_question
analyze_sales_call
analyze_presentation
"

# Fetch patterns for each category
for category in "${!CATEGORIES[@]}"; do
  echo "Processing category: $category"
  patterns=${CATEGORIES[$category]}
  
  for pattern in $patterns; do
    echo "  Fetching: $pattern"
    url="$PATTERNS_URL/$pattern/system.md"
    output_file="$OUTPUT_DIR/$category/$pattern.md"
    
    # Fetch the pattern
    response=$(curl -s -o "$output_file" -w "%{http_code}" "$url")
    
    if [ "$response" = "200" ]; then
      # Add frontmatter to the file
      temp_file=$(mktemp)
      echo "---" > "$temp_file"
      echo "id: $pattern" >> "$temp_file"
      echo "name: $(echo "$pattern" | sed 's/_/ /g' | title_case)" >> "$temp_file"
      echo "category: $category" >> "$temp_file"
      echo "source: fabric" >> "$temp_file"
      echo "url: https://github.com/danielmiessler/fabric/tree/main/data/patterns/$pattern" >> "$temp_file"
      echo "---" >> "$temp_file"
      echo "" >> "$temp_file"
      cat "$output_file" >> "$temp_file"
      mv "$temp_file" "$output_file"
    else
      echo "    Failed to fetch $pattern (HTTP $response)"
      rm -f "$output_file"
    fi
  done
done

echo "Done fetching patterns!"
