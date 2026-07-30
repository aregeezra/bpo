import { Card, PageHeader } from '../components/ui'
import { leads } from '../data/mockData'
import type { Lead } from '../types'
import { formatCurrency } from '../lib/format'

const stages: Lead['stage'][] = ['New', 'Qualifying', 'Proposal', 'Negotiation', 'Won']

export function Leads() {
  return (
    <>
      <PageHeader title="Leads" subtitle="Outbound and inbound pipeline by stage." />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {stages.map((stage) => {
          const stageLeads = leads.filter((lead) => lead.stage === stage)
          const total = stageLeads.reduce((sum, lead) => sum + lead.value, 0)
          return (
            <div key={stage} className="rounded-xl border border-slate-200 bg-slate-100/60 p-3">
              <div className="mb-3 flex items-baseline justify-between px-1">
                <p className="text-sm font-semibold text-slate-700">{stage}</p>
                <p className="text-xs text-slate-500">{formatCurrency(total)}</p>
              </div>
              <div className="space-y-2">
                {stageLeads.map((lead) => (
                  <article key={lead.id} className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
                    <p className="text-sm font-medium text-slate-800">{lead.company}</p>
                    <p className="text-xs text-slate-500">{lead.name}</p>
                    <p className="mt-2 text-sm font-semibold text-slate-900">{formatCurrency(lead.value)}</p>
                    <p className="mt-1 text-xs text-slate-400">
                      {lead.owner} - {lead.source}
                    </p>
                  </article>
                ))}
                {stageLeads.length === 0 && <p className="px-1 py-4 text-xs text-slate-400">No leads in this stage.</p>}
              </div>
            </div>
          )
        })}
      </div>

      <Card title="Pipeline summary" className="mt-5">
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <p className="text-sm text-slate-500">Open pipeline</p>
            <p className="text-xl font-semibold text-slate-900">
              {formatCurrency(leads.filter((l) => l.stage !== 'Won').reduce((s, l) => s + l.value, 0))}
            </p>
          </div>
          <div>
            <p className="text-sm text-slate-500">Won this month</p>
            <p className="text-xl font-semibold text-slate-900">
              {formatCurrency(leads.filter((l) => l.stage === 'Won').reduce((s, l) => s + l.value, 0))}
            </p>
          </div>
          <div>
            <p className="text-sm text-slate-500">Average deal size</p>
            <p className="text-xl font-semibold text-slate-900">
              {formatCurrency(leads.reduce((s, l) => s + l.value, 0) / leads.length)}
            </p>
          </div>
        </div>
      </Card>
    </>
  )
}
