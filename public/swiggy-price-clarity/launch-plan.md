# Swiggy Price Clarity — Launch & Operational Readiness Plan

**Artifact type:** Proposed launch plan for an independent portfolio case study  
**Status:** Planning proposal; no production release has occurred.

## 1. Release approach

### Phase 0 — Internal validation
- Confirm the canonical source of truth for subtotal, taxes, delivery, packaging, platform fee, discounts, and payable total.
- Validate fee and discount eligibility rules with relevant business owners.
- Complete API contract, UI, accessibility, and calculation QA.
- Validate analytics events and experiment assignment.
- Test failure, timeout, stale-price, and retry scenarios.

**Exit criteria:** No unresolved critical/high-severity billing defects; totals reconcile across API and UI; all required events pass validation.

### Phase 1 — Controlled experiment
- Enable the treatment for a small, randomised eligible cohort.
- Keep the control experience unchanged.
- Monitor billing accuracy, payment failures, customer support contacts, cancellations, and technical health daily.
- Pause or roll back if a pre-agreed guardrail threshold is breached.

**Exit criteria:** Instrumentation remains reliable, no critical billing issue is detected, and the experiment reaches its pre-calculated sample requirement.

### Phase 2 — Gradual expansion
- Expand exposure in controlled steps only if experiment results meet the pre-agreed decision criteria.
- Re-check key cohorts and platform-specific results.
- Maintain a rollback path and compare production metrics with the experiment readout.

### Phase 3 — General availability
- Roll out broadly after product, engineering, analytics, finance, and operations sign-off.
- Continue monitoring billing-related support contacts, price changes, refunds, payment success, and contribution margin.

## 2. Ownership model

| Workstream | Proposed accountable function |
|---|---|
| Product scope, prioritisation, launch decision | Product Manager |
| API contract, pricing calculation, reliability | Backend Engineering |
| Bill presentation, states, accessibility | Frontend Engineering |
| Calculation, regression, edge-case coverage | QA |
| Event definitions, experiment analysis | Product/Data Analytics |
| Fee rules, margin guardrails | Finance / Commercial |
| Billing issue handling and customer communication | Customer Support / Operations |

This is a proposed responsibility split, not a representation of Swiggy's actual team structure.

## 3. Key dependencies

1. A trusted source for all applicable charges and discount eligibility.
2. Agreement on when fees become final and when they may change.
3. Backend API contract returning line items and the authoritative payable total.
4. Frontend support for loading, error, updated-price, and review-required states.
5. Analytics event instrumentation and persistent experiment assignment.
6. Finance agreement on contribution-margin guardrails.
7. Customer support guidance for explaining changed charges.

## 4. Rollback triggers

Pause the treatment and investigate if any of the following occurs:
- Incorrect payable totals or mismatched line items.
- Users can pay without reviewing a changed payable amount.
- Material increase in payment failures, cancellations, refunds, or billing complaints beyond pre-agreed thresholds.
- Significant contribution-margin deterioration.
- Severe performance, crash, or checkout-latency regression.
- Experiment assignment or event logging becomes unreliable enough to invalidate analysis.

Exact numerical thresholds must be set from historical baselines and business risk tolerance before launch.

## 5. Operational monitoring

| Area | Monitoring signal |
|---|---|
| Billing correctness | API/UI total mismatch, calculation failures |
| Customer trust | Billing complaints, refund/cancellation reason |
| Funnel health | Cart-to-checkout, checkout completion, payment success |
| Business health | AOV, contribution margin per order |
| Technical health | API errors, latency, app crashes |
| Change handling | Changed-total notice shown, review completed, payment blocked until review |

## 6. Open decisions before implementation

- Which charges can be estimated before address selection, and which require a confirmed address?
- At what point is each charge considered final?
- How should the product explain a change caused by address, delivery availability, or discount eligibility?
- What is the authoritative rounding and tax calculation policy?
- Which user action counts as acknowledgement of a revised bill?
- What support process handles a customer dispute about an updated amount?

## 7. Launch recommendation

Do not launch broadly based only on a visually complete prototype. First validate calculation correctness and event instrumentation, then run a controlled experiment with agreed guardrails. Roll out gradually only if the results support the hypothesis and billing trust remains healthy.

## 8. Evidence boundary

This plan is a proposed operating model for a portfolio case study. It does not describe an actual Swiggy launch, internal owners, production thresholds, or measured outcomes.
