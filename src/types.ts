export type TicketStatus = 'open' | 'pending' | 'escalated' | 'resolved'
export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent'
export type Channel = 'voice' | 'email' | 'chat' | 'social' | 'whatsapp' | 'sms'

export interface Ticket {
  id: string
  subject: string
  customer: string
  account: string
  channel: Channel
  priority: TicketPriority
  status: TicketStatus
  agent: string
  slaMinutesLeft: number
  updatedAt: string
}

export interface Contact {
  id: string
  name: string
  company: string
  email: string
  phone: string
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum'
  owner: string
  openTickets: number
  lifetimeValue: number
}

export interface Lead {
  id: string
  name: string
  company: string
  stage: 'New' | 'Qualifying' | 'Proposal' | 'Negotiation' | 'Won'
  value: number
  owner: string
  source: string
}

export interface Call {
  id: string
  customer: string
  agent: string
  direction: 'inbound' | 'outbound'
  durationSeconds: number
  disposition: 'resolved' | 'callback' | 'transferred' | 'dropped'
  startedAt: string
  csat: number | null
}

export type IntegrationStatus = 'connected' | 'degraded' | 'disconnected'

export interface ChannelIntegration {
  id: string
  name: string
  channel: Channel
  handle: string
  status: IntegrationStatus
  inboundToday: number
  avgFirstResponseSeconds: number
  provider: string
}

export interface ConversationMessage {
  id: string
  author: 'customer' | 'agent' | 'system'
  body: string
  sentAt: string
}

export interface Conversation {
  id: string
  customer: string
  account: string
  channel: Channel
  handle: string
  unread: number
  lastMessageAt: string
  assignedTo: string
  messages: ConversationMessage[]
}

export interface Agent {
  id: string
  name: string
  team: string
  state: 'available' | 'on-call' | 'after-call' | 'break'
  handledToday: number
  avgHandleSeconds: number
  csat: number
}
