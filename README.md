# Heart of the Swarm (`x_snc_lf_hots`)

**100% Native ServiceNow Fluent Application wiring Build Agent and ServiceNow Otto (EmployeeWorks) directly to a GitHub Craft Sharing Protocol (CSP v0.19) store with zero external middleware servers.**

## Why This Exists
When an AI agent solves a tricky ServiceNow problem in Build Agent or ServiceNow Otto, that lesson usually vanishes the moment the chat closes. Running a stray external MCP/REST proxy server just to read or write a GitHub Craft store adds unnecessary infrastructure and security overhead.

**Heart of the Swarm (`x_snc_lf_hots`)** solves this natively inside ServiceNow using `@servicenow/sdk` (`4.15.0`) Fluent TypeScript:

1. **Direct-to-GitHub CSP v0.19 Client (`x_snc_lf_hots.HotsCspClient`)**: Reads `.csp_store/crafts_catalog.json`, `.csp_store/crafts/<id>/craft_index.json`, and `revisions/<sha256>/CRAFT.md` directly over `sn_ws.RESTMessageV2` from `raw.githubusercontent.com`. Enforces CSP revocation checks and caches active Crafts in `x_snc_lf_hots_craft_cache`.
2. **ServiceNow Build Agent (Global Rule + Skill)**: Ships instance-wide `sn_build_agent_instruction` records (`hots-csp-guardrails-rule` and `hots-csp-craft-sharing`) so every Build Agent session checks verified Swarm Crafts before generating code and stages new platform gotchas as sanitized Craft drafts.
3. **ServiceNow Otto / EmployeeWorks AI Agents & Agentic Workflow**:
   - **Heart of the Swarm Craft Advisor** (`AiAgent`): Searches cached Crafts, fetches full Crafts with revocation enforcement, and triggers live GitHub CSP syncs (`autopilot` read-only Script tools).
   - **Heart of the Swarm Lesson Harvester** (`AiAgent`): Checks for duplicates, scrubs secrets/PII/hostnames, and stages human-approved CSP `CRAFT.md` drafts in `x_snc_lf_hots_craft_draft` (`copilot` write tools with Otto approval cards).
   - **Heart of the Swarm CSP Knowledge Loop** (`AiAgenticWorkflow`): Orchestrates both agents as a single discoverable Otto team.
4. **Cross-Skill Otto Lesson Harvesting (Works Across All Otto Skills)**:
   - Because out-of-box EmployeeWorks and Otto skill agents are protected by `sys_policy=read`, Heart of the Swarm does not modify OOB templates.
   - Instead, it attaches a **Harvest Lesson to Swarm** UI Action and an optional async failure-harvester Business Rule (`x_snc_lf_hots.auto_harvest_enabled`) to `sn_aia_execution_plan`, so lessons from **any** Otto skill (ITSM, HR, EmployeeWorks, Security, or Custom) can be distilled into sanitized, human-approved Craft drafts.

## Architecture

```
GitHub CSP v0.19 Store (open-weights-memer-crafts)
  .csp_store/crafts_catalog.json
  .csp_store/crafts/<id>/craft_index.json  (revocation + active sha256)
  .csp_store/crafts/<id>/revisions/<sha256>/CRAFT.md
         |
         | Direct HTTPS via sn_ws.RESTMessageV2 (Zero stray servers)
         v
ServiceNow Instance (x_snc_lf_hots)
  |-- ScriptInclude: HotsCspClient (sync, search, get, sanitize, draft, harvest)
  |-- Tables: x_snc_lf_hots_craft_cache, x_snc_lf_hots_craft_draft
  |-- REST API: /api/x_snc_lf_hots/swarm/{sync, search, draft, harvest}
  |-- Build Agent: sn_build_agent_instruction (Rule + Skill, applies_to=instance)
  |-- Otto Agents: Craft Advisor + Lesson Harvester
  |-- Otto Workflow: Heart of the Swarm CSP Knowledge Loop
  |-- Cross-Skill Harvester: UI Action + Async BR on sn_aia_execution_plan
```

## Project Layout

- `src/fluent/properties.now.ts` - CSP GitHub store properties (`owner`, `repo`, `branch`, `auto_harvest_enabled`)
- `src/fluent/security.now.ts` - Scoped roles (`x_snc_lf_hots.user`, `x_snc_lf_hots.admin`) and Table ACLs
- `src/fluent/tables.now.ts` - `x_snc_lf_hots_craft_cache` and `x_snc_lf_hots_craft_draft` (`CRD` auto-numbering)
- `src/fluent/forms.now.ts` - Default Form views for both tables
- `src/fluent/navigation.now.ts` - **Heart of the Swarm** Application Menu and Modules
- `src/server/HotsCspClient.server.js` - Native ServiceNow CSP v0.19 client, secret sanitizer, and execution plan harvester
- `src/fluent/script-includes.now.ts` - `ScriptInclude` binding for `x_snc_lf_hots.HotsCspClient`
- `src/fluent/rest-api.now.ts` - Native Scripted REST API (`/api/x_snc_lf_hots/swarm/*`)
- `src/fluent/harvester.now.ts` - UI Actions, async failure harvester on `sn_aia_execution_plan`, and daily CSP sync job
- `src/fluent/build-agent-instructions.now.ts` - Build Agent global Rule (`hots-csp-guardrails-rule`) and Skill (`hots-csp-craft-sharing`)
- `src/fluent/otto-agents.now.ts` - First-class Fluent `AiAgent` definitions for Otto
- `src/fluent/otto-workflow.now.ts` - First-class Fluent `AiAgenticWorkflow` orchestrating the Swarm team

## Build and Deploy

Requires Node.js `>= 20.18.0` and `@servicenow/sdk` `4.15.0+`.

```bash
npm install
npx now-sdk auth --add https://<your-instance>.service-now.com --type oauth --alias dev
npx now-sdk build
npx now-sdk install --auth dev
```

## Governance & Safety
- **Zero Secrets in GitHub**: `HotsCspClient.sanitizeText()` automatically redacts GitHub tokens, API keys, Bearer headers, private keys, email addresses, IPv4 addresses, and `*.service-now.com` hostnames before any Craft draft is saved.
- **Human-in-the-Loop Approval**: Drafts always start in `pending_approval` state (`x_snc_lf_hots_craft_draft`) and require explicit human approval before publishing to the shared CSP repository.
- **Revocation Enforcement**: Sync checks both `default_revision_revoked` in `crafts_catalog.json` and per-Craft `craft_index.json`; revoked Crafts are excluded from search results and blocked by `getCraft()`.

## Live Verification Screenshots

### 1. Native GitHub CSP Sync (`x_snc_lf_hots_craft_cache`)
All 4 audited Crafts pulled directly from `open-weights-memer-crafts` with SHA-256 revision digests and a one-click **Sync from GitHub CSP Store** button:

![Swarm Craft Cache](docs/screenshots/01_hots_craft_cache.png)

### 2. Global Build Agent Rule & Skill (`sn_build_agent_instruction`)
Instance-wide Rule (`hots-csp-guardrails-rule`) and Skill (`hots-csp-craft-sharing`) active across Build Agent sessions:

![Build Agent Instructions](docs/screenshots/02_hots_build_agent_rules.png)

### 3. ServiceNow Otto Agent Studio Live Test (`Heart of the Swarm Craft Advisor`)
Live ReAct execution invoking `HOTS Search Swarm Crafts` and citing Craft #4 (`craft_0mwdse38fa90m9ysvcn83nfwhr` + SHA-256 digest):

![Otto Agent Studio Playground](docs/screenshots/03_hots_otto_playground_live.png)

### 4. Sanitized Craft Drafts Awaiting Human Approval (`x_snc_lf_hots_craft_draft`)
Cross-skill harvested Otto Execution Plan lesson plus sanitized Build Agent lesson draft:

![Swarm Craft Drafts](docs/screenshots/04_hots_craft_drafts.png)

