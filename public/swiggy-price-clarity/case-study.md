# Swiggy Price Clarity
## An independent product case study on checkout price transparency

> **Portfolio case study · Consumer technology · Product discovery, definition, execution and measurement**

**Status:** Proposed concept with interactive prototype. This is not an official Swiggy initiative, approved roadmap item, or production feature.

## Executive summary

Food delivery customers can encounter several components between a menu price and the final payable amount: taxes, delivery, packaging, platform fees, and discounts. When these components are hard to understand or appear late, customers may experience price uncertainty at the point of decision.

I explored a focused checkout experience that makes the estimated payable amount easier to understand, explains each charge, and requires customers to review a revised total if an applicable fee changes.

The work includes secondary research, a product requirements proposal, a user flow, low-fidelity wireframes, a Jira backlog, an interactive prototype, an experiment plan, and a phased launch proposal.

**The central product question:** Can making the full payable amount clearer at the cart stage reduce price-related checkout friction without harming business guardrails such as contribution margin or billing accuracy?

## 1. Problem framing

### Initial observation

The first problem explored was decision fatigue during food discovery. While researching the broader food-ordering journey, I narrowed the case study to a more specific and actionable opportunity: price transparency.

### Problem statement

Customers may struggle to understand what they will actually pay for an order when taxes, delivery, packaging, platform fees, and discounts are not presented together in a clear and timely way.

This is a problem hypothesis, not a claim that price transparency is Swiggy's largest checkout issue or that it is the proven cause of abandonment.

### Who might experience this?

Initial segments to investigate:

- Price-conscious students and early-career professionals.
- Customers who compare the total cost across restaurants or platforms.
- Customers ordering from unfamiliar restaurants or using discounts with eligibility conditions.

These are proposed research segments, not validated personas. More research would be required to estimate their size and relative needs.

## 2. Research approach

I used secondary research rather than claiming access to Swiggy customers, internal analytics, or proprietary interviews.

Research inputs considered:
- Public consumer surveys and published studies discussing food delivery pricing, convenience, trust, and platform choice.
- Public app-store feedback and consumer discussions as qualitative signals.
- Competitor experience review as a way to compare how price components are communicated.

### What the research can and cannot tell us

Public research suggests that pricing and the perceived value of food delivery matter to consumers. It helps justify further investigation into price clarity.

It does **not** establish:
- The size of the price-related abandonment problem inside Swiggy.
- Which fee or screen creates the most confusion.
- That a redesigned bill will improve conversion.
- The expected commercial impact of the proposal.

### Sources for further review

- [LocalCircles — Food aggregator survey, January 2026](https://www.localcircles.com/a/press/page/food-aggregator-survey-jan-2026)
- [IJCRT — 2025 study of Gen Z food-delivery preferences in Vadodara](https://ijcrt.org/fulltext.php?paper=IJCRT25A3340)
- [2024 study of online food-delivery consumers in Delhi/NCR](https://isaeindia.org/wp-content/uploads/2024/07/07-Nitin-Kumar.pdf)

These are secondary sources with different samples, methods, and geographies. They should not be treated as representative of all Swiggy users.

## 3. Product opportunity and proposed solution

### Proposed experience

Show a clear, itemised estimate of the payable amount in the cart, with:
- Item subtotal.
- Taxes.
- Delivery fee.
- Packaging charges.
- Platform fee.
- Discounts.
- Final estimated payable total.

If an applicable charge changes after the customer has reviewed the cart:
1. Recalculate the payable amount.
2. Explain what changed and by how much.
3. Show the revised itemised bill.
4. Require the customer to review the revised amount before payment.

### Why this scope?

The cart is the point where item selection and applicable charges can be brought together. Showing a reliable estimated total here supports a meaningful decision before the customer proceeds.

Some charges may depend on address, delivery availability, or discount eligibility. Where a charge cannot yet be calculated reliably, the experience should label it as an estimate rather than implying certainty.

## 4. Scope and prioritisation

### MVP

- Itemised bill in cart.
- Clear discount representation.
- Estimated payable total.
- Recalculation when cart contents or applicable charges change.
- Explicit notification when the payable amount changes.
- Review step before payment after a price change.

### Later opportunities

- Earlier indicative delivery-cost information where it can be calculated reliably.
- More detailed explanations for specific charge types.
- Additional customer controls or preferences, subject to evidence.

### Out of scope

- Guaranteeing the cheapest restaurant or platform.
- Controlling restaurant menu prices.
- Dine-in price comparisons without reliable data.
- AI-based food recommendations.
- Loyalty or subscription changes.
- Automatic ordering.

## 5. Key product decisions and trade-offs

| Decision | Rationale |
|---|---|
| Show the full estimated bill in cart | This is where item selection and most applicable charges can be reviewed together |
| Use server-calculated payable total as source of truth | Avoids frontend and backend calculation drift |
| Explain fee changes and require review | Prevents a customer from unknowingly proceeding with a different amount |
| Defer dine-in price comparisons | Data availability and comparability could make the MVP unreliable |
| Label uncertain values as estimates | Avoids presenting a provisional amount as guaranteed |

## 6. User journey

1. Customer browses restaurants and menus.
2. Customer adds items to the cart.
3. Cart displays the itemised bill and estimated payable total.
4. Customer can inspect each charge and discount.
5. If a charge changes, the system recalculates the bill and explains the difference.
6. Customer reviews the revised total.
7. Customer proceeds to checkout and payment.

If the customer does not accept the revised total, they should be able to edit the cart or leave checkout.

## 7. Interactive prototype

[Open the interactive checkout prototype](./index.html)

The prototype demonstrates:
- An illustrative bill with an initial payable total of ₹520.
- Item quantity controls and recalculation.
- A simulated delivery-fee increase from ₹30 to ₹50.
- A revised payable total of ₹540.
- A notice explaining the change and a review-before-confirmation step.

All restaurant names, menu items, fees, and amounts are illustrative. The prototype does not connect to Swiggy systems, a production API, or a payment gateway.

## 8. Delivery and execution artifacts

### Product definition
- PRD scope: itemised charges, discount transparency, price updates, checkout review, non-goals, dependencies, risks, and open questions.
- User flow and low-fidelity wireframes: menu, cart bill, expanded breakdown, and final checkout review.

### Jira execution
Project: Swiggy Checkout Optimization  
Parent feature: **SCRUM-6 — Display a transparent breakdown of checkout charges**

| Jira item | Workstream |
|---|---|
| SCRUM-7 | Build itemised checkout bill summary UI |
| SCRUM-8 | Develop API for itemised checkout price breakdown |
| SCRUM-9 | Implement checkout price recalculation when charges change |
| SCRUM-10 | QA test checkout bill calculations and price updates |

SCRUM-11 was identified as a duplicate QA task and labelled to avoid using it. The Jira work items are proposed implementation tasks, not evidence that production engineering work has been completed.

## 9. Measurement and experimentation

### Hypothesis

If customers can understand the itemised charges and estimated payable amount earlier in the cart journey, fewer customers will abandon checkout specifically after discovering or misunderstanding additional charges.

### Experiment proposal

- Control: existing price presentation.
- Treatment: itemised charges, discount explanation, estimated payable total in cart, and a review step if the payable amount changes.
- Randomisation: persistent user-level assignment.
- Initial allocation: 50/50 after QA and analytics validation.

### Primary metric

Proposed primary metric: price-related checkout abandonment rate.

This requires a reliable price-friction signal. A generic cart exit must not automatically be attributed to price confusion. If reliable attribution is unavailable, use overall cart-to-order conversion as a broader outcome and avoid claiming all abandonment is price-driven.

### Supporting and guardrail metrics

Supporting: cart-to-checkout progression, checkout completion, time to order, bill-breakdown views, cart edits after total review, discount success.

Guardrails: average order value, contribution margin per order, cancellation/refund rate, payment failure, billing-related support contacts, calculation errors, latency, and crashes.

The experiment plan, event definitions, analysis approach, and decision framework are documented in [the measurement and experiment plan](./experiment-plan.md).

## 10. Launch proposal

1. Validate fee rules, calculation ownership, API contract, UI states, and analytics instrumentation.
2. Complete calculation, regression, stale-price, failure, and accessibility QA.
3. Run a controlled experiment with pre-agreed sample size and guardrails.
4. Expand gradually only if the results support the hypothesis and billing trust remains healthy.
5. Maintain rollback triggers and monitor billing accuracy, support contacts, cancellations, payment success, and contribution margin.

See the [launch and operational readiness plan](./launch-plan.md).

## 11. Risks and open questions

| Risk / unknown | How to address it |
|---|---|
| Some fees cannot be calculated before address selection | Define which values are estimates and when they become final |
| A changed total may surprise customers | Explain the exact fee change and require review |
| More detail may increase cognitive load | Keep a concise summary with expandable line items |
| UI and API totals may diverge | Use server-side calculation and automated reconciliation tests |
| Price-related abandonment may be hard to identify | Instrument explicit friction signals; do not infer user intent from exits |
| Improved conversion may affect margin | Include contribution margin and order mix as guardrails |

## 12. What I learned / what I would validate next

The most important product decision is not simply where to place a bill breakdown. It is how to communicate certainty: distinguish estimated from final charges, make changes understandable, and ensure the customer remains in control when the payable amount changes.

Before treating this as a validated opportunity, I would seek access to:
- Real cart and checkout funnel data.
- Billing-related support contacts and refund reasons.
- Customer usability sessions focused on price comprehension.
- Fee calculation rules and the points at which each charge becomes final.

## Evidence and integrity note

This is an independent portfolio case study informed by public secondary research and product reasoning. No Swiggy internal data, proprietary customer interviews, measured experiment results, production deployment, or company approval are claimed. The feature, requirements, Jira backlog, experiment, and launch approach are proposals.
