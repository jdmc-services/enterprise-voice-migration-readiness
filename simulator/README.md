# Enterprise voice migration readiness

Serve the repository root over HTTP with `python -m http.server 8000` and open [the simulator](index.html) under /simulator/. Use a current JavaScript browser. Allow 45–60 minutes for all four cases. Refresh to change cases. Only the supplied synthetic records are used. No login, free text, uploads, tracking, persistent state or live service tests are involved.

## Practice

1. As a new analyst, trace dependencies and reconcile the [five waves](../data/waves.csv) with the [inventory](../data/inventory.csv). The standard pilot cannot establish readiness for other services.
2. As an architect, compare scope, evidence quality and service acceptance. Missing, failed, expired or incomplete evidence holds work. A narrower scope requires its own review. Conditional approval covers only documented noncritical obligations.
3. As an incident lead, distinguish activation from verified service. In the partial case, 92 of 96 activated IDs pass, leaving four failed and four pending out of 100. Compare the [runbook](../docs/CUTOVER.md) and [risk register](../data/risks.csv). Escalate emergency failures immediately via authorized incident procedures. Never place real calls for this exercise.
4. As a sponsor, explain the remaining risk and distinguish your responsibility from [customer change authority](../data/raci.csv). Use the [cost assumptions](../data/cost-assumptions.csv) to explain why identifier counts alone cannot establish savings.

Each case fixes its wave. Synthetic developments are independent of the [original dashboard](../docs/DASHBOARD.md). Later evidence is supplied even after a hold so that learners can reconsider the decision. Scores cover architecture (15), inventory (10), evidence (20), initial and revised choices (7 and 8), recovery (15), authority (10), acceptance (10) and communication (5). Critical errors require a review step and override proficiency for that attempt. A new attempt starts from zero.

Download a text memo and CSV register or print the report to PDF. Ask a peer to challenge one decision and compare your revised attempt. The simulator cannot certify proficiency or authorize work. Its simple wave reader expects the supplied unquoted CSV schema. Review teaching assumptions after any case changes. See [validation](VALIDATION.md) and the [repository license](../LICENSE).
