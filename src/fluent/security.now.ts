import '@servicenow/sdk/global'
import { Acl, Role } from '@servicenow/sdk/core'

export const hotsUserRole = Role({
    name: 'x_snc_lf_hots.user',
    description: 'Allows reading synced Swarm Crafts and staging sanitized Craft drafts for human approval.',
})

export const hotsAdminRole = Role({
    name: 'x_snc_lf_hots.admin',
    description: 'Full administrative access to Heart of the Swarm CSP store configuration, cache sync, and draft approval.',
    containsRoles: [hotsUserRole],
    scopedAdmin: true,
})

// Table ACLs for x_snc_lf_hots_craft_cache
Acl({
    $id: Now.ID['acl_craft_cache_read'],
    type: 'record',
    table: 'x_snc_lf_hots_craft_cache',
    operation: 'read',
    roles: [hotsUserRole],
    adminOverrides: true,
    description: 'Allow Heart of the Swarm users and admins to read cached CSP Crafts.',
})

Acl({
    $id: Now.ID['acl_craft_cache_create'],
    type: 'record',
    table: 'x_snc_lf_hots_craft_cache',
    operation: 'create',
    roles: [hotsUserRole],
    adminOverrides: true,
    description: 'Allow Heart of the Swarm users and admins to sync CSP Crafts into the cache.',
})

Acl({
    $id: Now.ID['acl_craft_cache_write'],
    type: 'record',
    table: 'x_snc_lf_hots_craft_cache',
    operation: 'write',
    roles: [hotsUserRole],
    adminOverrides: true,
    description: 'Allow Heart of the Swarm users and admins to refresh cached CSP Crafts.',
})

Acl({
    $id: Now.ID['acl_craft_cache_delete'],
    type: 'record',
    table: 'x_snc_lf_hots_craft_cache',
    operation: 'delete',
    roles: [hotsAdminRole],
    adminOverrides: true,
    description: 'Restrict cache deletion to Heart of the Swarm admins.',
})

// Table ACLs for x_snc_lf_hots_craft_draft
Acl({
    $id: Now.ID['acl_craft_draft_read'],
    type: 'record',
    table: 'x_snc_lf_hots_craft_draft',
    operation: 'read',
    roles: [hotsUserRole],
    adminOverrides: true,
    description: 'Allow Heart of the Swarm users and admins to view staged Craft drafts.',
})

Acl({
    $id: Now.ID['acl_craft_draft_create'],
    type: 'record',
    table: 'x_snc_lf_hots_craft_draft',
    operation: 'create',
    roles: [hotsUserRole],
    adminOverrides: true,
    description: 'Allow Otto agents, Build Agent, and users to stage sanitized Craft drafts.',
})

Acl({
    $id: Now.ID['acl_craft_draft_write'],
    type: 'record',
    table: 'x_snc_lf_hots_craft_draft',
    operation: 'write',
    roles: [hotsUserRole],
    adminOverrides: true,
    description: 'Allow Heart of the Swarm users and admins to edit and approve Craft drafts.',
})

Acl({
    $id: Now.ID['acl_craft_draft_delete'],
    type: 'record',
    table: 'x_snc_lf_hots_craft_draft',
    operation: 'delete',
    roles: [hotsAdminRole],
    adminOverrides: true,
    description: 'Restrict draft deletion to Heart of the Swarm admins.',
})
