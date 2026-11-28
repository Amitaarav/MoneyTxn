import http from "k6/http";
import { check, sleep } from "k6";
import { Trend } from "k6/metrics";
import { ENV } from "../config/env.js";

const webhookLatency = new Trend("webhook_duration_ms");

// Stress test for bank-webhook-handler (/bankwebhook).
// Exercises secret validation, Zod schema validation, and DB token lookup under concurrency.
export const options = {
  stages: [
    { duration: "15s", target: 15 },
    { duration: "30s", target: 50 },
    { duration: "15s", target: 0 },
  ],
  thresholds: {
    webhook_duration_ms: ["p(95)<250"],
    checks: ["rate>0.99"],
  },
};

export default function () {
  // 1. Valid secret + valid schema (expects 400 Invalid token unless a live Processing token is passed via TEST_TOKEN)
  const token = __ENV.TEST_TOKEN || `k6_probe_${__VU}_${__ITER}`;
  const validPayload = JSON.stringify({
    token,
    user_identifier: __ENV.TEST_USER_ID || "1",
    amount: "10000",
  });

  const res = http.post(`${ENV.WEBHOOK_URL}/bankwebhook`, validPayload, {
    headers: {
      "Content-Type": "application/json",
      "x-webhook-secret": ENV.WEBHOOK_SECRET,
    },
    tags: { case: "valid_auth" },
  });

  webhookLatency.add(res.timings.duration);

  check(res, {
    "valid-secret request handled cleanly (200 or 400)": (r) =>
      r.status === 200 || r.status === 400,
  });

  // 2. Periodically verify unauthorized requests are rejected with 403
  if (__ITER % 5 === 0) {
    const badAuth = http.post(`${ENV.WEBHOOK_URL}/bankwebhook`, validPayload, {
      headers: {
        "Content-Type": "application/json",
        "x-webhook-secret": "invalid_secret",
      },
      tags: { case: "invalid_auth" },
    });

    check(badAuth, {
      "invalid secret returns 403": (r) => r.status === 403,
    });
  }

  sleep(0.2);
}
