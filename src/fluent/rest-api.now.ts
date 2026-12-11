import '@servicenow/sdk/global'
import { RestApi } from '@servicenow/sdk/core'

RestApi({
    $id: Now.ID['hots_swarm_rest_api'],
    name: 'Heart of the Swarm CSP API',
    serviceId: 'swarm',
    shortDescription: 'Native ServiceNow REST API for syncing, searching, drafting, and harvesting CSP Crafts.',
    consumes: 'application/json',
    produces: 'application/json',
    active: true,
    routes: [
        {
            $id: Now.ID['hots_route_sync'],
            name: 'Sync CSP Store from GitHub',
            path: '/sync',
            method: 'POST',
            active: true,
            authentication: true,
            authorization: true,
            shortDescription: 'Fetch latest crafts_catalog.json, craft_index.json, and CRAFT.md files directly from GitHub.',
            script: `(function process(request, response) {
                var client = new x_snc_lf_hots.HotsCspClient();
                var result = client.syncFromGitHub();
                response.setStatus(result.status === 'success' ? 200 : 502);
                response.setBody(result);
            })(request, response);`,
        },
        {
            $id: Now.ID['hots_route_search'],
            name: 'Search Swarm Crafts',
            path: '/search',
            method: 'POST',
            active: true,
            authentication: true,
            authorization: true,
            shortDescription: 'Search non-revoked Swarm Crafts cached from the GitHub CSP store.',
            script: `(function process(request, response) {
                var payload = (request.body && request.body.data) ? request.body.data : {};
                var client = new x_snc_lf_hots.HotsCspClient();
                var result = client.searchCrafts(payload.query || '', payload.include_body !== false);
                response.setStatus(200);
                response.setBody(result);
            })(request, response);`,
        },
        {
            $id: Now.ID['hots_route_draft'],
            name: 'Stage Sanitized Craft Draft',
            path: '/draft',
            method: 'POST',
            active: true,
            authentication: true,
            authorization: true,
            shortDescription: 'Sanitize and stage a new Craft draft for human review.',
            script: `(function process(request, response) {
                var payload = (request.body && request.body.data) ? request.body.data : {};
                var client = new x_snc_lf_hots.HotsCspClient();
                var result = client.captureLessonDraft(payload);
                response.setStatus(result.status === 'success' ? 201 : 400);
                response.setBody(result);
            })(request, response);`,
        },
        {
            $id: Now.ID['hots_route_harvest'],
            name: 'Harvest Otto Execution Plan',
            path: '/harvest',
            method: 'POST',
            active: true,
            authentication: true,
            authorization: true,
            shortDescription: 'Harvest a sanitized Craft draft from any Otto sn_aia_execution_plan.',
            script: `(function process(request, response) {
                var payload = (request.body && request.body.data) ? request.body.data : {};
                var client = new x_snc_lf_hots.HotsCspClient();
                var result = client.harvestExecutionPlan(payload.execution_plan_sys_id || '');
                response.setStatus(result.status === 'success' ? 201 : 400);
                response.setBody(result);
            })(request, response);`,
        },
    ],
})
