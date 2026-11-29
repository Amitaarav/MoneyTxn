# MoneyTxn — Enterprise & Security Architecture Plan

> **Purpose:** Roadmap for evolving MoneyTxn from a production-ready INR wallet into an enterprise- and industry-grade financial platform differentiated by cryptographic integrity, zero-trust authorization, and verifiable ledger accounting.

---

## 1. Current Baseline (Already Implemented)

- **Monorepo Architecture:** `apps/user-app` (Next.js 14), `apps/merchant-app` (Next.js 14), `apps/bank-webhook-handler` (Express), `packages/db` (Prisma + PostgreSQL).
- **Paise-Exact Integer Math:** All `Balance.amount`, `Balance.locked`, `RampTransaction.amount`, and `P2PTransfer.amount` values stored in smallest currency unit (`Int`) to prevent floating-point drift.
- **Explicit Lifecycle & Soft Deletes:** `TransactionStatus` (`Processing`, `Success`, `Failure`, `Reversed`), `RampType` (`OnRamp`, `OffRamp`), `User.deletedAt`, `User.tokenVersion`, `User.isLocked`, and `Merchant.apiKeyHash` / `isActive` fields in `packages/db/prisma/schema.prisma`.
- **Row-Locked P2P Transfers:** Atomic `prisma.$transaction` with PostgreSQL `FOR UPDATE` row locking and unique `idempotencyKey`.
- **Sanitized Error Boundaries:** Server actions and auth flows log internal errors server-side and return only user-friendly messages to the client.

---

## 2. Security Differentiation (What Sets MoneyTxn Apart)

| Dimension | Typical Fintech App / Template | MoneyTxn Zero-Trust Target |
| :--- | :--- | :--- |
| **Ledger Model** | Direct `UPDATE balance` mutations | **Immutable Double-Entry Ledger** — every rupee movement writes paired debit/credit journal rows; balances are mathematically provable (`SUM(credits) - SUM(debits)`). |
| **Webhook Security** | Shared static secret header | **HMAC-SHA256 + Replay Window** — signature over `timestamp + "." + rawBody`, verified with `crypto.timingSafeEqual` and a 5-minute TTL. |
| **Session & Auth** | Long-lived JWTs with no revocation | **Instant Revocation + Step-Up Auth** — `tokenVersion` & `isLocked` enforced on every session/request, plus Transaction PIN / WebAuthn passkeys for money movement. |
| **API Idempotency** | Best-effort or P2P-only | **Universal Idempotency** — client-supplied `Idempotency-Key` enforced across OnRamp, OffRamp, P2P, and Merchant APIs. |
| **Privacy & Errors** | Raw DB errors or user enumeration | **Zero-Leakage Responses** — uniform auth/lookup responses, rate limiting, PII masking, and redacted structured logs. |

---

## 3. Enterprise & Industry Architectural Requirements

### 3.1 Ledger, Concurrency & Settlement
- **Deadlock-Free Dual Row Locking:** Lock both sender and recipient `balances` rows in **sorted UUID order** (`ORDER BY "userId" ASC FOR UPDATE`) so concurrent `A → B` and `B → A` transfers cannot deadlock.
- **Double-Entry Accounting (`LedgerAccount` + `LedgerEntry`):**
  - Separate system/escrow/fee/user accounts.
  - Every P2P, OnRamp, OffRamp, and Reversal creates balanced debit/credit entries (`SUM(debits) === SUM(credits)`).
- **Transactional Outbox + Queue:** Persist outbound events (bank payouts, merchant webhooks, notifications) inside the same DB transaction via an `outbox_events` table, then dispatch asynchronously with retries and a Dead-Letter Queue (DLQ).
- **Automated Reconciliation:** Daily scheduled worker comparing `Balance.amount` against ledger entry sums and bank settlement reports, alerting on any 1-paisa discrepancy.

### 3.2 Identity, Access & Session Hardening
- **Enforce `tokenVersion` & `isLocked`:** Validate both in `apps/user-app/app/lib/auth.ts` (`authorize`, `jwt`, and `session` callbacks) so password changes, compromises, or admin freezes immediately invalidate active sessions.
- **Step-Up Authentication:** Require a Transaction PIN or WebAuthn passkey challenge before P2P transfers, OffRamp withdrawals, or bank account changes.
- **Distributed Rate Limiting:** Redis-backed (e.g., Upstash) sliding-window limits per IP and phone number on sign-in, sign-up, P2P lookup/transfer, and webhook endpoints.
- **Password Hashing & Key Management:** Upgrade from `bcrypt` (cost 10) to **Argon2id** (or `bcrypt` cost ≥ 12) and manage secrets via KMS / Vault with rotation policies.

### 3.3 Auditability, Encryption & Compliance
- **Tamper-Evident Audit Log (`audit_logs`):** Append-only table (`actorId`, `action`, `resourceType`, `resourceId`, `ip`, `userAgent`, `prevHash`, `hash`) forming a verifiable hash chain.
- **Field-Level Encryption:** Encrypt sensitive PII/bank tokens at rest using envelope encryption (AES-256-GCM).
- **KYC Tiers & Velocity Controls:** Enforce per-transaction, daily, and monthly limits by verification tier (Unverified / Minimal KYC / Full KYC).
- **7-Year Retention & Log Redaction:** Automated PII redaction (phone numbers, tokens, secrets) in all application logs and 7-year immutable retention for financial records.

### 3.4 Observability & Reliability
- **Distributed Tracing:** Propagate `X-Request-ID` / OpenTelemetry trace IDs across `user-app` → `bank-webhook-handler` → PostgreSQL.
- **Alerting & SLOs:** Structured JSON logging + alerts on failed webhooks, DB lock timeouts, elevated 5xx rates, and reconciliation drift.
- **CI Load & Concurrency Gates:** Run the `load-tests/` k6 suite in CI against staging to verify row-locking and webhook idempotency under load.

---

## 4. Enterprise & Industry Feature Roadmap

1. **Merchant Payment Gateway (`apps/merchant-app`)**
   - Activate `Merchant.apiKeyHash` and `Merchant.isActive` for signed server-to-server payment intents.
   - Hosted checkout links, QR/UPI intent flows, and signed merchant webhook delivery with exponential backoff.
   - Merchant settlement dashboard (T+1 / instant payout tracking).
2. **Maker-Checker (Multi-Approval) Workflows**
   - Require 2+ authorized approvers for high-value OffRamps, bulk vendor payouts, or merchant settlements.
3. **Programmable Escrow & Split Payments**
   - Use `Balance.locked` + `RampTransaction` states to hold funds until milestone/delivery confirmation, then atomically release or reverse (`Reversed`).
4. **Real-Time Risk & Fraud Engine**
   - Velocity rules, new-device/new-beneficiary cooling-off caps, and automatic `isLocked = true` circuit breakers on anomalous activity.
5. **Dispute & Chargeback Management**
   - Structured `Reversed` state transitions with reason codes, audit trail, and automated balance hold/clawback.

---

## 5. Phased Implementation Plan

### Phase 1 — Harden Existing Foundations (1–2 Weeks)
- [ ] Enforce `User.isLocked` and `User.tokenVersion` in `apps/user-app/app/lib/auth.ts`.
- [ ] Update `apps/user-app/app/lib/actions/p2pTransfer.ts` to lock both sender and recipient rows in sorted UUID order.
- [ ] Upgrade `apps/bank-webhook-handler/src/index.ts` from static `x-webhook-secret` to HMAC-SHA256 (`timestamp + "." + rawBody`), `crypto.timingSafeEqual`, and a 5-minute replay window.
- [ ] Add Redis-backed rate limiting on `/signin`, `createAccount`, `p2pTransfer`, and `/bankwebhook`.
- [ ] Configure `X-Request-ID` propagation and structured JSON logging with PII redaction.

### Phase 2 — Double-Entry Ledger & Reconciliation (2–3 Weeks)
- [ ] Add `LedgerAccount`, `LedgerEntry`, `OutboxEvent`, and `AuditLog` models to `packages/db/prisma/schema.prisma`.
- [ ] Refactor OnRamp, OffRamp, and P2P flows to write balanced double-entry journal rows atomically.
- [ ] Enforce `Idempotency-Key` across all mutation endpoints.
- [ ] Implement scheduled reconciliation worker (`Balance.amount` vs `LedgerEntry` sum) with alerting.

### Phase 3 — Enterprise & Merchant Ecosystem (3–4 Weeks)
- [ ] Build Merchant API key generation/rotation (`Merchant.apiKeyHash`) and signed merchant webhook dispatcher in `apps/merchant-app`.
- [ ] Add Transaction PIN / WebAuthn passkey step-up verification for transfers and withdrawals.
- [ ] Implement KYC tier limits, cooling-off periods, and maker-checker approval flows.
- [ ] Integrate OpenTelemetry tracing and automated k6 concurrency gates in CI.
