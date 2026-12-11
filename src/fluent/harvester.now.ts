import '@servicenow/sdk/global'
import { Record, UiAction } from '@servicenow/sdk/core'
import { hotsAdminRole, hotsUserRole } from './security.now'

// 1. One-click GitHub CSP Sync button on Swarm Craft Cache list
UiAction({
    $id: Now.ID['hots_ui_sync_github'],
    table: 'x_snc_lf_hots_craft_cache',
    name: 'Sync from GitHub CSP Store',
    actionName: 'hots_sync_github_csp',
    active: true,
    showUpdate: true,
    showInsert: true,
    hint: 'Fetch the latest audited CSP Crafts directly from GitHub into the local Swarm cache.',
    roles: [hotsUserRole],
    order: 100,
    list: {
        showBannerButton: true,
        showButton: true,
        style: 'primary',
    },
    form: {
        showButton: true,
        style: 'primary',
    },
    script: `var client = new x_snc_lf_hots.HotsCspClient();
var result = client.syncFromGitHub();
if (result.status === 'success') {
    gs.addInfoMessage('Heart of the Swarm synced ' + result.synced_count + ' Craft(s) from ' + result.store_uri + ' (revoked skipped: ' + result.revoked_count + ').');
} else {
    gs.addErrorMessage('Heart of the Swarm sync failed: ' + result.message);
}
action.setRedirectURL('x_snc_lf_hots_craft_cache_list.do');`,
})

// 2. Human-in-the-loop Approval button on Swarm Craft Draft form
UiAction({
    $id: Now.ID['hots_ui_approve_draft'],
    table: 'x_snc_lf_hots_craft_draft',
    name: 'Approve Craft Draft',
    actionName: 'hots_approve_craft_draft',
    active: true,
    showUpdate: true,
    condition: "current.approval_state == 'pending_approval' || current.approval_state == 'draft'",
    hint: 'Approve this sanitized Craft draft for publication into the shared CSP GitHub store.',
    roles: [hotsAdminRole],
    order: 100,
    form: {
        showButton: true,
        style: 'primary',
    },
    script: `if (!current.sanitization_passed) {
    var client = new x_snc_lf_hots.HotsCspClient();
    var san = client.sanitizeText(current.getValue('proposed_craft_md'));
    current.setValue('proposed_craft_md', san.sanitized);
    current.setValue('sanitization_passed', true);
    current.setValue('sanitization_notes', san.findings.length > 0 ? 'Redacted on approval: ' + san.findings.join(', ') : 'Verified clean on approval.');
}
current.setValue('approval_state', 'approved');
current.update();
gs.addInfoMessage('Craft Draft ' + current.getValue('number') + ' approved. Ready for CSP publication.');
action.setRedirectURL(current);`,
})

// 3. Cross-skill Harvester UI Action on ANY Otto sn_aia_execution_plan (Record API avoids cross-scope table type constraint)
Record({
    $id: Now.ID['hots_ui_harvest_otto_plan'],
    table: 'sys_ui_action',
    data: {
        name: 'Harvest Lesson to Swarm',
        action_name: 'hots_harvest_otto_plan',
        table: 'sn_aia_execution_plan',
        active: true,
        form_button: true,
        form_style: 'primary',
        show_update: true,
        show_insert: false,
        order: 150,
        hint: 'Distill this ServiceNow Otto execution plan into a sanitized Heart of the Swarm Craft draft.',
        script: `var client = new x_snc_lf_hots.HotsCspClient();
var result = client.harvestExecutionPlan(current.getUniqueValue());
if (result.status === 'success') {
    gs.addInfoMessage('Harvested sanitized Craft Draft ' + result.number + ' for human review.');
    action.setRedirectURL('x_snc_lf_hots_craft_draft.do?sys_id=' + result.sys_id);
} else {
    gs.addErrorMessage('Harvest failed: ' + result.message);
    action.setRedirectURL(current);
}`,
    },
})

// 4. Async cross-skill failure harvester Business Rule on sn_aia_execution_plan
Record({
    $id: Now.ID['hots_br_auto_harvest_failed_plan'],
    table: 'sys_script',
    data: {
        name: 'HOTS Auto-Harvest Failed Otto Plan',
        collection: 'sn_aia_execution_plan',
        active: true,
        when: 'async',
        action_update: true,
        action_insert: false,
        order: 200,
        filter_condition: 'stateCHANGESTOerror^ORstateCHANGESTOfailed',
        script: `(function executeRule(current, previous) {
    if (gs.getProperty('x_snc_lf_hots.auto_harvest_enabled', 'true') !== 'true') {
        return;
    }
    try {
        var client = new x_snc_lf_hots.HotsCspClient();
        client.harvestExecutionPlan(current.getUniqueValue());
    } catch (ex) {
        gs.warn('HOTS Auto-Harvest skipped for plan ' + current.getUniqueValue() + ': ' + ex.message);
    }
})(current, previous);`,
    },
})

// 5. Daily Scheduled Job to keep Swarm Craft Cache synchronized with GitHub CSP store
Record({
    $id: Now.ID['hots_sched_daily_csp_sync'],
    table: 'sysauto_script',
    data: {
        name: 'Heart of the Swarm - Daily GitHub CSP Sync',
        active: true,
        run_type: 'daily',
        run_time: '1970-01-01 06:00:00',
        script: `var client = new x_snc_lf_hots.HotsCspClient();
var res = client.syncFromGitHub();
gs.info('Heart of the Swarm scheduled CSP sync completed: ' + JSON.stringify(res));`,
    },
})
