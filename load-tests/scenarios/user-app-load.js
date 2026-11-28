import http from "k6/http";
import { check, sleep } from "k6";
import { ENV, DEFAULT_THRESHOLDS } from "../config/env.js";

// Ramping load test for user-app public pages and NextAuth CSRF endpoint.
export const options = {
  stages: [
    { duration: "20s", target: 10 },
    { duration: "40s", target: 25 },
    { duration: "20s", target: 0 },
  ],
  thresholds: DEFAULT_THRESHOLDS,
};

export default function () {
  const routes = ["/", "/signin", "/signup", "/api/auth/csrf"];
  const route = routes[Math.floor(Math.random() * routes.length)];

  const res = http.get(`${ENV.USER_APP_URL}${route}`, {
    tags: { route },
  });

  check(res, {
    "status is 200": (r) => r.status === 200,
    "response time < 500ms": (r) => r.timings.duration < 500,
  });

  sleep(0.5);
}
