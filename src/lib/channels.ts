import { Mail, MessageCircle, MessageSquare, MessagesSquare, Phone, Share2 } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Channel, IntegrationStatus } from '../types'

export const channelMeta: Record<Channel, { label: string; icon: LucideIcon; accent: string }> = {
  whatsapp: { label: 'WhatsApp', icon: MessageCircle, accent: 'text-emerald-600 bg-emerald-50' },
  sms: { label: 'SMS', icon: MessageSquare, accent: 'text-violet-600 bg-violet-50' },
  voice: { label: 'Voice', icon: Phone, accent: 'text-brand-600 bg-brand-50' },
  email: { label: 'Email', icon: Mail, accent: 'text-teal-600 bg-teal-50' },
  chat: { label: 'Web chat', icon: MessagesSquare, accent: 'text-sky-600 bg-sky-50' },
  social: { label: 'Social', icon: Share2, accent: 'text-amber-600 bg-amber-50' },
}

export function integrationTone(status: IntegrationStatus) {
  const map = { connected: 'success', degraded: 'warning', disconnected: 'neutral' } as const
  return map[status]
}

export function formatFirstResponse(seconds: number) {
  if (seconds === 0) return '-'
  if (seconds < 60) return `${seconds}s`
  const minutes = Math.round(seconds / 60)
  return minutes < 60 ? `${minutes}m` : `${(minutes / 60).toFixed(1)}h`
}
