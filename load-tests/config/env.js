// Shared configuration for MoneyTxn Grafana k6 load tests.
// Supports both local k6 CLI (localhost) and Dockerized k6 (host.docker.internal).

export const ENV = {
  USER_APP_URL: __ENV.USER_APP_URL || "http://localhost:3001",
  MERCHANT_APP_URL: __ENV.MERCHANT_APP_URL || "http://localhost:3000",
  WEBHOOK_URL: __ENV.WEBHOOK_URL || "http://localhost:3002",
  WEBHOOK_SECRET: __ENV.WEBHOOK_SECRET || "bank_server_secret",
};

export const DEFAULT_THRESHOLDS = {
  http_req_failed: ["rate<0.01"],
  http_req_duration: ["p(95)<500", "p(99)<1000"],
};
