# Product Requirements Document — Price Clarity

**Product:** Independent Swiggy checkout concept  
**Version:** 0.2 · Research-informed proposal  
**Status:** Draft for product review; not approved for implementation  
**Owner:** Portfolio case-study author  
**Evidence:** Public secondary research and product reasoning only. No Swiggy internal analytics or proprietary interviews.

## 1. Background

A food-delivery order's payable amount can include item subtotal, taxes, delivery fee, packaging charges, platform fee, and discounts. Customers need to understand the total before they commit to checkout.

This proposal explores whether presenting an itemised estimate in the cart, and clearly handling any later price change, can reduce price uncertainty.

## 2. Problem statement

Customers may not understand the full payable amount early enough to make an informed ordering decision when applicable charges and discounts are not presented together or change without a clear explanation.

This is a hypothesis to validate. The scale of the issue and its impact on checkout conversion are unknown without internal funnel and customer evidence.

## 3. Goals

- Make each applicable charge and discount understandable in the cart.
- Show a clear estimated payable total before checkout.
- Keep the displayed total consistent with the authoritative pricing calculation.
- Explain a changed payable amount and require customer review before payment.
- Instrument the journey so the impact can be evaluated.

## 4. Non-goals

- Guarantee the lowest price across restaurants or platforms.
- Control restaurant menu prices.
- Show dine-in comparisons in the MVP.
- Build AI recommendations, loyalty, subscriptions, or automatic ordering.
- Promise a conversion uplift before an experiment is run.

## 5. Target users and needs

Initial research cohorts to investigate:
- Price-conscious customers.
- Customers comparing restaurants or platforms.
- Customers using discounts with eligibility conditions.

These are hypotheses, not validated personas.

**User need:** When I review my cart, I want to understand every component of the payable amount so I can decide whether to proceed without unexpected charges.

## 6. Proposed user story

As a food-delivery customer, I want to see an itemised estimate of my payable amount in the cart and be notified if it changes, so that I can make an informed decision before payment.

## 7. Functional requirements

### FR-01 — Itemised bill

The cart must display applicable line items separately:
- Item subtotal.
- Taxes.
- Delivery fee.
- Packaging charges.
- Platform fee.
- Discount(s).
- Final payable amount.

Only applicable charges should be displayed. The bill must not invent or duplicate a charge.

### FR-02 — Discount transparency

The bill must show the discount amount applied to the order. If a discount is not eligible or is removed, the updated bill must reflect that change.

### FR-03 — Authoritative payable total

The backend pricing response must provide the line items and the authoritative payable total. The frontend must render the returned payable total rather than independently calculating a competing total.

### FR-04 — Recalculation

The payable amount must be recalculated when relevant inputs change, including cart quantity, item removal, address-dependent fees, delivery availability, or discount eligibility.

### FR-05 — Changed-price notification and review

If an applicable charge changes after the customer has reviewed the bill:
- Recalculate the payable amount.
- Show the previous and revised amounts where appropriate.
- Identify the charge that changed and the amount of the change.
- Require the customer to review the revised bill before payment.
- Do not silently submit payment using a different payable amount.

### FR-06 — Estimate clarity

If a charge cannot yet be determined reliably, label the amount as an estimate and explain when it will be finalised. Do not represent an unknown charge as a guaranteed amount.

## 8. Acceptance criteria

1. Given a cart with applicable charges, when the bill is displayed, then each applicable charge and discount is itemised.
2. Given a cart with valid pricing inputs, when the bill is displayed, then the payable total equals the sum of applicable charges minus applicable discounts, using the agreed rounding policy.
3. Given a valid pricing response, when the frontend renders the bill, then the displayed payable total matches the authoritative backend total.
4. Given a user changes item quantity or removes an item, when pricing is refreshed, then affected line items and the payable total update.
5. Given a discount becomes ineligible, when pricing is refreshed, then the discount is removed and the payable total is updated with an explanation.
6. Given the delivery fee increases from ₹30 to ₹50 after a customer has reviewed a ₹520 bill, when the updated pricing is returned, then the system shows the ₹20 change and revised ₹540 total.
7. Given the payable total has changed after review, when the customer attempts to proceed, then the customer must review the updated amount before payment.
8. Given the pricing service fails or returns incomplete data, when the cart is displayed, then the system must not show a misleading or stale total as if it were current; it should present a recoverable error state.
9. Given a charge is not applicable, when the bill is rendered, then that charge is not displayed as a positive amount.
10. Given amounts include fractional currency values, when totals are calculated, then the agreed currency rounding rules are applied consistently by the authoritative pricing service.

## 9. Illustrative pricing example

| Component | Amount |
|---|---:|
| Item subtotal | ₹500 |
| Taxes | ₹25 |
| Delivery fee | ₹30 |
| Packaging charges | ₹10 |
| Platform fee | ₹5 |
| Discount | −₹50 |
| **Payable total** | **₹520** |

If the delivery fee changes from ₹30 to ₹50, the revised total becomes **₹540**. These values are illustrative test data, not Swiggy's actual pricing.

## 10. UX and system states

- Default cart: itemised bill and estimated payable total.
- Expanded details: explanation of charge components and discount.
- Price updated: changed line item, previous/revised total, and review-required state.
- Loading: clear indication that current pricing is being refreshed.
- Error: explain that current pricing could not be confirmed; allow retry and prevent stale total from being treated as current.
- Empty cart: no bill or checkout action.
- Payment handoff: pass the authoritative payable amount from the latest reviewed pricing state.

## 11. Non-functional requirements

- **Correctness:** monetary values and totals must follow one agreed calculation and rounding policy.
- **Consistency:** API and UI line items and payable total must reconcile.
- **Reliability:** failures must not silently fall back to a misleading stale total.
- **Performance:** price refresh should not make cart review feel unresponsive; latency targets must be set from product and engineering baselines.
- **Accessibility:** charge labels, change notices, and review actions must be perceivable and operable with assistive technologies.
- **Privacy:** analytics should avoid collecting payment credentials or unnecessary personal data.

## 12. Metrics

**Primary proposal:** Price-related checkout abandonment rate, only if a reliable price-friction signal can be instrumented.

**Supporting metrics:** cart-to-checkout progression, checkout completion, time to order, bill breakdown views, cart edits after total review, discount success.

**Guardrails:** AOV, contribution margin per order, cancellation/refund rate, payment failure, billing-related support contacts, calculation errors, latency, and crashes.

Definitions, event properties, experiment design, and decision criteria are in [the experiment plan](./experiment-plan.md).

## 13. Dependencies

- Confirmed business rules for each charge and discount.
- Backend pricing API and authoritative total.
- Agreement on when estimates become final.
- Frontend loading, error, and review-required states.
- QA coverage for pricing and stale-state edge cases.
- Analytics instrumentation and experiment assignment.
- Finance and operations agreement on guardrails and escalation.

## 14. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Fee changes after cart review | Explain exact change and require review |
| UI/backend total mismatch | Backend is source of truth; reconcile line items and total |
| Unclear estimate vs final charge | Label provisional amounts and explain finalisation point |
| Added detail increases cognitive load | Concise summary with expandable details |
| No reliable evidence of price-related exit | Instrument explicit price-friction signals and avoid unsupported attribution |

## 15. Open questions

- Which fees can be estimated before address selection?
- At what point is each fee final?
- What is the agreed tax and rounding policy?
- How are discount eligibility changes communicated?
- Which exact user action records review of a revised bill?
- What should happen if pricing changes again between review and payment authorisation?

## 16. Release and validation approach

1. Validate charge definitions and calculation ownership.
2. Build and QA API and UI states.
3. Validate analytics events and experiment assignment.
4. Run a controlled experiment with pre-calculated sample size and agreed guardrails.
5. Expand gradually only if results support the hypothesis and no material guardrail breaches occur.

See the [launch plan](./launch-plan.md).

## 17. Evidence boundary

This PRD is an independent, research-informed proposal. It does not represent Swiggy's internal requirements, data, roadmap, engineering implementation, or approved feature. No user research interviews, experiment results, or business impact are claimed.
