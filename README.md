# Nexa BPO CRM (UI prototype)

A front-end only CRM prototype for BPO / contact-center operations, built with Vite,
React, TypeScript and Tailwind CSS. All data is mocked in `src/data/mockData.ts`.

## Screens

- **Login** - split-panel sign-in; the six app routes are gated and redirect to `/login`
- **Dashboard** - queue KPIs, contact volume by hour, live agent status, SLA-first queue
- **Inbox** - unified WhatsApp / SMS / web chat / social / email threads with reply composer
- **Channels** - channel integration cards (WhatsApp Business, SMS, voice/SIP, mailbox, web chat,
  Messenger, Instagram, Telegram) with connection health and routing overview
- **Tickets** - omnichannel case list with status filters and text search
- **Contacts** - customer records with tier, owner and lifetime value
- **Leads** - stage-based pipeline board with pipeline summary
- **Call log** - today's voice interactions, dispositions and CSAT
- **Reports** - CSAT vs. SLA trend, channel mix, per-agent volume and scorecard

## Getting started

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # type-check + production build
npm run lint
```

Authentication is mocked (`src/auth/`) and persisted in `localStorage`. Sign in with
`ezra@nexa.example` / `nexa1234`; the credentials are also shown on the login screen.
