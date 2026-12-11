import '@servicenow/sdk/global'
import { Property } from '@servicenow/sdk/core'

Property({
    $id: Now.ID['hots_prop_store_owner'],
    name: 'x_snc_lf_hots.csp_store_owner',
    type: 'string',
    value: 'leojacinto',
    description: 'GitHub owner or organization hosting the Craft Sharing Protocol (CSP) repository.',
    ignoreCache: false,
})

Property({
    $id: Now.ID['hots_prop_store_repo'],
    name: 'x_snc_lf_hots.csp_store_repo',
    type: 'string',
    value: 'open-weights-memer-crafts',
    description: 'GitHub repository name hosting the .csp_store/ Craft Sharing Protocol store.',
    ignoreCache: false,
})

Property({
    $id: Now.ID['hots_prop_store_branch'],
    name: 'x_snc_lf_hots.csp_store_branch',
    type: 'string',
    value: 'main',
    description: 'Git branch of the CSP repository to read Crafts from.',
    ignoreCache: false,
})

Property({
    $id: Now.ID['hots_prop_auto_harvest'],
    name: 'x_snc_lf_hots.auto_harvest_enabled',
    type: 'boolean',
    value: 'true',
    description: 'Automatically stage sanitized Craft drafts when an Otto execution plan fails so the Swarm learns across all skills.',
    ignoreCache: false,
})
