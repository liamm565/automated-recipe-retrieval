# Automated recipe retrieval

A cycle that fills a day from recipes already cooked. It matches those recipes and places them on the calendar for that day.

Part of [Little Works](https://little-works.com). This repository is a small sample of that product. It is not the production service.

## Run the sample

Node.js 22 or newer. From this directory:

```
npm run demo
```

No install. The demo uses three made-up recipes and a Tuesday calendar.

You should see Bean stew and Rice bowl on Tuesday, and Monday left as Green salad.

## Files

- `src/match.ts` — keep cooked recipes whose tags overlap the prompt.
- `src/calendar.ts` — write those titles onto one day.
- `src/demo.ts` — runs that pass.
