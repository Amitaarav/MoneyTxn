import http from "k6/http";
import { check, group, sleep } from "k6";
import { ENV } from "../config/env.js";

// Quick smoke test to verify all MoneyTxn services are reachable locally.
export const options = {
  vus: 2,
  duration: "15s",
  thresholds: {
    http_req_duration: ["p(95)<800"],
    checks: ["rate>0.99"],
  },
};

export default function () {
  group("user-app", () => {
    const home = http.get(`${ENV.USER_APP_URL}/`);
    check(home, {
      "user-app / returns 200": (r) => r.status === 200,
    });

    const csrf = http.get(`${ENV.USER_APP_URL}/api/auth/csrf`);
    check(csrf, {
      "user-app /api/auth/csrf returns 200": (r) => r.status === 200,
    });
  });

  group("merchant-app", () => {
    const merchant = http.get(`${ENV.MERCHANT_APP_URL}/`);
    check(merchant, {
      "merchant-app / returns 200": (r) => r.status === 200,
    });
  });

  group("bank-webhook-handler", () => {
    // Non-mutating auth guard check
    const unauth = http.post(
      `${ENV.WEBHOOK_URL}/bankwebhook`,
      JSON.stringify({ token: "smoke_token", user_identifier: "1", amount: "100" }),
      { headers: { "Content-Type": "application/json" } }
    );
    check(unauth, {
      "webhook rejects missing secret with 403": (r) => r.status === 403,
    });
  });

  sleep(1);
}
