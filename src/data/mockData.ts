import type { Agent, Call, Contact, Lead, Ticket } from '../types'

export const tickets: Ticket[] = [
  { id: 'TCK-4821', subject: 'Duplicate charge on invoice #99213', customer: 'Marisol Vega', account: 'Northwind Retail', channel: 'voice', priority: 'urgent', status: 'escalated', agent: 'Dan Okoye', slaMinutesLeft: 12, updatedAt: '2 min ago' },
  { id: 'TCK-4820', subject: 'Cannot reset portal password', customer: 'Tobias Lund', account: 'Helios Energy', channel: 'chat', priority: 'high', status: 'open', agent: 'Aisha Rahman', slaMinutesLeft: 38, updatedAt: '6 min ago' },
  { id: 'TCK-4818', subject: 'Refund status for order 55-2213', customer: 'Priya Nair', account: 'Bluewave Logistics', channel: 'email', priority: 'medium', status: 'pending', agent: 'Marco Silva', slaMinutesLeft: 121, updatedAt: '21 min ago' },
  { id: 'TCK-4815', subject: 'Escalation: repeated dropped calls', customer: 'Grant Weaver', account: 'Northwind Retail', channel: 'voice', priority: 'urgent', status: 'open', agent: 'Dan Okoye', slaMinutesLeft: 5, updatedAt: '24 min ago' },
  { id: 'TCK-4811', subject: 'Update billing contact details', customer: 'Elena Popescu', account: 'Vertex Health', channel: 'email', priority: 'low', status: 'resolved', agent: 'Yuki Tanaka', slaMinutesLeft: 0, updatedAt: '1 hr ago' },
  { id: 'TCK-4809', subject: 'Complaint about agent tone', customer: 'Samir Haddad', account: 'Helios Energy', channel: 'social', priority: 'high', status: 'escalated', agent: 'Aisha Rahman', slaMinutesLeft: 44, updatedAt: '1 hr ago' },
  { id: 'TCK-4802', subject: 'Bulk order pricing question', customer: 'Nina Brooks', account: 'Bluewave Logistics', channel: 'chat', priority: 'medium', status: 'open', agent: 'Marco Silva', slaMinutesLeft: 95, updatedAt: '2 hr ago' },
  { id: 'TCK-4798', subject: 'Service outage follow-up', customer: 'Owen Fitzgerald', account: 'Vertex Health', channel: 'voice', priority: 'high', status: 'pending', agent: 'Yuki Tanaka', slaMinutesLeft: 60, updatedAt: '3 hr ago' },
]

export const contacts: Contact[] = [
  { id: 'CNT-1001', name: 'Marisol Vega', company: 'Northwind Retail', email: 'marisol.vega@northwind.example', phone: '+1 415 555 0119', tier: 'Platinum', owner: 'Dan Okoye', openTickets: 3, lifetimeValue: 184000 },
  { id: 'CNT-1002', name: 'Tobias Lund', company: 'Helios Energy', email: 'tobias.lund@helios.example', phone: '+46 8 555 0132', tier: 'Gold', owner: 'Aisha Rahman', openTickets: 1, lifetimeValue: 96500 },
  { id: 'CNT-1003', name: 'Priya Nair', company: 'Bluewave Logistics', email: 'priya.nair@bluewave.example', phone: '+91 22 5550 8841', tier: 'Gold', owner: 'Marco Silva', openTickets: 2, lifetimeValue: 78200 },
  { id: 'CNT-1004', name: 'Elena Popescu', company: 'Vertex Health', email: 'elena.popescu@vertex.example', phone: '+40 21 555 0177', tier: 'Silver', owner: 'Yuki Tanaka', openTickets: 0, lifetimeValue: 41300 },
  { id: 'CNT-1005', name: 'Samir Haddad', company: 'Helios Energy', email: 'samir.haddad@helios.example', phone: '+971 4 555 0164', tier: 'Bronze', owner: 'Aisha Rahman', openTickets: 4, lifetimeValue: 22750 },
  { id: 'CNT-1006', name: 'Nina Brooks', company: 'Bluewave Logistics', email: 'nina.brooks@bluewave.example', phone: '+1 312 555 0148', tier: 'Silver', owner: 'Marco Silva', openTickets: 1, lifetimeValue: 55400 },
]

export const leads: Lead[] = [
  { id: 'LD-3301', name: 'Hannah Cole', company: 'Orbit Fintech', stage: 'New', value: 42000, owner: 'Dan Okoye', source: 'Inbound call' },
  { id: 'LD-3302', name: 'Victor Mensah', company: 'Cedar Manufacturing', stage: 'Qualifying', value: 88000, owner: 'Marco Silva', source: 'Webform' },
  { id: 'LD-3303', name: 'Leah Kim', company: 'Solstice Travel', stage: 'Proposal', value: 130000, owner: 'Aisha Rahman', source: 'Referral' },
  { id: 'LD-3304', name: 'Diego Ramos', company: 'Atlas Insurance', stage: 'Negotiation', value: 210000, owner: 'Yuki Tanaka', source: 'Outbound campaign' },
  { id: 'LD-3305', name: 'Fatima Zahra', company: 'Nova Telecom', stage: 'Won', value: 175000, owner: 'Dan Okoye', source: 'Partner' },
  { id: 'LD-3306', name: 'Ken Adachi', company: 'Pine Grove Foods', stage: 'Qualifying', value: 36000, owner: 'Marco Silva', source: 'Inbound chat' },
]

export const calls: Call[] = [
  { id: 'CL-9001', customer: 'Marisol Vega', agent: 'Dan Okoye', direction: 'inbound', durationSeconds: 742, disposition: 'transferred', startedAt: 'Today 09:12', csat: 3 },
  { id: 'CL-9002', customer: 'Grant Weaver', agent: 'Dan Okoye', direction: 'inbound', durationSeconds: 96, disposition: 'dropped', startedAt: 'Today 09:31', csat: null },
  { id: 'CL-9003', customer: 'Owen Fitzgerald', agent: 'Yuki Tanaka', direction: 'outbound', durationSeconds: 410, disposition: 'resolved', startedAt: 'Today 09:48', csat: 5 },
  { id: 'CL-9004', customer: 'Nina Brooks', agent: 'Marco Silva', direction: 'inbound', durationSeconds: 288, disposition: 'callback', startedAt: 'Today 10:03', csat: 4 },
  { id: 'CL-9005', customer: 'Samir Haddad', agent: 'Aisha Rahman', direction: 'inbound', durationSeconds: 655, disposition: 'resolved', startedAt: 'Today 10:22', csat: 4 },
  { id: 'CL-9006', customer: 'Tobias Lund', agent: 'Aisha Rahman', direction: 'outbound', durationSeconds: 173, disposition: 'resolved', startedAt: 'Today 10:44', csat: 5 },
]

export const agents: Agent[] = [
  { id: 'AG-01', name: 'Dan Okoye', team: 'Tier 2 Voice', state: 'on-call', handledToday: 34, avgHandleSeconds: 402, csat: 4.2 },
  { id: 'AG-02', name: 'Aisha Rahman', team: 'Omnichannel', state: 'available', handledToday: 41, avgHandleSeconds: 318, csat: 4.7 },
  { id: 'AG-03', name: 'Marco Silva', team: 'Omnichannel', state: 'after-call', handledToday: 29, avgHandleSeconds: 366, csat: 4.5 },
  { id: 'AG-04', name: 'Yuki Tanaka', team: 'Tier 1 Voice', state: 'break', handledToday: 22, avgHandleSeconds: 289, csat: 4.8 },
]

export const volumeByHour = [
  { hour: '08:00', voice: 42, chat: 18, email: 12 },
  { hour: '09:00', voice: 66, chat: 31, email: 20 },
  { hour: '10:00', voice: 81, chat: 44, email: 25 },
  { hour: '11:00', voice: 74, chat: 39, email: 31 },
  { hour: '12:00', voice: 58, chat: 27, email: 28 },
  { hour: '13:00', voice: 63, chat: 33, email: 22 },
  { hour: '14:00', voice: 88, chat: 47, email: 19 },
  { hour: '15:00', voice: 79, chat: 41, email: 17 },
]

export const csatTrend = [
  { day: 'Mon', csat: 4.1, sla: 91 },
  { day: 'Tue', csat: 4.3, sla: 93 },
  { day: 'Wed', csat: 4.2, sla: 88 },
  { day: 'Thu', csat: 4.5, sla: 95 },
  { day: 'Fri', csat: 4.4, sla: 94 },
  { day: 'Sat', csat: 4.6, sla: 97 },
  { day: 'Sun', csat: 4.5, sla: 96 },
]

export const channelMix = [
  { name: 'Voice', value: 546 },
  { name: 'Chat', value: 280 },
  { name: 'Email', value: 174 },
  { name: 'Social', value: 62 },
]
