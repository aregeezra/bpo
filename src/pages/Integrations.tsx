import { Badge, Card, PageHeader, Table } from '../components/ui'
import { integrations } from '../data/mockData'
import { channelMeta, formatFirstResponse, integrationTone } from '../lib/channels'

export function Integrations() {
  const connected = integrations.filter((integration) => integration.status !== 'disconnected')
  const inboundToday = integrations.reduce((sum, integration) => sum + integration.inboundToday, 0)

  return (
    <>
      <PageHeader
        title="Channel integrations"
        subtitle="Connect WhatsApp, SMS, voice, email, web chat and social into the unified inbox."
        action={
          <button
            type="button"
            className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
          >
            Add channel
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <p className="text-sm text-slate-500">Live channels</p>
          <p className="text-xl font-semibold text-slate-900">
            {connected.length} / {integrations.length}
          </p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Inbound today</p>
          <p className="text-xl font-semibold text-slate-900">{inboundToday.toLocaleString('en-US')}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Channels needing attention</p>
          <p className="text-xl font-semibold text-slate-900">
            {integrations.filter((integration) => integration.status !== 'connected').length}
          </p>
        </Card>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {integrations.map((integration) => {
          const { icon: Icon, accent, label } = channelMeta[integration.channel]
          const disconnected = integration.status === 'disconnected'
          return (
            <Card key={integration.id}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className={`rounded-lg p-2 ${accent}`}>
                    <Icon size={18} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{integration.name}</p>
                    <p className="text-xs text-slate-500">{integration.handle}</p>
                  </div>
                </div>
                <Badge tone={integrationTone(integration.status)}>{integration.status}</Badge>
              </div>

              <dl className="mt-4 space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-slate-500">Channel</dt>
                  <dd className="text-slate-700">{label}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Provider</dt>
                  <dd className="text-slate-700">{integration.provider}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Inbound today</dt>
                  <dd className="text-slate-700">{integration.inboundToday}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Avg first response</dt>
                  <dd className="text-slate-700">{formatFirstResponse(integration.avgFirstResponseSeconds)}</dd>
                </div>
              </dl>

              <button
                type="button"
                className={`mt-4 w-full rounded-lg py-2 text-sm font-medium transition ${
                  disconnected
                    ? 'bg-brand-600 text-white hover:bg-brand-700'
                    : 'border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {disconnected ? 'Connect' : 'Manage'}
              </button>
            </Card>
          )
        })}
      </div>

      <Card title="Routing overview" className="mt-5">
        <Table headers={['Channel', 'Endpoint', 'Provider', 'Status', 'Inbound today', 'Avg first response']}>
          {integrations.map((integration) => (
            <tr key={integration.id} className="hover:bg-slate-50">
              <td className="whitespace-nowrap px-3 py-3 font-medium text-slate-800">
                {channelMeta[integration.channel].label}
              </td>
              <td className="whitespace-nowrap px-3 py-3 text-slate-600">{integration.handle}</td>
              <td className="whitespace-nowrap px-3 py-3 text-slate-500">{integration.provider}</td>
              <td className="px-3 py-3">
                <Badge tone={integrationTone(integration.status)}>{integration.status}</Badge>
              </td>
              <td className="px-3 py-3 text-slate-600">{integration.inboundToday}</td>
              <td className="whitespace-nowrap px-3 py-3 text-slate-600">
                {formatFirstResponse(integration.avgFirstResponseSeconds)}
              </td>
            </tr>
          ))}
        </Table>
      </Card>
    </>
  )
}
