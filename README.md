# Automated recipe retrieval

Recipes you've already cooked get matched to a prompt and written onto one day. Filling Tuesday does not wipe Monday.

[Little Works](https://little-works.com). Sample data only.

```
npm run demo
```

Node 22+. Three recipes are in the file. The prompt "something warm" keeps Bean stew and Rice bowl and puts them on Tuesday. Green salad stays on Monday.

`src/match.ts` is the tag overlap. `src/calendar.ts` writes the day. `src/demo.ts` prints both.
