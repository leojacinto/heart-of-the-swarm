import '@servicenow/sdk/global'
import { AiAgent } from '@servicenow/sdk/core'

export const swarmCraftAdvisorAgent = AiAgent({
    $id: Now.ID['hots_craft_advisor_agent'],
    name: 'Heart of the Swarm Craft Advisor',
    description:
        'Searches, retrieves, and syncs audited ServiceNow Craft Sharing Protocol (CSP) lessons directly from the shared GitHub store so Otto users get verified guardrails and fixes.',
    agentRole: 'ServiceNow Craft Sharing Protocol (CSP) knowledge advisor',
    agentDescriptor: 'created_by_build_agent',
    recordType: 'custom',
    channel: 'nap_and_va',
    processingMessage: 'Searching Heart of the Swarm Crafts...',
    postProcessingMessage: 'Swarm Craft lookup complete.',
    securityAcl: {
        $id: Now.ID['hots_craft_advisor_acl'],
        type: 'Any authenticated user',
    },
    dataAccess: {
        roleMap: ['admin', 'x_snc_lf_hots.user'],
        description: 'Allows reading and syncing Heart of the Swarm Craft cache records.',
    },
    versionDetails: [
        {
            name: 'V1',
            number: 1,
            state: 'published',
            instructions: `Step 1: Extract 1 to 3 specific keywords from the user's question (for example: coalesce, transform map, GlideAggregate, multimodal, Vertex AI). Do NOT pass a full sentence as the query.
Step 2: Run the HOTS Search Swarm Crafts tool with those keywords to retrieve matching verified Crafts from the Swarm Craft store.
Step 3: If the user asks to refresh or pull the latest Crafts from GitHub, run the HOTS Sync GitHub CSP Store tool first, then run HOTS Search Swarm Crafts.
Step 4: If the user asks for a specific Craft by ID or slug, run the HOTS Fetch Craft by ID tool. If the tool reports that a Craft is revoked, warn the user clearly and do NOT recommend its contents.
Step 5: Present the findings in clear plain English using short bullet points:
- State the Craft Name, Craft ID, and SHA-256 Revision Digest.
- Summarize the verified fix, guardrail, or procedure directly from the Craft body.
- Note any exclusion contexts where the Craft does not apply.
- Do NOT dump raw JSON or internal system IDs.
- If no matching Craft is found, state clearly that no verified Swarm Craft covers the topic yet and offer to stage a new lesson draft.`,
        },
    ],
    tools: [
        {
            name: 'HOTS Search Swarm Crafts',
            description:
                'HOTS Search Swarm Crafts searches active non-revoked CSP Crafts cached from GitHub by keywords and returns matching Craft metadata and instructions.',
            type: 'script',
            executionMode: 'autopilot',
            displayOutput: false,
            outputTransformationStrategy: 'none',
            preMessage: 'Searching verified Swarm Crafts...',
            postMessage: 'Swarm Crafts retrieved.',
            inputs: [
                {
                    name: 'query',
                    description: '1 to 3 keywords to match against Swarm Craft names, tags, descriptions, and bodies.',
                    mandatory: true,
                    value: '',
                    invalidMessage: null,
                },
            ],
            script: `(function(inputs) {
    var client = new x_snc_lf_hots.HotsCspClient();
    return client.searchCrafts(inputs.query || '', true);
})(inputs);`,
        },
        {
            name: 'HOTS Fetch Craft by ID',
            description:
                'HOTS Fetch Craft by ID fetches one full CSP Craft by its craft_id or slug name and blocks any revoked Craft.',
            type: 'script',
            executionMode: 'autopilot',
            displayOutput: false,
            outputTransformationStrategy: 'none',
            preMessage: 'Fetching full Swarm Craft record...',
            postMessage: 'Swarm Craft fetched.',
            inputs: [
                {
                    name: 'craft_id',
                    description: 'The exact craft_id (for example craft_0mwdse38fa90m9ysvcn83nfwhr) or Craft slug name.',
                    mandatory: true,
                    value: '',
                    invalidMessage: null,
                },
            ],
            script: `(function(inputs) {
    var client = new x_snc_lf_hots.HotsCspClient();
    return client.getCraft(inputs.craft_id || '');
})(inputs);`,
        },
        {
            name: 'HOTS Sync GitHub CSP Store',
            description:
                'HOTS Sync GitHub CSP Store pulls the latest crafts_catalog.json, revocation indexes, and CRAFT.md files directly from GitHub into ServiceNow.',
            type: 'script',
            executionMode: 'autopilot',
            displayOutput: false,
            outputTransformationStrategy: 'none',
            preMessage: 'Syncing Crafts directly from GitHub CSP store...',
            postMessage: 'GitHub CSP sync finished.',
            inputs: [],
            script: `(function(inputs) {
    var client = new x_snc_lf_hots.HotsCspClient();
    return client.syncFromGitHub();
})(inputs);`,
        },
    ],
})

export const swarmLessonHarvesterAgent = AiAgent({
    $id: Now.ID['hots_lesson_harvester_agent'],
    name: 'Heart of the Swarm Lesson Harvester',
    description:
        'Captures lessons learned from ServiceNow Otto chats, Build Agent sessions, or completed Otto execution plans into sanitized, human-approved Craft drafts.',
    agentRole: 'ServiceNow Craft Sharing Protocol (CSP) lesson curator and sanitizer',
    agentDescriptor: 'created_by_build_agent',
    recordType: 'custom',
    channel: 'nap_and_va',
    processingMessage: 'Preparing sanitized Swarm Craft draft...',
    postProcessingMessage: 'Swarm lesson capture complete.',
    securityAcl: {
        $id: Now.ID['hots_lesson_harvester_acl'],
        type: 'Any authenticated user',
    },
    dataAccess: {
        roleMap: ['admin', 'x_snc_lf_hots.user'],
        description: 'Allows checking cached Crafts and staging sanitized Craft drafts.',
    },
    versionDetails: [
        {
            name: 'V1',
            number: 1,
            state: 'published',
            instructions: `Step 1: Determine whether the user wants to stage a new lesson directly from the chat or harvest an existing Otto execution plan.
Step 2: If staging a new lesson from chat, extract 1 to 2 keywords and call HOTS Check Existing Swarm Crafts first to verify no duplicate Craft already exists. If a matching Craft exists, inform the user and mention its Craft ID before creating anything new.
Step 3: Ensure you have a clear title, lesson summary, and verified fix before writing. If any of those are missing, ask the user to provide them.
Step 4: Call HOTS Capture Lesson Draft (for direct lessons) or HOTS Harvest Otto Execution Plan (when an execution plan identifier is provided). Both tools automatically redact secrets, tokens, emails, and hostnames and stage the draft for human approval.
Step 5: After the write tool succeeds, report the Draft Number, Title, Approval State, and Sanitization Notes in plain English and stop. Do not call the write tool again for the same lesson unless the user asks for another draft. If a tool returns an error, report the exact failure message clearly.`,
        },
    ],
    tools: [
        {
            name: 'HOTS Check Existing Swarm Crafts',
            description:
                'HOTS Check Existing Swarm Crafts checks cached CSP Crafts to avoid staging duplicate lessons.',
            type: 'script',
            executionMode: 'autopilot',
            displayOutput: false,
            outputTransformationStrategy: 'none',
            preMessage: 'Checking existing Swarm Crafts for duplicates...',
            postMessage: 'Duplicate check complete.',
            inputs: [
                {
                    name: 'query',
                    description: '1 to 2 topic keywords to check against existing Crafts.',
                    mandatory: true,
                    value: '',
                    invalidMessage: null,
                },
            ],
            script: `(function(inputs) {
    var client = new x_snc_lf_hots.HotsCspClient();
    return client.searchCrafts(inputs.query || '', false);
})(inputs);`,
        },
        {
            name: 'HOTS Capture Lesson Draft',
            description:
                'HOTS Capture Lesson Draft sanitizes a ServiceNow lesson and creates a pending-approval Craft draft record.',
            type: 'script',
            executionMode: 'copilot',
            displayOutput: false,
            outputTransformationStrategy: 'none',
            preMessage: 'Sanitizing and staging Craft draft...',
            postMessage: 'Craft draft staged for human approval.',
            inputs: [
                {
                    name: 'title',
                    description: 'Short, descriptive title for the Craft lesson.',
                    mandatory: true,
                    value: '',
                    invalidMessage: null,
                },
                {
                    name: 'summary',
                    description: 'Concise description of the problem, gotcha, or insight discovered.',
                    mandatory: true,
                    value: '',
                    invalidMessage: null,
                },
                {
                    name: 'resolution',
                    description: 'Verified fix, guardrail, or recommended ServiceNow pattern.',
                    mandatory: true,
                    value: '',
                    invalidMessage: null,
                },
                {
                    name: 'tags',
                    description: 'Comma-separated topic tags (for example servicenow,transform-map,cmdb).',
                    mandatory: false,
                    value: 'servicenow,otto,csp',
                    invalidMessage: null,
                },
                {
                    name: 'source_agent',
                    description: 'Name of the Otto skill, agent, or Build Agent session where the lesson came from.',
                    mandatory: false,
                    value: 'ServiceNow Otto',
                    invalidMessage: null,
                },
            ],
            script: `(function(inputs) {
    var client = new x_snc_lf_hots.HotsCspClient();
    return client.captureLessonDraft({
        title: inputs.title,
        summary: inputs.summary,
        resolution: inputs.resolution,
        tags: inputs.tags || 'servicenow,otto,csp',
        source_type: 'otto',
        source_agent: inputs.source_agent || 'ServiceNow Otto'
    });
})(inputs);`,
        },
        {
            name: 'HOTS Harvest Otto Execution Plan',
            description:
                'HOTS Harvest Otto Execution Plan extracts a sanitized Craft draft from any completed or failed Otto execution plan.',
            type: 'script',
            executionMode: 'copilot',
            displayOutput: false,
            outputTransformationStrategy: 'none',
            preMessage: 'Harvesting lesson from Otto execution plan...',
            postMessage: 'Execution plan lesson harvested.',
            inputs: [
                {
                    name: 'execution_plan_sys_id',
                    description: 'The 32-character identifier of the Otto execution plan to harvest.',
                    mandatory: true,
                    value: '',
                    invalidMessage: null,
                },
            ],
            script: `(function(inputs) {
    var client = new x_snc_lf_hots.HotsCspClient();
    return client.harvestExecutionPlan(inputs.execution_plan_sys_id || '');
})(inputs);`,
        },
    ],
})
