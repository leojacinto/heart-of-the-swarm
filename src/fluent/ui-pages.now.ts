import '@servicenow/sdk/global'
import { UiPage } from '@servicenow/sdk/core'

export const hotsOverviewPage = UiPage({
    $id: Now.ID['hots_overview_ui_page'],
    category: 'general',
    direct: true,
    endpoint: 'x_snc_lf_hots_heart_of_the_swarm.do',
    description: 'ServiceCraft: Heart of the Swarm branded overview and trilogy closer',
    html: Now.include('../server/hots-overview.html'),
})
