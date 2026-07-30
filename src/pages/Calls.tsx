import { PhoneIncoming, PhoneOutgoing } from 'lucide-react'
import { Badge, Card, PageHeader, Table } from '../components/ui'
import { calls } from '../data/mockData'
import { formatDuration } from '../lib/format'

const dispositionTone = {
  resolved: 'success',
  callback: 'info',
  transferred: 'warning',
  dropped: 'danger',
} as const

export function Calls() {
  const answered = calls.filter((call) => call.disposition !== 'dropped')
  const avg = Math.round(answered.reduce((sum, call) => sum + call.durationSeconds, 0) / answered.length)

  return (
    <>
      <PageHeader title="Call log" subtitle="Today's voice interactions with dispositions and CSAT." />

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <p className="text-sm text-slate-500">Calls logged</p>
          <p className="text-xl font-semibold text-slate-900">{calls.length}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Average talk time</p>
          <p className="text-xl font-semibold text-slate-900">{formatDuration(avg)}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Drop rate</p>
          <p className="text-xl font-semibold text-slate-900">
            {Math.round(((calls.length - answered.length) / calls.length) * 100)}%
          </p>
        </Card>
      </div>

      <Card title="Interactions" className="mt-5">
        <Table headers={['Call', 'Customer', 'Agent', 'Direction', 'Duration', 'Disposition', 'CSAT', 'Started']}>
          {calls.map((call) => (
            <tr key={call.id} className="hover:bg-slate-50">
              <td className="whitespace-nowrap px-3 py-3 font-medium text-brand-700">{call.id}</td>
              <td className="whitespace-nowrap px-3 py-3 text-slate-700">{call.customer}</td>
              <td className="whitespace-nowrap px-3 py-3 text-slate-600">{call.agent}</td>
              <td className="px-3 py-3">
                <span className="inline-flex items-center gap-1.5 text-sm capitalize text-slate-600">
                  {call.direction === 'inbound' ? (
                    <PhoneIncoming size={14} className="text-emerald-600" />
                  ) : (
                    <PhoneOutgoing size={14} className="text-brand-600" />
                  )}
                  {call.direction}
                </span>
              </td>
              <td className="whitespace-nowrap px-3 py-3 text-slate-600">{formatDuration(call.durationSeconds)}</td>
              <td className="px-3 py-3">
                <Badge tone={dispositionTone[call.disposition]}>{call.disposition}</Badge>
              </td>
              <td className="px-3 py-3 text-slate-600">{call.csat ? `${call.csat} / 5` : '-'}</td>
              <td className="whitespace-nowrap px-3 py-3 text-slate-400">{call.startedAt}</td>
            </tr>
          ))}
        </Table>
      </Card>
    </>
  )
}
