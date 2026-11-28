import http from "k6/http";
import { check, sleep } from "k6";
import { ENV } from "../config/env.js";

// Steady-state soak test to catch memory leaks or connection-pool exhaustion.
export const options = {
  vus: Number(__ENV.VUS || 15),
  duration: __ENV.DURATION || "2m",
  thresholds: {
    http_req_duration: ["p(95)<500"],
    checks: ["rate>0.99"],
  },
};

export default function () {
  const home = http.get(`${ENV.USER_APP_URL}/`);
  check(home, { "user-app / 200": (r) => r.status === 200 });

  const webhook = http.post(
    `${ENV.WEBHOOK_URL}/bankwebhook`,
    JSON.stringify({ token: `soak_${__VU}_${__ITER}`, user_identifier: "1", amount: "500" }),
    {
      headers: {
        "Content-Type": "application/json",
        "x-webhook-secret": ENV.WEBHOOK_SECRET,
      },
    }
  );
  check(webhook, {
    "webhook responded 400/200": (r) => r.status === 400 || r.status === 200,
  });

  sleep(0.5);
}
