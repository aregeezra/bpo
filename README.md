# Nexa BPO CRM (UI prototype)

A front-end only CRM prototype for BPO / contact-center operations, built with Vite,
React, TypeScript and Tailwind CSS. All data is mocked in `src/data/mockData.ts`.

## Screens

- **Dashboard** - queue KPIs, contact volume by hour, live agent status, SLA-first queue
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
