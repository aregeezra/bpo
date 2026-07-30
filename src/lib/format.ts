import type { TicketPriority, TicketStatus } from '../types'

export function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}m ${String(s).padStart(2, '0')}s`
}

export function formatCurrency(value: number) {
  return value.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
}

export function statusTone(status: TicketStatus) {
  const map = { open: 'info', pending: 'warning', escalated: 'danger', resolved: 'success' } as const
  return map[status]
}

export function priorityTone(priority: TicketPriority) {
  const map = { low: 'neutral', medium: 'info', high: 'warning', urgent: 'danger' } as const
  return map[priority]
}
