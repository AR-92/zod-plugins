#!/bin/bash

SKILLS_DIR="/home/ranag/Documents/zod/zod-plugins/skills/openclaw"
OTHER_DIR="$SKILLS_DIR/other"

recategorize() {
  local name="$1"
  case "$name" in
    *cli*|*cmd*|*command*|*terminal*|*shell*|*script*) echo "utilities" ;;
    *mcp*|*server*|*tool*|*integration*|*connect*|*bridge*) echo "agent-frameworks" ;;
    *template*|*boiler*|*starter*|*scaffold*|*generator*|*create*) echo "development" ;;
    *analytics*|*metric*|*dashboard*|*report*|*insight*|*statistic*) echo "data" ;;
    *monitor*|*watch*|*alert*|*track*|*status*|*health*) echo "utilities" ;;
    *optimize*|*perform*|*speed*|*cache*|*compress*) echo "development" ;;
    *extract*|*parse*|*transform*|*format*|*clean*|*convert*) echo "data" ;;
    *setup*|*config*|*init*|*install*|*bootstrap*|*env*) echo "devops" ;;
    *migrate*|*sync*|*backup*|*restore*|*import*|*export*) echo "data" ;;
    *validate*|*check*|*verify*|*lint*|*inspect*) echo "testing" ;;
    *deploy*|*release*|*publish*|*push*|*upload*) echo "devops" ;;
    *workflow*|*pipeline*|*orchestr*|*flow*|*process*) echo "agent-frameworks" ;;
    *plugin*|*extension*|*addon*|*module*|*package*) echo "development" ;;
    *helper*|*assistant*|*wizard*|*guide*|*copilot*) echo "utilities" ;;
    *builder*|*maker*|*creator*|*craft*|*forge*) echo "development" ;;
    *reader*|*viewer*|*display*|*show*|*render*) echo "utilities" ;;
    *fetcher*|*loader*|*getter*|*retriever*|*finder*|*searcher*) echo "web" ;;
    *poster*|*publisher*|*broadcaster*|*sender*) echo "communication" ;;
    *manager*|*organizer*|*planner*|*scheduler*|*coordinator*) echo "productivity" ;;
    *writer*|*author*|*composer*|*editor*|*drafter*) echo "writing" ;;
    *designer*|*styler*|*theme*|*decorat*|*beautif*) echo "frontend" ;;
    *explorer*|*browser*|*navigator*|*viewer*|*scout*) echo "web" ;;
    *analyzer*|*auditor*|*reviewer*|*assessor*|*evaluat*) echo "data" ;;
    *notifier*|*messenger*|*messaging*) echo "messaging" ;;
    *downloader*|*grabber*|*saver*|*ripper*) echo "utilities" ;;
    *timer*|*clock*|*countdown*|*reminder*) echo "productivity" ;;
    *weather*|*forecast*|*climate*) echo "utilities" ;;
    *news*|*headline*|*digest*|*curator*) echo "research" ;;
    *crypto*|*cipher*|*encrypt*|*hash*|*sign*) echo "security" ;;
    *game*|*fun*|*play*|*puzzle*|*quiz*|*trivia*) echo "utilities" ;;
    *map*|*location*|*geo*|*place*|*gps*|*coordinate*) echo "utilities" ;;
    *file*|*folder*|*directory*|*organize*|*rename*|*move*) echo "productivity" ;;
    *image*|*photo*|*picture*|*screenshot*|*thumbnail*) echo "media" ;;
    *video*|*movie*|*clip*|*stream*) echo "media" ;;
    *audio*|*sound*|*music*|*podcast*|*voice*|*speech*) echo "media" ;;
    *pdf*|*document*|*paper*|*doc*) echo "documents" ;;
    *spreadsheet*|*excel*|*csv*|*table*) echo "data" ;;
    *presentation*|*slide*|*deck*|*keynote*) echo "documents" ;;
    *email*|*mail*|*newsletter*) echo "communication" ;;
    *calendar*|*event*|*appointment*|*meeting*) echo "productivity" ;;
    *contact*|*address*|*phone*|*crm*) echo "productivity" ;;
    *todo*|*task*|*checklist*|*note*|*memo*) echo "productivity" ;;
    *habit*|*routine*|*daily*|*tracker*) echo "health" ;;
    *fitness*|*workout*|*exercise*|*gym*) echo "health" ;;
    *recipe*|*meal*|*cook*|*food*|*kitchen*) echo "health" ;;
    *budget*|*expense*|*spend*|*saving*|*invest*) echo "finance" ;;
    *invoice*|*bill*|*receipt*|*payment*) echo "finance" ;;
    *tax*|*account*|*audit*|*compliance*) echo "finance" ;;
    *password*|*credential*|*secret*|*token*|*key*|*vault*) echo "security" ;;
    *access*|*permission*|*role*|*auth*|*identity*) echo "security" ;;
    *scan*|*detect*|*threat*|*vuln*|*risk*|*patch*) echo "security" ;;
    *blog*|*article*|*post*|*content*|*seo*|*copywriting*) echo "writing" ;;
    *book*|*novel*|*story*|*chapter*) echo "writing" ;;
    *resume*|*cv*|*cover*|*interview*|*career*) echo "productivity" ;;
    *learn*|*study*|*course*|*lesson*|*tutorial*|*edu*) echo "research" ;;
    *academic*|*paper*|*thesis*|*dissertation*|*citation*) echo "research" ;;
    *shop*|*cart*|*order*|*product*|*inventory*|*warehouse*) echo "ecommerce" ;;
    *price*|*discount*|*coupon*|*deal*|*offer*) echo "ecommerce" ;;
    *review*|*rating*|*feedback*|*testimonial*) echo "ecommerce" ;;
    *travel*|*flight*|*hotel*|*booking*|*trip*|*itinerary*) echo "travel" ;;
    *restaurant*|*food*|*dining*|*recipe*|*cook*) echo "health" ;;
    *sport*|*fitness*|*gym*|*workout*|*exercise*) echo "health" ;;
    *meditation*|*mindful*|*sleep*|*relax*|*breath*) echo "health" ;;
    *home*|*iot*|*light*|*thermostat*|*smart*) echo "smart-home" ;;
    *apple*|*ios*|*mac*|*iphone*|*icloud*) echo "apple" ;;
    *google*|*android*|*chrome*|*drive*|*gmail*) echo "web" ;;
    *microsoft*|*windows*|*office*|*teams*|*azure*) echo "web" ;;
    *linux*|*unix*|*bash*|*ssh*|*server*) echo "devops" ;;
    *git*|*commit*|*branch*|*merge*|*rebase*|*push*) echo "development" ;;
    *docker*|*container*|*kubernetes*|*pod*) echo "devops" ;;
    *aws*|*gcp*|*cloud*|*serverless*|*lambda*) echo "devops" ;;
    *api*|*endpoint*|*rest*|*graphql*|*webhook*) echo "backend" ;;
    *database*|*db*|*query*|*sql*|*nosql*|*mongo*|*postgres*) echo "data" ;;
    *frontend*|*ui*|*ux*|*component*|*widget*|*page*) echo "frontend" ;;
    *css*|*style*|*theme*|*color*|*font*|*layout*) echo "frontend" ;;
    *test*|*spec*|*assert*|*mock*|*stub*|*fixture*) echo "testing" ;;
    *debug*|*trace*|*log*|*error*|*exception*) echo "development" ;;
    *refactor*|*clean*|*improve*|*optimize*|*simplify*) echo "development" ;;
    *document*|*comment*|*explain*|*describe*) echo "documents" ;;
    *social*|*network*|*community*|*follow*|*like*|*share*) echo "social-media" ;;
    *twitter*|*x*|*tweet*|*thread*) echo "social-media" ;;
    *facebook*|*instagram*|*whatsapp*) echo "social-media" ;;
    *linkedin*|*professional*|*job*|*career*|*recruit*) echo "social-media" ;;
    *github*|*gitlab*|*bitbucket*|*code*) echo "development" ;;
    *slack*|*discord*|*telegram*|*signal*|*chat*) echo "messaging" ;;
    *email*|*mail*|*gmail*|*outlook*|*yahoo*) echo "communication" ;;
    *calendar*|*schedule*|*appointment*|*event*) echo "productivity" ;;
    *note*|*memo*|*todo*|*task*|*checklist*) echo "productivity" ;;
    *reminder*|*alarm*|*timer*|*clock*) echo "productivity" ;;
    *file*|*folder*|*directory*|*document*) echo "productivity" ;;
    *search*|*find*|*lookup*|*query*) echo "research" ;;
    *translate*|*language*|*locale*|*i18n*) echo "utilities" ;;
    *weather*|*forecast*|*temperature*|*rain*) echo "utilities" ;;
    *news*|*article*|*headline*|*story*) echo "research" ;;
    *map*|*location*|*place*|*address*|*geo*) echo "utilities" ;;
    *calculator*|*compute*|*math*|*formula*|*equation*) echo "utilities" ;;
    *converter*|*transformer*|*changer*) echo "utilities" ;;
    *generator*|*creator*|*maker*|*builder*) echo "development" ;;
    *manager*|*admin*|*control*|*manage*) echo "productivity" ;;
    *helper*|*assistant*|*aide*|*wizard*) echo "utilities" ;;
    *tool*|*utility*|*app*|*application*) echo "utilities" ;;
    *) echo "" ;;
  esac
}

count=0
uncategorized=0

for file in "$OTHER_DIR"/*.md; do
  [ -f "$file" ] || continue
  skill_name=$(basename "$file" .md)
  new_category=$(recategorize "$skill_name")
  
  if [ -n "$new_category" ] && [ "$new_category" != "other" ]; then
    new_dir="$SKILLS_DIR/$new_category"
    mkdir -p "$new_dir"
    mv "$file" "$new_dir/${skill_name}.md"
    echo "  ✓ $new_category/$skill_name"
    ((count++))
  else
    ((uncategorized++))
  fi
done

echo ""
echo "Re-categorized: $count"
echo "Still in other: $uncategorized"
