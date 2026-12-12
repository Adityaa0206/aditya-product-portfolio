# Swiggy Price Clarity — Measurement & Experiment Plan

**Artifact type:** Independent product case-study proposal  
**Status:** Proposed experiment design; not run  
**Evidence boundary:** No Swiggy internal analytics, production data, or company approval is available. Baselines and impact are intentionally not fabricated.

## 1. Product hypothesis

If customers can understand the itemised charges and estimated payable amount earlier in the cart journey, then fewer customers will abandon checkout specifically after discovering or misunderstanding additional charges.

This is a hypothesis to test, not an established causal finding.

## 2. Experiment objective

Evaluate whether an itemised, clearly explained price breakdown improves customers' understanding of the payable amount and reduces price-related checkout friction without harming business guardrails.

## 3. Experiment design

| Element | Proposal |
|---|---|
| Control | Existing checkout price presentation |
| Treatment | Itemised charges, discount explanation, estimated payable total in cart, and a clear update/review step if applicable charges change |
| Eligible users | Users who add at least one item and reach the cart |
| Randomisation | User-level, persistent assignment to avoid switching experiences |
| Allocation | Begin with a 50/50 split after instrumentation and QA |
| Platform | Start on one platform (e.g. Android); expand only after checking platform-specific behaviour |
| Duration | Run until the pre-calculated sample size is reached and at least one full weekly cycle is represented; do not stop early because of a favourable interim result |

The exact duration and sample size must be calculated from the observed baseline, minimum detectable effect, statistical power, significance threshold, and expected eligible traffic.

## 4. Metrics

### Primary metric

**Price-related checkout abandonment rate**

Proposed definition:

- Denominator: eligible cart sessions that view the cart.
- Numerator: eligible cart sessions that exit before successful order placement and record a defined price-friction signal, such as exiting after a charge/total update or selecting a price-related feedback reason.

This metric requires careful instrumentation. A generic cart exit must not automatically be labelled price-related. If a reliable price-friction signal cannot be captured, use overall cart-to-order conversion as a broader secondary outcome and do not claim that all abandonment is price-driven.

### Secondary metrics

1. Cart-to-checkout progression rate.
2. Checkout completion rate.
3. Time from cart view to order placement.
4. Percentage of users expanding/viewing the bill breakdown.
5. Frequency of price changes after the first cart review.
6. Rate of users returning to edit the cart after viewing the total.
7. Discount application success rate.

### Guardrail metrics

- Average order value (AOV).
- Contribution margin per order.
- Cancellation and refund rate.
- Payment failure rate.
- Customer support contacts related to billing or unexpected charges.
- Delivery-fee and tax calculation error rate.
- Checkout latency and app crash rate.

A conversion improvement should not be accepted if it is accompanied by material deterioration in margin, billing accuracy, cancellations, or customer trust.

## 5. Event instrumentation proposal

| Event | When it fires | Useful properties |
|---|---|---|
| `cart_viewed` | Cart is displayed | session_id, user_cohort, experiment_variant, item_count |
| `bill_breakdown_viewed` | Itemised breakdown is visible/expanded | subtotal, charge_types_present, discount_amount, payable_amount |
| `payable_total_updated` | Payable amount changes | previous_total, new_total, change_reason, changed_charge |
| `price_change_notice_shown` | User is shown a changed amount | old_total, new_total, reason |
| `updated_total_reviewed` | User acknowledges/reviews revised bill | revised_total, time_since_notice |
| `checkout_started` | User proceeds to checkout | payable_amount, experiment_variant |
| `order_placed` | Order placement succeeds | order_value, payable_amount, experiment_variant |
| `cart_exited` | Cart session ends without checkout | last_seen_step, time_in_cart, exit_reason_if_known |

**Instrumentation rules**

- Use a consistent session/user identifier and persistent experiment assignment.
- Record currency and monetary values in a consistent minor-unit representation where possible.
- Do not log payment credentials or unnecessary personal information.
- Ensure each event has a clear trigger and is not double-counted on re-render.
- Validate event ordering and missing-event rates before reading experiment results.

## 6. Analysis plan

1. Validate randomisation balance across key pre-experiment cohorts.
2. Check event completeness, duplicate events, and unexpected differences in logging between variants.
3. Compare the pre-defined primary metric between treatment and control.
4. Report absolute and relative differences with confidence intervals.
5. Review secondary metrics to understand the mechanism, not to cherry-pick a win.
6. Evaluate guardrails overall and for important cohorts such as new vs returning users and low vs high order value.
7. Check novelty effects and platform differences before recommending a broad rollout.

Do not claim causality from a before/after comparison alone. The randomised control group is the intended basis for causal interpretation.

## 7. Decision framework

- **Ship/expand gradually:** Primary metric improves by a pre-agreed meaningful amount, uncertainty is acceptable, and no guardrail breaches occur.
- **Iterate:** Breakdown engagement improves but checkout outcomes do not; investigate placement, comprehension, or whether users see the information early enough.
- **Do not roll out:** No meaningful improvement, unreliable instrumentation, or unacceptable deterioration in margin, billing accuracy, cancellations, or payment success.
- **Inconclusive:** Sample size is insufficient or confidence intervals are too wide. Extend only if the pre-defined analysis plan permits it.

The minimum meaningful effect and guardrail thresholds must be agreed with product, analytics, finance, and operations before launch. They are not invented in this proposal.

## 8. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Users mistake an estimate for a guaranteed final price | Label estimates clearly and refresh when fees change |
| Breakdown increases cognitive load | Use a concise summary with expandable detail |
| Charges change after review | Explain the exact change and require review before payment |
| Incorrect tax/fee calculation | Server-side calculation, automated tests, reconciliation and monitoring |
| Experiment affects margin | Monitor contribution margin and order mix as guardrails |
| Misleading abandonment attribution | Use explicit price-friction signals; do not infer intent from every exit |

## 9. Pre-launch checklist

- [ ] Product and finance agree on charge definitions and calculation ownership.
- [ ] Backend is the source of truth for payable total.
- [ ] Frontend renders the server-calculated total and line items consistently.
- [ ] Changed totals are clearly explained and require customer review.
- [ ] QA covers discounts, quantity changes, fee changes, rounding, stale totals, and API failures.
- [ ] Analytics validates event definitions and event delivery.
- [ ] Experiment assignment is persistent and mutually exclusive.
- [ ] Baselines, minimum detectable effect, sample size, and guardrail thresholds are documented.
- [ ] Support and operations teams have an escalation path for billing issues.

## 10. What this proposal does not claim

- No experiment has been run.
- No conversion uplift, abandonment reduction, revenue impact, or customer satisfaction improvement has been measured.
- No baseline values are available.
- This is an independent portfolio proposal based on secondary research and product reasoning, not Swiggy's internal roadmap or an approved feature specification.
