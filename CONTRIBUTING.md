# Contributing

Use synthetic examples and public primary references only. Do not submit real customer or employer material, personally identifying records, credentials or provider-confidential terms. Explain which assumptions changed and update dependent counts, formulas and documents together.

Run [validation](scripts/validate-repository.ps1) and [publisher tests](tests/test-publishing.ps1). When intentionally changing package contents, regenerate [the manifest](scripts/update-manifest.ps1) and review the entire preview. A manifest is an integrity check, not a signed provenance certificate.

The repository validation workflow runs the validator and publishing tests on pushes and pull requests. For local checks in a normal checkout, run the same scripts in PowerShell. Git metadata is excluded; all package files, including the workflow, remain subject to integrity and content checks. The publication helper still requires a clean extracted package. A failing check is a signal to investigate, not a reason to bypass validation.

Keep vendor positioning neutral. Cite product/release-specific evidence where relevant. Distinguish proposed methods, fictional assumptions, and observed results. Do not convert a planning example into a compliance or delivery claim.
