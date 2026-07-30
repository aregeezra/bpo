import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Card, PageHeader, Table } from '../components/ui'
import { agents, channelMix, csatTrend } from '../data/mockData'
import { formatDuration } from '../lib/format'

const pieColors = ['#2c4ddb', '#0ea5e9', '#059669', '#14b8a6', '#7c3aed', '#f59e0b']

export function Reports() {
  return (
    <>
      <PageHeader title="Reports" subtitle="Weekly service level, satisfaction and channel mix." />

      <div className="grid gap-5 xl:grid-cols-2">
        <Card title="CSAT vs. SLA attainment">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={csatTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="day" tickLine={false} axisLine={false} fontSize={12} stroke="#94a3b8" />
                <YAxis yAxisId="csat" domain={[3.5, 5]} tickLine={false} axisLine={false} fontSize={12} stroke="#94a3b8" />
                <YAxis
                  yAxisId="sla"
                  orientation="right"
                  domain={[80, 100]}
                  tickLine={false}
                  axisLine={false}
                  fontSize={12}
                  stroke="#94a3b8"
                />
                <Tooltip />
                <Line yAxisId="csat" type="monotone" dataKey="csat" stroke="#2c4ddb" strokeWidth={2} />
                <Line yAxisId="sla" type="monotone" dataKey="sla" stroke="#14b8a6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Channel mix">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={channelMix} dataKey="value" nameKey="name" innerRadius={60} outerRadius={100} paddingAngle={3}>
                  {channelMix.map((entry, index) => (
                    <Cell key={entry.name} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Tickets handled per agent">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={agents}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="name" tickLine={false} axisLine={false} fontSize={12} stroke="#94a3b8" />
                <YAxis tickLine={false} axisLine={false} fontSize={12} stroke="#94a3b8" />
                <Tooltip />
                <Bar dataKey="handledToday" fill="#3b62f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Agent scorecard">
          <Table headers={['Agent', 'Team', 'Handled', 'AHT', 'CSAT']}>
            {agents.map((agent) => (
              <tr key={agent.id} className="hover:bg-slate-50">
                <td className="whitespace-nowrap px-3 py-3 font-medium text-slate-800">{agent.name}</td>
                <td className="whitespace-nowrap px-3 py-3 text-slate-500">{agent.team}</td>
                <td className="px-3 py-3 text-slate-600">{agent.handledToday}</td>
                <td className="whitespace-nowrap px-3 py-3 text-slate-600">{formatDuration(agent.avgHandleSeconds)}</td>
                <td className="px-3 py-3 text-slate-600">{agent.csat} / 5</td>
              </tr>
            ))}
          </Table>
        </Card>
      </div>
    </>
  )
}
