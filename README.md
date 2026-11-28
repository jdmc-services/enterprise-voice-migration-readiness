# Enterprise Voice Migration Readiness

A synthetic portfolio showing how a large number-porting program can be organized, governed, and evaluated while protecting service continuity.

**Experience boundary:** I have worked on porting more than 20,000 numbers. That is my reported professional experience; this repository does not independently verify it. The fictional 20,000-number case below demonstrates a project-management approach. Its roles, decisions, schedules, prices, and results are illustrative, not records of my employment or client work. It does not establish that I personally performed every activity described.

My focus here is practical: understand what must move, identify dependencies, define accountable owners, control the cutover, and establish evidence before closing a wave.


## Audience & practical value

For infrastructure leaders, architects, project managers, and professionals learning to plan service changes. Explore how inventory, ownership, dependencies, recovery planning, and evidence support a migration decision.

## Suggested portfolio exercise

1. Read the [case overview](docs/CASE.md) and [cutover plan](docs/CUTOVER.md).
2. Select one fictional wave and identify dependencies, an accountable owner, go/no-go criteria, and recovery constraints.
3. Write a recommendation explaining whether the wave should proceed and what evidence is missing.
4. Record peer feedback and your revisions.

**Deliverable:** A fictional readiness decision with assumptions, supporting references, unresolved risks, and a decision log. Identify your contribution separately from source materials. This exercise does not establish production experience.

## Reuse

Review the [MIT License](LICENSE), preserve attribution, and use only fictional, non-sensitive examples.


## Start here

Read [START-HERE.md](START-HERE.md) for a five-minute route through the material. The [case overview](docs/CASE.md), [wave plan](docs/WAVES.md), and [risk register](data/risks.csv) show the core approach. The [benefit model](docs/BENEFITS.md) separates assumptions from outcomes.

| Topic | What it demonstrates |
| --- | --- |
| Service and number inventory | Understanding what must move |
| Avaya/SBC dependencies | Recognizing compatibility requirements |
| Porting sequence and recovery | Planning for continuity |
| Emergency calling and special lines | Identifying critical dependencies |
| Provider comparison | Evaluating options without vendor favoritism |

## Boundaries

All organization, site, number, and commercial examples are synthetic. Number IDs are non-dialable identifiers. No customer records, employer names, account numbers, carrier bills, internal designs, or confidential agreements belong here. No provider endorses this work. Product names identify possible dependencies and do not imply affiliation or certification.

Commercial consulting and referral discussions are independent of employment and nonprofit activities. This portfolio does not establish a reseller appointment, referral agreement, commission entitlement, legal compliance certification, or production deployment readiness. See [engagement boundaries](docs/ENGAGEMENT.md) and [privacy](PRIVACY.md).

The case is a US-oriented planning example. Service availability, emergency calling, portability, contractual obligations, and technical compatibility require confirmation for each real engagement. Public sources are recorded in [SOURCES.md](SOURCES.md).

## Use and verification

The documents can be read directly on GitHub. Locally, run `powershell -NoProfile -File .\scripts\validate-repository.ps1` from the extracted folder, or use `pwsh` with the same arguments. See [VALIDATION.md](VALIDATION.md) for what was actually tested and its limits.

To publish a copy to your GitHub account, use [START-PUBLISH.md](START-PUBLISH.md). Preparation does not publish anything; preview is the default and creation is private unless explicitly requested otherwise.

## Continue Exploring

Part of the [James D. McClain Technology & Learning Lab](https://github.com/jdmc-services): enterprise infrastructure, cybersecurity, responsible AI, and workforce development.

- [GitHub Portfolio & Skill-Validation Guide](https://github.com/jdmc-services/open-technology-learning-lab/blob/main/guides/github-portfolio-guide.md)
- [Professional networking and employment](https://www.linkedin.com/in/jdmcclain/)
- [Commercial advisory: JDMC Services](https://jdmcservices.com)
- [Nonprofit education and mentoring: EmpowerTechPathway](https://empowertechpathway.org)

Commercial and nonprofit activities have separate scopes. Keep inquiries and public examples free of confidential or sensitive information.
