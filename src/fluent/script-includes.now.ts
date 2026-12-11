import '@servicenow/sdk/global'
import { ScriptInclude } from '@servicenow/sdk/core'

export const hotsCspClientScriptInclude = ScriptInclude({
    $id: Now.ID['hots_csp_client_si'],
    name: 'HotsCspClient',
    apiName: 'x_snc_lf_hots.HotsCspClient',
    active: true,
    accessibleFrom: 'public',
    description:
        'Native ServiceNow Craft Sharing Protocol (CSP v0.19) client. Reads directly from GitHub .csp_store/ with zero external servers, enforces revocation checks, sanitizes secrets, stages human-approved Craft drafts, and harvests lessons from any Otto execution plan.',
    script: Now.include('../server/HotsCspClient.server.js'),
})
