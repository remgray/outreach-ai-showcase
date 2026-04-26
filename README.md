# Outreach AI · Extension UI Showcase

A live preview of the five surfaces of a LinkedIn-targeted AI outreach Chrome extension. Companion portfolio piece to the production extension stack (WXT + React + Tailwind v4 + Manifest V3) I ship to clients on Fiverr.

> **What this is**: a Next.js app on Vercel that mocks each extension surface so buyers can see, before commissioning anything, what a sales-outreach AI extension actually looks like.
>
> **What this isn't**: the production extension itself. Source for the live extension stays private.

## The five surfaces

| # | Surface | What it shows |
|---|---|---|
| 01 | Popup · Recent drafts | Last 4 drafts as cards with target, tone, status |
| 02 | Content script · Floating button | Subtle "Draft with AI" injected next to LinkedIn's Message action |
| 03 | Drawer · Generating | Profile context + tone/goal selectors + Claude streaming |
| 04 | Drawer · Result | Editable draft, regenerate / copy / insert into LinkedIn chat |
| 05 | Popup · Templates library | Reusable templates with tone filter, pin, search |

## Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS v4
- TypeScript strict mode
- Statically prerendered, deployed on Vercel

## Local

```bash
yarn install
yarn dev   # http://localhost:3000
```
