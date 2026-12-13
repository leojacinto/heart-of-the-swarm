import '@servicenow/sdk/global'
import { Record, UiPage } from '@servicenow/sdk/core'

export const hotsOverviewPage = UiPage({
    $id: Now.ID['hots_overview_ui_page'],
    category: 'general',
    direct: true,
    endpoint: 'x_snc_lf_hots_heart_of_the_swarm.do',
    description: 'ServiceCraft: Heart of the Swarm branded overview and trilogy closer',
    html: Now.include('../server/hots-overview.html'),
})

Record({
    $id: Now.ID['hots_overview_public'],
    table: 'sys_public',
    data: {
        page: 'x_snc_lf_hots_heart_of_the_swarm',
        active: true,
    },
})
