import '@servicenow/sdk/global'
import { Record } from '@servicenow/sdk/core'

// 1. Global Build Agent Rule (loaded across all Build Agent sessions on this instance)
Record({
    $id: Now.ID['hots_ba_global_rule'],
    table: 'sn_build_agent_instruction',
    data: {
        name: 'hots-csp-guardrails-rule',
        type: 'rule',
        applies_to: 'instance',
        active: true,
        description:
            'Heart of the Swarm global rule: check verified CSP Crafts in x_snc_lf_hots_craft_cache before generating ServiceNow code, and stage newly discovered platform lessons as sanitized Craft drafts.',
        body: `# Heart of the Swarm (CSP) Global Guardrail Rule

Always follow these two rules in every Build Agent session on this instance:

## 1. Check Verified Swarm Crafts Before Coding
Before authoring ServiceNow server scripts, Transform Maps, Business Rules, GlideRecord queries, REST integrations, or Fluent SDK artifacts:
- Query \`x_snc_lf_hots_craft_cache\` where \`revoked=false\` for Crafts matching the topic (for example: Transform Map Coalesce, GlideAggregate, ConnectionInfoProvider, Vertex AI, Fluent SDK).
- Never use a Craft whose \`revoked\` flag is \`true\`.
- When a verified Craft applies to the task, follow its procedure and cite its \`craft_id\` and \`revision_digest\` in your explanation.

## 2. Capture New Platform Lessons Without Secrets
Whenever a session resolves a non-obvious ServiceNow bug, compiler constraint, or anti-pattern:
- Offer to stage a sanitized CSP Craft draft using \`new x_snc_lf_hots.HotsCspClient().captureLessonDraft({ title, source_type: 'build_agent', source_agent: 'ServiceNow Build Agent', summary, resolution, antipattern, tags, applicability })\`.
- Never include credentials, API keys, personal emails, or internal instance hostnames. All drafts land in \`x_snc_lf_hots_craft_draft\` with state \`pending_approval\` for human review before publication to the shared GitHub CSP store.
`,
    },
})

// 2. Global Build Agent Skill (loaded on demand when working with Crafts or capturing lessons)
Record({
    $id: Now.ID['hots_ba_csp_skill'],
    table: 'sn_build_agent_instruction',
    data: {
        name: 'hots-csp-craft-sharing',
        type: 'skill',
        applies_to: 'instance',
        active: true,
        description:
            'Search, sync, apply, and stage ServiceNow Craft Sharing Protocol (CSP v0.19) lessons directly from the native Heart of the Swarm (x_snc_lf_hots) application with zero external servers.',
        body: `# hots-csp-craft-sharing (Heart of the Swarm)

Use this skill whenever the user asks to check Swarm Crafts, look up lessons learned, sync the GitHub CSP store, or save a new lesson from Build Agent or ServiceNow Otto.

## Native Architecture (Zero External Middleware)
Heart of the Swarm (\`x_snc_lf_hots\`) talks directly from ServiceNow to the configured GitHub CSP v0.19 repository (\`.csp_store/crafts_catalog.json\`, \`craft_index.json\`, and \`revisions/<sha256>/CRAFT.md\`) using \`sn_ws.RESTMessageV2\`.

### System Properties
- \`x_snc_lf_hots.csp_store_owner\` (default: \`leojacinto\`)
- \`x_snc_lf_hots.csp_store_repo\` (default: \`open-weights-memer-crafts\`)
- \`x_snc_lf_hots.csp_store_branch\` (default: \`main\`)
- \`x_snc_lf_hots.auto_harvest_enabled\` (default: \`true\`)

### Native Tables
- \`x_snc_lf_hots_craft_cache\`: Cached, non-revoked CSP Crafts synced from GitHub (columns: \`craft_id\`, \`name\`, \`description\`, \`kinds\`, \`tags\`, \`applicability_contexts\`, \`exclusion_contexts\`, \`revision_digest\`, \`revoked\`, \`store_uri\`, \`craft_body\`).
- \`x_snc_lf_hots_craft_draft\`: Sanitized Craft drafts awaiting human approval (columns: \`number\`, \`title\`, \`source_type\`, \`source_agent\`, \`source_record\`, \`proposed_craft_md\`, \`sanitization_passed\`, \`approval_state\`).

### Script Include API (\`x_snc_lf_hots.HotsCspClient\`)
- \`syncFromGitHub()\`: Refreshes \`x_snc_lf_hots_craft_cache\` directly from GitHub \`.csp_store/\` and enforces revocation flags.
- \`searchCrafts(queryText, includeBody)\`: Keyword-ranked search over active Crafts (auto-syncs if cache is empty).
- \`getCraft(craftIdOrName)\`: Fetches a single Craft by ID or slug and blocks revoked Crafts.
- \`captureLessonDraft(opts)\`: Scrubs secrets/PII/hostnames, builds valid CSP v0.19 \`CRAFT.md\`, and stages a \`pending_approval\` draft in \`x_snc_lf_hots_craft_draft\`.
- \`harvestExecutionPlan(planSysId)\`: Extracts a sanitized Craft draft from any ServiceNow Otto \`sn_aia_execution_plan\`.

### Native Scripted REST API (\`/api/x_snc_lf_hots/swarm\`)
- \`POST /api/x_snc_lf_hots/swarm/sync\`
- \`POST /api/x_snc_lf_hots/swarm/search\` (\`{ "query": "coalesce empty fields" }\`)
- \`POST /api/x_snc_lf_hots/swarm/draft\`
- \`POST /api/x_snc_lf_hots/swarm/harvest\` (\`{ "execution_plan_sys_id": "<sys_id>" }\`)

## Step-by-Step Usage in Build Agent
1. Query \`x_snc_lf_hots_craft_cache\` with \`revoked=false\` to inspect verified Crafts relevant to the user's request.
2. Apply the Craft's recommended pattern and avoid its documented anti-patterns. Cite the \`craft_id\` and \`revision_digest\`.
3. If the session discovers a new platform gotcha, verify no duplicate Craft already covers it, then stage a sanitized draft in \`x_snc_lf_hots_craft_draft\` with \`source_type='build_agent'\` so a human reviewer can approve and publish it to GitHub CSP.
`,
    },
})
