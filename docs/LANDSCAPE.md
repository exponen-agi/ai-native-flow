# Landscape

The tool landscape behind the blueprint: what the app tracks, how it is kept current, and what each
review changed.

**In short:** the Tool stack view names real products because a blueprint that says "a CRM" helps
nobody. Products change faster than rules, so the catalogue is reviewed monthly and every review is
logged here.

## What the catalogue covers

The catalogue lives in `assets/js/kb-company.js` (`TOOL_CATEGORIES`). Each category is a slot in the
stack, scored against the answers, with the alternatives kept visible.

| Area | Categories |
| --- | --- |
| Build | Source control, Coding agents, Pipeline, Agent evaluation, Design and prototyping |
| Run the business | AI assistant for everyone, Work tracking, Knowledge and docs, CRM and pipeline, Support desk, Billing and finance, Working channels |
| Learn and observe | Meeting capture, Product analytics, Observability, Warehouse and index |
| Connect and control | Orchestration, Identity and access |

The named products are common choices at each stage, not endorsements. Notes stay functional (what it
is good for, who it suits) because feature claims age badly. See
[CONTRIBUTING.md](CONTRIBUTING.md#on-naming-products).

## How it is reviewed

Once a month the landscape is checked for changes that affect the catalogue: renamed or retired
products, shifts in how businesses adopt AI, and changes to coding agents. A change goes into
`kb-company.js`. Anything checked but left alone is logged here with the reason, so the next review
does not repeat it. Claims are taken from primary sources where they can be reached, and marked when
they cannot.

## Review log

One entry per monthly run, newest last. Each says what was reviewed.

## 2026-10

Reviewed (Sept 2026 and the months just before): enterprise agent adoption surveys, forward-deployed engineering hiring, US Census small-business AI use, coding-agent tool changes.

Changed:
- Coding agents: "Gemini CLI" is now "Antigravity CLI". Google ended free Gemini CLI for individual users on 18 June 2026 and points them to Antigravity CLI. Paid enterprise Code Assist users are not affected. Source: https://9to5google.com/2026/06/17/gemini-cli-code-assist-shutting-down/

Reviewed, not changed:
- Industry notes: US Census data (May 2026) shows AI use highest in information and in finance and insurance, and lowest in retail. This agrees with the existing notes. Source: https://www.census.gov/library/stories/2026/05/ai-use-businesses.html
- Forward-deployed engineering: several large vendors and consultancies are expanding these teams. The app does not name them, so nothing to update.
- Cursor was reported acquired by SpaceX (closed 14 Aug 2026) and Windsurf renamed Devin Desktop (June 2026). Only secondary news sources were reachable, and the app does not list Windsurf. Left as is.
- Vendor-blog survey figures (agent adoption, pilot failure rates) were not used: no primary source reached.

Note: many publisher sites were blocked from the run environment, so some claims could only be checked through a scraping tool.

## 2026-10 (second pass, 18 Oct)

Reviewed: small-business AI surveys (Upwork Q1 2026, Bluehost May 2026), forward-deployed engineering announcements (AWS, OpenAI, Cursor, Ramp, EY), coding-agent ownership and naming changes.

Changed:
- AI assistant for everyone: "Claude for Work" is now "Claude Team or Enterprise". The vendor's pricing page lists Team and Enterprise plans and no longer uses the old name. Source: https://claude.com/pricing

Reviewed, not changed:
- Upwork found more small-business leaders piloting AI agents than not considering them, with data security (27%) and unclear return (24%) as top barriers. This fits the existing notes and the tool's "start with one owned procedure" advice. The Bluehost survey (350 US owners) is a small sample. Neither is a basis for an industry note change. Sources: https://www.upwork.com/resources/state-of-ai-in-smbs, https://www.bluehost.com/state-of-small-business-ai-confidence
- Forward-deployed engineering: AWS announced a $1 billion team (30 Jun 2026); secondary coverage only. The app names no such vendors.
- Windsurf, Continue, Codegen and Amazon Q Developer changes were reported by secondary sites only, and the app does not list them. Cursor ownership news does not change its note.
- census.gov could not be reached this run, so no new sector figures were checked.

## 2026-11

No changes. Checked SMB agent surveys, forward-deployed engineering news and coding-agent changes; nothing was both backed by a primary source and relevant to the catalogue. Noted only: Google stopped selling new Gemini Code Assist subscriptions on 9 Oct 2026 and points buyers to Antigravity (https://developers.google.com/gemini-code-assist/docs/deprecations); the app lists neither, so no edit. Jules wind-down, Roo Code and Codegen closures and an OpenCode change were secondary or single-source and the app does not name them (OpenCode is listed, but its change is unconfirmed, so left alone; recheck next month). Census figures (24.6% of firms using AI) came from a secondary summary only.

## 2026-11 (second pass, 15 Nov)

Reviewed: vendor pricing and plan pages for the assistants, coding agents and support desks the app names; Q3 2026 earnings calls; small-business AI surveys; US Census and Federal Reserve figures.

Changed:
- Coding agents: the Cursor note now says it is sold as part of the X subscription and that models from other vendors are billed on top. The vendor's pricing page shows the cheapest paid plan runs Grok models only. Source: https://cursor.com/pricing
- Support desk: the Intercom note now says the company is called Fin and is part of Salesforce (deal completed 10 Sep 2026). The helpdesk is still sold as Intercom, so the name stays. Sources: https://www.salesforce.com/news/press-releases/2026/09/10/salesforce-completes-acquisition-of-fin/, https://www.intercom.com/

Reviewed, not changed:
- Assistant plan names: ChatGPT Business and Enterprise, Claude Team and Enterprise, and Gemini in Google Workspace all match the vendors' pricing pages. Sources: https://chatgpt.com/pricing, https://claude.com/pricing, https://workspace.google.com/pricing
- Microsoft 365 Copilot: from 1 Dec 2026 it can be bought without a Microsoft 365 base plan. The product name and the note ("where email, documents and chat already live in Microsoft 365") still hold. Source: https://learn.microsoft.com/en-us/partner-center/announcements/2026-october
- Langfuse has been part of ClickHouse since January 2026 and is still open source and self-hostable, which is all its note claims. Secondary source only.
- Antigravity CLI and OpenCode are both still published under those names (vendor docs and release notes). Last month's unconfirmed OpenCode change stays unconfirmed; dropped from the watch list.
- Industry notes: Census sector ranking (information, professional services, education and finance highest; manufacturing and retail lowest) is unchanged, read through a secondary summary because the Census data page does not render its figures to the run environment. The Federal Reserve small-business report (published March 2026) says firms use AI mostly for writing and marketing, which fits the notes. Source: https://www.fedsmallbusiness.org/reports/survey/2026/2026-report-on-employer-firms
- Forward-deployed engineering: monday.com launched a forward-deployed service (Q3 2026 call). The app names no such services.
- New meeting, spreadsheet and office tools from assistant vendors are in beta; not added.
- TubeAlfred transcripts were not used this run; primary pages answered every question.

## 2026-11 (third pass, 29 Nov)

No changes. Checked news since 15 Nov on SMB agent surveys, forward-deployed engineering (Genesys, 5 Nov), Zendesk's AI Summit (12 Nov: its platform was renamed Outcome AI Platform, but the helpdesk is still sold as Zendesk), OpenAI Agent Builder and Evals ending 30 Nov, Jules read-only from 11 Nov, and Census working paper CES-WP-26-25 (sales and marketing is the most common AI function; information, professional services and finance lead), which fits the existing notes (https://www.census.gov/library/working-papers/2026/adrm/CES-WP-26-25.html). The app names none of the retired products, and no listed tool was renamed or retired.

## 2026-12 (6 Dec)

Reviewed (29 Nov to 6 Dec): coding-agent renames, tools the app names (support desks, CRMs, prototyping, meeting capture), forward-deployed engineering news, small-business and enterprise agent surveys.

Changed:
- Coding agents: "Cursor" is now listed as "Grok Build (formerly Cursor)". On 30 Nov 2026 the vendor renamed the Cursor desktop app Grok Build. The editor, agent sessions and models from other vendors keep working as before. The old name stays in brackets so people who know it can still find it. Sources: https://grok.com/news/cursor-is-now-grok-build, https://cursor.com/

Reviewed, not changed:
- Grok Bot (the same vendor's assistant for office work, with small-business connectors from 2 Dec) is new. The app does not name it, and adding a single vendor's new product would not be neutral. Not added.
- Zendesk's CEO said AI handles a large share of its own support and that it is hiring more forward-deployed engineers (Fortune, 30 Nov; interview, not a primary filing). The Zendesk note still holds.
- Rocket, a smaller rival to Lovable, is closing on 31 Dec (TechCrunch). The app does not list it. Lovable is unaffected.
- OpenAI Agent Builder and Evals were removed on 30 Nov, as noted last month. The app names neither.
- Survey figures (EY on agent governance, Alibaba on agents in production, Paychex on HR) came through news summaries only. No industry note change.

## 2026-12 (second pass, 13 Dec)

No further changes. The Grok Build rename is already in this branch. Checked since 6 Dec: Census business survey (updated 3 Dec; same sector ranking, https://www.census.gov/hfp/btos/data), HubSpot buying Tofu (name and note unchanged), the Anything app builder closing (not listed), and GitHub Copilot, OpenAI Codex, Antigravity and Claude Code updates (same names). Open: cursor.com/pricing now redirects to the Grok plans page (https://grok.com/pricing), which does not say "X subscription" or how other vendors' models are billed. The Grok Build note's pricing wording may need a recheck. kb.js still lists `.cursor/rules` as an instruction file name; not confirmed either way.

## 2026-12 (third pass, 20 Dec)

Changed:
- Grok Build note: settled the pricing question from the 13 Dec pass. cursor.com/pricing now opens the Grok plans page, which lists Grok Build inside the Grok plans and no longer says "X subscription" or that other vendors' models cost extra. The vendor's announcement says models from other vendors keep working. The note now says only that, in plain words ("IDE loop" removed), and no longer carries a date, since the plan output should not contain dates. Sources: https://cursor.com/pricing, https://grok.com/news/cursor-is-now-grok-build

Reviewed, not changed:
- Gemini in Google Workspace: from 9 Dec Google is gradually adding a Gemini agent that does multi-step work across Gmail, Docs, Sheets and Drive to Business plans. The name and the note still hold. Worth a short note once the rollout is complete. Source: https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace
- GitHub Copilot retired some underlying models on 14 Dec; product name unchanged. Zapier opened a public beta of agent-built Zaps on 1 Dec (secondary source only); name unchanged.
- Forward-deployed engineering: IBM and Microsoft announced a joint offer for regulated industries on 10 Nov (secondary coverage only). The app names no such services.
- Small-business adoption: no new primary figures beyond the Federal Reserve 2026 Report on Employer Firms and Census data already reviewed. No industry note change.

## 2026-12 (fourth pass, 27 Dec)

Reviewed: news since 20 Dec on coding agents, support desks, CRMs and other tools the app lists, small-business surveys published this month (Salesforce, AWS, Gusto), home-services earnings and surveys, forward-deployed engineering.

Changed:
- New industry: "Home services and trades" (key `home-services`). Plumbers, electricians, cleaners and repair firms had no fitting option. Jobber's survey of 1,050 US owners (December 2025) found about half already use AI day to day, mostly for quotes, invoices and customer messages. ServiceTitan reported about 500 contractor locations on its AI product at the end of October 2026 and raised its January 2027 target from 700 to nearly 800. Both companies sell software to this sector. Sources: https://www.getjobber.com/home-service-trends-report/, https://www.fool.com/earnings/call-transcripts/2026/12/04/servicetitan-ttan-q3-2027-earnings-call-transcript/
- Grok Build note: corrects the 20 Dec pass, which said the plans page no longer mentions extra cost for other vendors' models. It does, in the small print on the Premium, Super and Ultra plans: "Third-party models in Grok Build are billed separately". The note now says so. Source: https://grok.com/pricing (read the full page: the plan cards are missing from some text extracts)

Reviewed, not changed:
- `.cursor/rules` in kb.js: settled. Grok Build still reads that folder (`.mdc` files) and also AGENTS.md. Source: https://docs.grok.com/build/agents-window/rules
- PostHog reported an attack on 6 to 8 Dec. It says fewer than 0.5% of organisations were affected, access is closed, and it found no sign that analytics data was downloaded. A past incident is not a change in what the tool does, so the note stays. Source: https://posthog.com/blog/posthog-attack-dec-2026
- Gemini agent in Google Workspace: still rolling out through January 2027 (secondary sources). Recheck next month.
- Salesforce survey (8 Dec, 3,100 leaders of firms up to 300 people): customer service and advertising lead AI use. No industry breakdown, and Salesforce sells agents. Fits the existing notes. Source: https://www.salesforce.com/news/stories/smb-ai-trends/
- Gusto survey (Aug to Sep 2026, 1,731 owners of firms up to 25 people): professional services lead, and content, emails and bookkeeping are common uses. Fits the existing notes. Source: https://gusto.com/resources/gusto-insights/smb-ai-use-2026
- AWS small-business survey (Dec): secondary coverage only.
- Jules shuts down on 31 Dec and Zapier Agents is now "AI by Zapier" (secondary source). The app names neither.
- Forward-deployed engineering: nothing new from a primary source, and the app names no such services.
- TubeAlfred: one search for this month's videos found courses and opinion, no primary evidence. No transcripts used.

## 2026-12 (owner decisions, 28 Dec)

- Grok Build is no longer the first pick for solo and startup businesses. It stays in the list as an alternative. Four tools now share first place there: OpenAI Codex, Claude Code, Replit (new to the list) and Antigravity. The Antigravity note was updated, since it now runs on desktop, web and phone. Sources: https://replit.com/, https://antigravity.google/
- PostHog: ranking and note stay as they are after the December attack.
- Local services: the owner chose a separate option. New industry "Beauty, fitness and personal care" (key `personal-care`) for salons, barbers, spas and gyms. Wellhub's survey of 662 gym and studio owners (spring 2026) found 52% expect AI to be essential for winning members. Shortcuts' 2026 survey of its salon customers found 58% had not yet actively used AI, and that owners most want it for marketing, filling last-minute gaps, phone booking and keeping clients (no sample size given). Mindbody's owner launched an AI front desk for these businesses in July 2026. All three sell to this sector. Sources: https://wellhub.com/en-us/blog/press-releases/89-of-gym-and-studio-owners-grew-membership-this-year/, https://shortcutssoftware.com/ai-for-salons-isnt-coming-its-here/, https://www.prnewswire.com/news-releases/playlist-launches-ai-concierge-a-247-front-desk-assistant-for-fitness-and-wellness-operators-302819928.html
- Value simulator and recommendations checked at the owner's request, and several faults fixed. See the pull request, and "The value simulator" in METHOD.md for where the starting numbers come from.
- Measure tab: the speed and mistake-reduction figures had no source and are now described in words. Businesses with technical staff start at 4 hours saved per person per week. Source: https://newsletter.getdx.com/p/the-state-of-ai-impact-in-engineering
- Data storage: small businesses with nobody technical are now pointed to a shared spreadsheet instead of Postgres.
- Risks tab: descriptions that used unsourced figures ("80%+", "60%+", "thousands of dollars") now use plain words, and the "100% covered" card counts the safeguards instead.
