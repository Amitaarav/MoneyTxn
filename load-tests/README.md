# MoneyTxn Local Load Testing (Grafana k6)

Load-testing suite for **MoneyTxn** covering `user-app` (`:3001`), `merchant-app` (`:3000`), and `bank-webhook-handler` (`:3002`).

## Structure

```text
load-tests/
├── config/
│   └── env.js                  # Shared URLs, webhook secret, and default thresholds
├── scenarios/
│   ├── smoke.js                # 2 VUs · 15s sanity check across all 3 services
│   ├── user-app-load.js        # Ramping up to 25 VUs across /, /signin, /signup, /api/auth/csrf
│   ├── webhook-stress.js       # Ramping up to 50 VUs on POST /bankwebhook (auth + Zod + DB)
│   └── soak.js                 # Steady-state 15 VUs · 2m endurance check
└── README.md
```

## Prerequisites

1. Start PostgreSQL:
   ```powershell
   docker compose up -d
   ```
2. Start the MoneyTxn services locally (e.g. `npm run dev` from repo root).

## Option 1: Run via Docker Compose (No local k6 install needed)

```powershell
# Smoke test all services
npm run loadtest:docker:smoke

# Ramping load test on user-app
npm run loadtest:docker:user-app

# Stress test bank-webhook-handler
npm run loadtest:docker:webhook

# Soak test
npm run loadtest:docker:soak
```

## Option 2: Run with Local `k6` CLI

Install k6 (`winget install k6 --source winget` on Windows), then run from the repo root:

```powershell
npm run loadtest:smoke
npm run loadtest:user-app
npm run loadtest:webhook
npm run loadtest:soak
```

## Live Web Dashboard (Built into k6)

k6 includes a built-in live web dashboard you can open while any test runs:

```powershell
k6 run --out web-dashboard load-tests/scenarios/webhook-stress.js
```

Then open `http://127.0.0.1:5665` in your browser.

## Customizing Targets

Override defaults via environment variables:

```powershell
k6 run -e USER_APP_URL=http://localhost:3001 -e WEBHOOK_URL=http://localhost:3002 -e WEBHOOK_SECRET=bank_server_secret load-tests/scenarios/webhook-stress.js
```
