import '@servicenow/sdk/global'
import { AiAgenticWorkflow } from '@servicenow/sdk/core'

export const swarmKnowledgeLoopWorkflow = AiAgenticWorkflow({
    $id: Now.ID['hots_csp_knowledge_loop_workflow'],
    name: 'Heart of the Swarm CSP Knowledge Loop',
    description:
        'Coordinates Craft Sharing Protocol (CSP) lookup and sanitized lesson harvesting across ServiceNow Otto chats and execution plans with zero external middleware servers.',
    recordType: 'custom',
    executionMode: 'copilot',
    active: true,
    securityAcl: {
        $id: Now.ID['hots_csp_knowledge_loop_acl'],
        type: 'Any authenticated user',
    },
    dataAccess: {
        roleMap: ['admin', 'x_snc_lf_hots.user'],
        description: 'Allows reading cached Swarm Crafts and staging sanitized Craft drafts.',
    },
    team: {
        $id: Now.ID['hots_csp_knowledge_loop_team'],
        name: 'Heart of the Swarm CSP Team',
        members: [
            '0a158fae192c4269b10a9990c93d531c', // Heart of the Swarm Craft Advisor
            'b2813faca9574769804710e233825b5b', // Heart of the Swarm Lesson Harvester
        ],
    },
    versions: [
        {
            name: 'V1',
            number: 1,
            state: 'published',
            instructions: `Step 1: Determine whether the user wants to look up or sync verified Swarm Crafts, or capture a new lesson / harvest an Otto execution plan.
Step 2: For any question, troubleshooting request, or GitHub CSP sync request, delegate to Heart of the Swarm Craft Advisor to search or sync audited non-revoked Crafts and return verified guardrails with Craft IDs and SHA-256 digests.
Step 3: If the user wants to record a new lesson, fix a gap discovered in Step 2, or harvest an existing Otto execution plan, delegate to Heart of the Swarm Lesson Harvester to verify no duplicate exists, redact secrets, and stage a pending-approval Craft draft.
Step 4: Present a concise plain-English summary combining any verified Craft citations from Heart of the Swarm Craft Advisor and any staged Craft draft details from Heart of the Swarm Lesson Harvester. Do not expose raw JSON or internal system IDs.`,
        },
    ],
})
