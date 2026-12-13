import '@servicenow/sdk/global'
import { ApplicationMenu, Record } from '@servicenow/sdk/core'
import { hotsUserRole } from './security.now'

export const hotsAppMenu = ApplicationMenu({
    $id: Now.ID['hots_app_menu'],
    title: 'Heart of the Swarm',
    hint: 'Native Craft Sharing Protocol (CSP) integration for Build Agent and ServiceNow Otto',
    description: 'Sync, search, and govern CSP Crafts directly between ServiceNow and GitHub with zero external servers.',
    roles: [hotsUserRole],
    active: true,
    order: 200,
})

Record({
    $id: Now.ID['hots_mod_overview'],
    table: 'sys_app_module',
    data: {
        title: 'Heart of the Swarm Overview',
        application: hotsAppMenu,
        link_type: 'DIRECT',
        query: 'x_snc_lf_hots_heart_of_the_swarm.do',
        order: 50,
        active: true,
        hint: 'Branded architectural overview and trilogy guide for Heart of the Swarm.',
    },
})

Record({
    $id: Now.ID['hots_mod_craft_cache'],
    table: 'sys_app_module',
    data: {
        title: 'Swarm Craft Cache',
        application: hotsAppMenu,
        link_type: 'LIST',
        name: 'x_snc_lf_hots_craft_cache',
        order: 100,
        active: true,
        hint: 'Verified CSP Crafts synced natively from GitHub.',
    },
})

Record({
    $id: Now.ID['hots_mod_craft_drafts'],
    table: 'sys_app_module',
    data: {
        title: 'Lesson Drafts (Human Approval)',
        application: hotsAppMenu,
        link_type: 'LIST',
        name: 'x_snc_lf_hots_craft_draft',
        order: 200,
        active: true,
        hint: 'Sanitized Craft drafts harvested from Otto and Build Agent awaiting human review.',
    },
})

Record({
    $id: Now.ID['hots_mod_ba_instructions'],
    table: 'sys_app_module',
    data: {
        title: 'Build Agent Rules & Skills',
        application: hotsAppMenu,
        link_type: 'LIST',
        name: 'sn_build_agent_instruction',
        filter: 'nameSTARTSWITHhots-',
        order: 300,
        active: true,
        hint: 'Global Build Agent rules and skills enforcing Swarm Craft lookup and lesson capture.',
    },
})

Record({
    $id: Now.ID['hots_mod_otto_plans'],
    table: 'sys_app_module',
    data: {
        title: 'Otto Execution Plans (Harvest)',
        application: hotsAppMenu,
        link_type: 'LIST',
        name: 'sn_aia_execution_plan',
        filter: 'ORDERBYDESCsys_created_on',
        order: 400,
        active: true,
        hint: 'Open any Otto execution plan from any skill and click Harvest Lesson to Swarm.',
    },
})
