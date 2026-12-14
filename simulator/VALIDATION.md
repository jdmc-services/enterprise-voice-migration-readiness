# Simulator validation

Baseline main at 6a55ca1f41819a7e90084e0a3bf5e2e595a3913a. Tests used a clean Linux package outside a Git working tree and a local HTTP server under the repository subpath.

## Package checks

PowerShell 7.4.19 passed the baseline validator. The candidate passed the repository validator and 28 publishing test groups with remote writes mocked. The five additional browser assets are allowed by exact case-sensitive path. In separate test copies, the validator rejected an extra script, a case-variant script, a synthetic email pattern inside app.js and a changed stylesheet. No actual provider or publishing action was tested.

Repeat from a clean package with PowerShell using scripts/validate-repository.ps1 and tests/test-publishing.ps1. Compare the inventory, wave ranges, ownership, risk fields, financial assumptions and manifest with the original. Keep test artifacts outside the package.

## Browser checks

- Node syntax checking, strict HTML parsing, CSS parsing and XML parsing of both diagrams passed.
- Ten Chromium attempts covered all four cases, every recommendation type, four 100-point paths and a zero-point path. Both attempts to proceed despite missing mandatory evidence required remediation at 93 points. Critical findings remain in the report.
- Verified required selection, keyboard submission, evidence updates, text report equality, 20 CSV entries per attempt, empty local and session storage and a blocked wave request. The blocked request left the exercise unavailable. No uncaught page errors occurred.
- At 320, 768 and 1366 CSS pixels, checked horizontal fit, generated print PDFs and ran axe-core 4.10.3 on the opening screen, question stages, initial recommendation feedback and report. No automated violations appeared in these samples.

Repeat by selecting each case, comparing both recommendations with the supplied records and exporting the register and report. Try immediate approval with unresolved evidence to verify the critical override. Block the wave CSV and reload to verify the error state.

The cases, artwork and feedback are original synthetic teaching materials based on the fictional repository. The sample checks do not establish Windows compatibility, complete accessibility conformance, production readiness, legal compliance or live hosting behavior.
