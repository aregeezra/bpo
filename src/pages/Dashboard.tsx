import { Clock, PhoneCall, Smile, Ticket } from 'lucide-react'
import { Area, AreaChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { StatCard } from '../components/StatCard'
import { Badge, Card, PageHeader, Table } from '../components/ui'
import { agents, tickets, volumeByHour } from '../data/mockData'
import { formatDuration, priorityTone, statusTone } from '../lib/format'

const agentStateTone = {
  available: 'success',
  'on-call': 'info',
  'after-call': 'warning',
  break: 'neutral',
} as const

export function Dashboard() {
  const queue = tickets.filter((t) => t.status !== 'resolved')

  return (
    <>
      <PageHeader
        title="Operations dashboard"
        subtitle="Live queue health across voice, chat, email and social channels."
        action={
          <button
            type="button"
            className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
          >
            New ticket
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Open tickets" value={String(queue.length)} delta="+4" hint="vs. yesterday" icon={Ticket} />
        <StatCard label="Avg handle time" value="5m 51s" delta="-12s" hint="target 6m 00s" icon={Clock} />
        <StatCard label="Calls handled today" value="126" delta="+18" hint="across 4 agents" icon={PhoneCall} />
        <StatCard label="CSAT" value="4.5 / 5" delta="+0.2" hint="rolling 7 days" icon={Smile} />
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-3">
        <Card title="Contact volume by hour" className="xl:col-span-2">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={volumeByHour}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="hour" tickLine={false} axisLine={false} fontSize={12} stroke="#94a3b8" />
                <YAxis tickLine={false} axisLine={false} fontSize={12} stroke="#94a3b8" />
                <Tooltip />
                <Legend verticalAlign="bottom" iconType="circle" />
                <Area type="monotone" dataKey="voice" stackId="1" stroke="#2c4ddb" fill="#c7d5ff" />
                <Area type="monotone" dataKey="chat" stackId="1" stroke="#0ea5e9" fill="#bae6fd" />
                <Area type="monotone" dataKey="whatsapp" stackId="1" stroke="#059669" fill="#d1fae5" />
                <Area type="monotone" dataKey="email" stackId="1" stroke="#14b8a6" fill="#ccfbf1" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Agent status">
          <ul className="space-y-3">
            {agents.map((agent) => (
              <li key={agent.id} className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-800">{agent.name}</p>
                  <p className="text-xs text-slate-500">
                    {agent.team} - {agent.handledToday} handled - AHT {formatDuration(agent.avgHandleSeconds)}
                  </p>
                </div>
                <Badge tone={agentStateTone[agent.state]}>{agent.state}</Badge>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card title="Queue - breaching SLA first" className="mt-5">
        <Table headers={['Ticket', 'Subject', 'Account', 'Priority', 'Status', 'SLA left', 'Agent']}>
          {[...queue]
            .sort((a, b) => a.slaMinutesLeft - b.slaMinutesLeft)
            .slice(0, 6)
            .map((ticket) => (
              <tr key={ticket.id} className="hover:bg-slate-50">
                <td className="whitespace-nowrap px-3 py-3 font-medium text-brand-700">{ticket.id}</td>
                <td className="px-3 py-3 text-slate-700">{ticket.subject}</td>
                <td className="whitespace-nowrap px-3 py-3 text-slate-500">{ticket.account}</td>
                <td className="px-3 py-3">
                  <Badge tone={priorityTone(ticket.priority)}>{ticket.priority}</Badge>
                </td>
                <td className="px-3 py-3">
                  <Badge tone={statusTone(ticket.status)}>{ticket.status}</Badge>
                </td>
                <td
                  className={`whitespace-nowrap px-3 py-3 font-medium ${
                    ticket.slaMinutesLeft <= 15 ? 'text-rose-600' : 'text-slate-600'
                  }`}
                >
                  {ticket.slaMinutesLeft} min
                </td>
                <td className="whitespace-nowrap px-3 py-3 text-slate-500">{ticket.agent}</td>
              </tr>
            ))}
        </Table>
      </Card>
    </>
  )
}
