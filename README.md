# Pacific Tavern

Website for **Pacific Tavern** — Fire • Land • Sea. Pacific-inspired pub & restaurant in Rotherhithe, South East London.

Mirrors the structure of [pacifictavern.co.uk](https://www.pacifictavern.co.uk/website/): menus, what's on, and visit info.

## Local development

```bash
npm install
npm run dev
```

- Site: http://localhost:5174
- API server: http://localhost:3002

## Production

```bash
npm run build
npm start
```

## Deploy on Render

1. Connect this GitHub repo in [Render](https://render.com)
2. Build: `npm install --include=dev && npm run build`
3. Start: `npm start`

Or use the included `render.yaml` blueprint.

## Pages

| Route | Content |
|-------|---------|
| `/` | Home — hero, Fire/Land/Sea, menu preview |
| `/menus` | Food, drinks, Sunday roast, pudding, BBQ menus |
| `/whats-on` | Events by month |
| `/visit` | Address, hours, transport, contact |

## Tech stack

React · Vite · Tailwind CSS · Express (static + SPA)
