import '@servicenow/sdk/global'
import { Form, default_view } from '@servicenow/sdk/core'

export const craftCacheForm = Form({
    table: 'x_snc_lf_hots_craft_cache',
    view: default_view,
    sections: [
        {
            caption: 'Swarm Craft Details',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'craft_id', type: 'table_field' },
                        { field: 'name', type: 'table_field' },
                        { field: 'kinds', type: 'table_field' },
                        { field: 'tags', type: 'table_field' },
                        { field: 'authors', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'revision_digest', type: 'table_field' },
                        { field: 'revoked', type: 'table_field' },
                        { field: 'last_synced', type: 'table_field' },
                        { field: 'store_uri', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'description', type: 'table_field' },
                        { field: 'applicability_contexts', type: 'table_field' },
                        { field: 'exclusion_contexts', type: 'table_field' },
                        { field: 'craft_body', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})

export const craftDraftForm = Form({
    table: 'x_snc_lf_hots_craft_draft',
    view: default_view,
    sections: [
        {
            caption: 'Swarm Craft Draft',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'number', type: 'table_field' },
                        { field: 'title', type: 'table_field' },
                        { field: 'source_type', type: 'table_field' },
                        { field: 'source_agent', type: 'table_field' },
                        { field: 'source_record', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'approval_state', type: 'table_field' },
                        { field: 'sanitization_passed', type: 'table_field' },
                        { field: 'kinds', type: 'table_field' },
                        { field: 'tags', type: 'table_field' },
                        { field: 'published_craft_id', type: 'table_field' },
                        { field: 'published_digest', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'sanitization_notes', type: 'table_field' },
                        { field: 'applicability_contexts', type: 'table_field' },
                        { field: 'exclusion_contexts', type: 'table_field' },
                        { field: 'proposed_craft_md', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})
