import { useState } from 'react'
import { Paperclip, Send } from 'lucide-react'
import { Badge, Card, PageHeader } from '../components/ui'
import { channelMeta } from '../lib/channels'
import { conversations } from '../data/mockData'

export function Inbox() {
  const [activeId, setActiveId] = useState(conversations[0].id)
  const active = conversations.find((conversation) => conversation.id === activeId) ?? conversations[0]
  const ActiveIcon = channelMeta[active.channel].icon

  return (
    <>
      <PageHeader
        title="Unified inbox"
        subtitle="WhatsApp, SMS, web chat, social and email conversations in one thread view."
      />

      <div className="grid gap-5 lg:grid-cols-[320px_minmax(0,1fr)]">
        <Card title="Conversations" className="self-start">
          <ul className="-mx-2 space-y-1">
            {conversations.map((conversation) => {
              const { icon: Icon, accent, label } = channelMeta[conversation.channel]
              const isActive = conversation.id === active.id
              return (
                <li key={conversation.id}>
                  <button
                    type="button"
                    onClick={() => setActiveId(conversation.id)}
                    className={`flex w-full items-start gap-3 rounded-lg px-2 py-2.5 text-left transition ${
                      isActive ? 'bg-brand-50' : 'hover:bg-slate-50'
                    }`}
                  >
                    <span className={`mt-0.5 rounded-lg p-1.5 ${accent}`}>
                      <Icon size={16} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span className="truncate text-sm font-medium text-slate-800">{conversation.customer}</span>
                        <span className="shrink-0 text-xs text-slate-400">{conversation.lastMessageAt}</span>
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-slate-500">
                        {label} - {conversation.messages[conversation.messages.length - 1].body}
                      </span>
                    </span>
                    {conversation.unread > 0 && (
                      <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-600 text-xs font-medium text-white">
                        {conversation.unread}
                      </span>
                    )}
                  </button>
                </li>
              )
            })}
          </ul>
        </Card>

        <section className="flex min-h-[32rem] flex-col rounded-xl border border-slate-200 bg-white shadow-sm">
          <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-3.5">
            <div className="flex items-center gap-3">
              <span className={`rounded-lg p-2 ${channelMeta[active.channel].accent}`}>
                <ActiveIcon size={18} />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-800">{active.customer}</p>
                <p className="text-xs text-slate-500">
                  {active.account} - {active.handle}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge tone="info">{channelMeta[active.channel].label}</Badge>
              <span className="text-xs text-slate-500">Assigned to {active.assignedTo}</span>
            </div>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50/60 p-5">
            {active.messages.map((message) =>
              message.author === 'system' ? (
                <p key={message.id} className="text-center text-xs text-slate-400">
                  {message.body}
                </p>
              ) : (
                <div
                  key={message.id}
                  className={`flex ${message.author === 'agent' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-sm rounded-2xl px-4 py-2 text-sm shadow-sm ${
                      message.author === 'agent'
                        ? 'rounded-br-sm bg-brand-600 text-white'
                        : 'rounded-bl-sm bg-white text-slate-700'
                    }`}
                  >
                    <p>{message.body}</p>
                    <p className={`mt-1 text-[11px] ${message.author === 'agent' ? 'text-white/70' : 'text-slate-400'}`}>
                      {message.sentAt}
                    </p>
                  </div>
                </div>
              ),
            )}
          </div>

          <footer className="flex items-center gap-2 border-t border-slate-100 p-3">
            <button type="button" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" aria-label="Attach file">
              <Paperclip size={18} />
            </button>
            <input
              placeholder={`Reply on ${channelMeta[active.channel].label}`}
              className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand-500"
            />
            <button
              type="button"
              className="flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
            >
              <Send size={16} />
              Send
            </button>
          </footer>
        </section>
      </div>
    </>
  )
}
