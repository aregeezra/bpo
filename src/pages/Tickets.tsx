import { useMemo, useState } from 'react'
import { Badge, Card, PageHeader, Table } from '../components/ui'
import { tickets } from '../data/mockData'
import { channelMeta } from '../lib/channels'
import type { TicketStatus } from '../types'
import { priorityTone, statusTone } from '../lib/format'

const filters: (TicketStatus | 'all')[] = ['all', 'open', 'pending', 'escalated', 'resolved']

export function Tickets() {
  const [status, setStatus] = useState<TicketStatus | 'all'>('all')
  const [query, setQuery] = useState('')

  const rows = useMemo(
    () =>
      tickets.filter((ticket) => {
        const matchesStatus = status === 'all' || ticket.status === status
        const haystack = `${ticket.id} ${ticket.subject} ${ticket.customer} ${ticket.account}`.toLowerCase()
        return matchesStatus && haystack.includes(query.trim().toLowerCase())
      }),
    [status, query],
  )

  return (
    <>
      <PageHeader title="Tickets" subtitle="Omnichannel case queue with SLA countdown and ownership." />

      <Card>
        <div className="mb-4 flex flex-wrap items-center gap-2">
          {filters.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setStatus(option)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium capitalize transition ${
                status === option ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {option}
            </button>
          ))}
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter by customer, account or subject"
            className="ml-auto w-full max-w-xs rounded-lg border border-slate-200 px-3 py-1.5 text-sm outline-none focus:border-brand-500 sm:w-auto"
          />
        </div>

        <Table headers={['Ticket', 'Subject', 'Customer', 'Channel', 'Priority', 'Status', 'SLA left', 'Agent', 'Updated']}>
          {rows.map((ticket) => (
            <tr key={ticket.id} className="hover:bg-slate-50">
              <td className="whitespace-nowrap px-3 py-3 font-medium text-brand-700">{ticket.id}</td>
              <td className="px-3 py-3 text-slate-700">{ticket.subject}</td>
              <td className="whitespace-nowrap px-3 py-3 text-slate-600">{ticket.customer}</td>
              <td className="whitespace-nowrap px-3 py-3 text-slate-500">{channelMeta[ticket.channel].label}</td>
              <td className="px-3 py-3">
                <Badge tone={priorityTone(ticket.priority)}>{ticket.priority}</Badge>
              </td>
              <td className="px-3 py-3">
                <Badge tone={statusTone(ticket.status)}>{ticket.status}</Badge>
              </td>
              <td className="whitespace-nowrap px-3 py-3 text-slate-600">
                {ticket.status === 'resolved' ? 'met' : `${ticket.slaMinutesLeft} min`}
              </td>
              <td className="whitespace-nowrap px-3 py-3 text-slate-500">{ticket.agent}</td>
              <td className="whitespace-nowrap px-3 py-3 text-slate-400">{ticket.updatedAt}</td>
            </tr>
          ))}
          {rows.length === 0 && (
            <tr>
              <td colSpan={9} className="px-3 py-10 text-center text-sm text-slate-500">
                No tickets match these filters.
              </td>
            </tr>
          )}
        </Table>
      </Card>
    </>
  )
}
