import '@servicenow/sdk/global'
import {
    BooleanColumn,
    ChoiceColumn,
    DateTimeColumn,
    StringColumn,
    Table,
    UrlColumn,
} from '@servicenow/sdk/core'

export const x_snc_lf_hots_craft_cache = Table({
    name: 'x_snc_lf_hots_craft_cache',
    label: 'Swarm Craft Cache',
    accessibleFrom: 'public',
    allowWebServiceAccess: true,
    actions: {
        read: true,
        create: true,
        update: true,
        delete: true,
    },
    schema: {
        craft_id: StringColumn({
            label: 'Craft ID',
            maxLength: 120,
            mandatory: true,
        }),
        name: StringColumn({
            label: 'Craft Name',
            maxLength: 200,
            mandatory: true,
        }),
        description: StringColumn({
            label: 'Description',
            maxLength: 1000,
        }),
        kinds: StringColumn({
            label: 'Kinds',
            maxLength: 255,
        }),
        tags: StringColumn({
            label: 'Tags',
            maxLength: 500,
        }),
        authors: StringColumn({
            label: 'Authors',
            maxLength: 255,
        }),
        applicability_contexts: StringColumn({
            label: 'Applicability Contexts',
            maxLength: 1000,
        }),
        exclusion_contexts: StringColumn({
            label: 'Exclusion Contexts',
            maxLength: 1000,
        }),
        revision_digest: StringColumn({
            label: 'Revision Digest (SHA-256)',
            maxLength: 120,
        }),
        revoked: BooleanColumn({
            label: 'Revoked',
            default: false,
        }),
        store_uri: UrlColumn({
            label: 'CSP Store URI',
            maxLength: 500,
        }),
        craft_body: StringColumn({
            label: 'CRAFT.md Body',
            maxLength: 65000,
        }),
        last_synced: DateTimeColumn({
            label: 'Last Synced',
        }),
    },
})

export const x_snc_lf_hots_craft_draft = Table({
    name: 'x_snc_lf_hots_craft_draft',
    label: 'Swarm Craft Draft',
    accessibleFrom: 'public',
    allowWebServiceAccess: true,
    actions: {
        read: true,
        create: true,
        update: true,
        delete: true,
    },
    autoNumber: {
        prefix: 'CRD',
        number: 1000,
        numberOfDigits: 6,
    },
    schema: {
        number: StringColumn({
            label: 'Number',
            maxLength: 40,
            readOnly: true,
            default: 'javascript:global.getNextObjNumberPadded();',
        }),
        title: StringColumn({
            label: 'Title',
            maxLength: 200,
            mandatory: true,
        }),
        source_type: ChoiceColumn({
            label: 'Source Channel',
            default: 'otto',
            dropdown: 'dropdown_without_none',
            choices: {
                otto: { label: 'ServiceNow Otto', sequence: 0 },
                build_agent: { label: 'Build Agent', sequence: 1 },
                execution_plan: { label: 'Otto Execution Plan', sequence: 2 },
                manual: { label: 'Manual / Incident', sequence: 3 },
            },
        }),
        source_agent: StringColumn({
            label: 'Source Skill or Agent',
            maxLength: 200,
        }),
        source_record: StringColumn({
            label: 'Source Record Reference',
            maxLength: 200,
        }),
        kinds: StringColumn({
            label: 'Kinds',
            maxLength: 255,
            default: 'failure,procedure',
        }),
        tags: StringColumn({
            label: 'Tags',
            maxLength: 500,
        }),
        applicability_contexts: StringColumn({
            label: 'Applicability Contexts',
            maxLength: 1000,
        }),
        exclusion_contexts: StringColumn({
            label: 'Exclusion Contexts',
            maxLength: 1000,
        }),
        proposed_craft_md: StringColumn({
            label: 'Proposed CRAFT.md',
            maxLength: 65000,
        }),
        sanitization_passed: BooleanColumn({
            label: 'Sanitization Passed',
            default: false,
        }),
        sanitization_notes: StringColumn({
            label: 'Sanitization Notes',
            maxLength: 1000,
        }),
        approval_state: ChoiceColumn({
            label: 'Approval State',
            default: 'pending_approval',
            dropdown: 'dropdown_without_none',
            choices: {
                draft: { label: 'Draft', sequence: 0 },
                pending_approval: { label: 'Pending Human Approval', sequence: 1 },
                approved: { label: 'Approved', sequence: 2 },
                published: { label: 'Published to CSP', sequence: 3 },
                rejected: { label: 'Rejected', sequence: 4 },
            },
        }),
        published_craft_id: StringColumn({
            label: 'Published Craft ID',
            maxLength: 120,
        }),
        published_digest: StringColumn({
            label: 'Published SHA-256 Digest',
            maxLength: 120,
        }),
    },
})
