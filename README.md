# DealDash — Real Black Friday Deals, Checked Today

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/ehzugzvn/black-friday-deal-finder-01-dashboard/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/ehzugzvn/black-friday-deal-finder-01-dashboard/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A shopper's dashboard for Black Friday 2026: **32 real deals** across **4 stores** (Amazon, Best Buy, Walmart, Target) and **7 categories**, each checked live on Friday 27 November 2026.

## What it does

- **Hero strip** — the 5 biggest verified savings, up front.
- **Category tiles** — one tap filters the grid to that category.
- **Search + filters** — search by name, filter by category, store, and minimum discount; sort by discount, dollars saved, or price.
- **Honest verdicts** — every card says whether the price is a **NEW LOW** (lowest ever, verified), **STRONG** (clearly below the recent usual price), or **ROUTINE** (small cut — buy only if you wanted it anyway), with the evidence on the card.
- **Checked line on every deal** — sale price, usual price, discount (computed from the two, so it always adds up), when it was checked, where the price was read, and a link to the store's own listing.

## How deals were checked

Each price was read on 27 Nov 2026 at the named store or in a deals source naming that store. No price, product, store, or link was invented. Prices move all day on Black Friday — the site says so, and tells shoppers to confirm the price at checkout.

## Run it

```sh
node serve.ts        # http://localhost:8080
```

Plain static files under `app/` — no build step, no framework, no network loads at runtime. `main.ts` (Node 22 stdlib) copies `app/` + `screenshots/` to the output dir and writes `dossier.json`.

## Entry

Built for the [Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01) on make.fun.
