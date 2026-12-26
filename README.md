# 📞 Enterprise Voice Migration Readiness

**Plan the migration. Protect service continuity. Verify the outcome.**

In this [fictional case](docs/CASE.md), a team plans to move **15,000 direct inward dialing (DID) numbers** across 15 sites from time-division multiplexing (TDM) circuits to Session Initiation Protocol (SIP) trunks.

Explore how to organize an enterprise voice migration, identify
dependencies, assign accountability, and make evidence-based
go/no-go decisions.

Built for technology leaders, architects, practitioners, educators,
and students developing practical infrastructure skills.

> 🧪 **Educational portfolio:** Case records, organizations, locations,
> schedules, commercial figures, and modeled results are fictional.
> This repository demonstrates planning methods—not a production
> deployment or verified client outcome.

**[Migration Readiness Decision Simulator](simulator/index.html)**

Practice four fictional migration decisions, from pilot approval to service retirement.
On GitHub, follow the [local setup instructions](simulator/README.md) to run the simulator in your browser.

---

## Review in two minutes

- [Executive and technical reading routes](START-HERE.md) — scope, business
  assumptions, dependencies, readiness and recovery.
- [Repository validation workflow](.github/workflows/validate-repository.yml) —
  automated integrity, sensitive-pattern, link, data and publishing regression checks.
  See the [GitHub Actions run history](https://github.com/jdmc-services/enterprise-voice-migration-readiness/actions).
- Successful hosted CI (December 26, 2026) — [clean commit](https://github.com/jdmc-services/enterprise-voice-migration-readiness/commit/019fc0b30000cf08c2d8b9174766e945ffae485c) —
  validator passed and **32/32 regression test groups passed**, with remote publishing writes mocked.
- Expected negative CI (December 26, 2026) — [temporary test commit](https://github.com/jdmc-services/enterprise-voice-migration-readiness/commit/ba48fd200f9da331a31db188790b06c9ff174463) —
  a deliberately broken link on an isolated temporary branch was rejected; the branch
  was deleted without merging.

These recorded checks validate the repository package and test logic, not a real
voice network, service migration, provider interoperability or client outcome.

---

## ⚡ Try It: Is This Migration Wave Ready?

**Time:** 5–10 minutes  
**Prerequisites:** None  
**Your output:** A short go/no-go recommendation

### The Fictional Scenario

A fictional organization plans to migrate 100 telephone numbers
to a replacement voice service this weekend.

The team reports:

- Number inventory and service owners are confirmed.
- Transfer authorization is complete.
- Representative inbound and outbound calls passed testing.
- Support staff and provider contacts are available.
- The change window is approved.
- A recovery procedure is documented.

However, the team has **not tested whether calls reach the designated
backup destination when the primary route fails**.

The project sponsor asks:

> “Normal calls work. Can we proceed and test failover afterward?”

This exercise excludes emergency calling and other life-safety services.

### Your Task

Write four short answers:

1. **Decision:** Proceed, proceed with conditions, or defer?
2. **Impact:** What could happen if the untested dependency fails?
3. **Evidence:** What must be verified before the decision is accepted?
4. **Authority:** Who recommends the decision, and who may authorize it?

An approved change window does not establish technical readiness.

### What Done Looks Like

Your recommendation:

- Connects the missing test to a specific service risk.
- Identifies responsible engineering and service-owner roles.
- Describes expected test results and retained evidence.
- Explains whether recovery is feasible within the change window.
- Identifies the required acceptance or risk-acceptance authority.

“Test failover” is not enough. Explain what should happen,
how it will be observed, and what would stop the migration.

<details>
<summary>🔎 Compare your reasoning with an example recommendation</summary>

### Example: Defer Until the Required Dependency Is Validated

**Recommendation:** Defer this wave unless the required failover test
is completed and accepted before the go/no-go deadline.

**Reason:** Normal-call tests do not establish continuity when the
primary route fails. The backup destination may be unreachable,
incorrectly configured, or unable to handle the traffic.

**Required evidence:**

- An authorized test procedure with expected results.
- Confirmation that the backup destination receives representative calls.
- Observations of routing, caller identity, audio, and required features.
- Confirmation of how normal routing is restored.
- Recorded defects, corrections, retest results, and acceptance.
- Confirmation that recovery remains feasible after number transfer.

Returning numbers to the previous provider must not be assumed immediate.

**Ownership:** The responsible voice engineer coordinates validation
with the provider and affected service owner. The designated change
and risk authorities make the final decision under organizational policy.

**Possible alternative:** A conditional decision may be defensible if
the organization establishes that this dependency is not mandatory
for the wave, validates an acceptable temporary alternative, and obtains
authorized acceptance of the residual risk.

Schedule pressure alone is not evidence that the risk is acceptable.

</details>

### Continue Learning

Review the [Dependency Checklist](docs/DEPENDENCIES.md) and
[Cutover Plan](docs/CUTOVER.md), then complete the extended exercise below.

---

## 🎯 What You Will Learn

Explore how technical planning and operational governance work together
during an enterprise communications migration.

- **Discover the environment:** Connect numbers, services, locations,
  devices, and accountable owners.
- **Understand dependencies:** Examine voice platforms, session border
  controllers, networks, contact centers, and specialty services.
- **Plan the transition:** Organize migration waves, testing, approvals,
  escalation, and recovery.
- **Make defensible decisions:** Explain readiness using evidence,
  assumptions, and unresolved risks.
- **Verify completion:** Distinguish installation and reported progress
  from accepted service operation.

The emphasis is on architecture judgment, service resilience,
delivery discipline, and clear technical communication.

---

## 🗺️ Explore the Full Case

Begin with [START-HERE.md](START-HERE.md) for a guided introduction.

| Step | Resource | Purpose |
|---|---|---|
| **1. Understand the scenario** | [Case Overview](docs/CASE.md) | Review the fictional scope, constraints, and objectives |
| **2. Examine dependencies** | [Dependency Checklist](docs/DEPENDENCIES.md) | Identify prerequisites and required evidence |
| **3. Review sequencing** | [Wave Plan](docs/WAVES.md) | Explore how services are grouped and scheduled |
| **4. Evaluate risk** | [Risk Register](data/risks.csv) | Review risks, ownership, and proposed responses |
| **5. Assess execution** | [Cutover Plan](docs/CUTOVER.md) | Examine readiness, testing, escalation, and recovery |
| **6. Question the benefits** | [Benefit Model](docs/BENEFITS.md) | Separate assumptions and modeled value from verified outcomes |

---

## 🏗️ Capabilities Demonstrated

| Area | What the portfolio demonstrates |
|---|---|
| **Service inventory** | Organizing services and identifying ownership before migration |
| **Voice platform & SBC dependencies** | Recognizing version, configuration, and interoperability requirements |
| **Migration planning** | Defining waves, prerequisites, decision points, and recovery constraints |
| **Critical-service continuity** | Identifying emergency-calling and specialty-line dependencies |
| **Provider evaluation** | Comparing options using explicit requirements and evidence |
| **Delivery governance** | Connecting tasks, risks, decisions, and acceptance responsibilities |
| **Technical communication** | Explaining recommendations to technical and nontechnical audiences |

These artifacts demonstrate a planning method.
They do not establish verified implementation performance
or production readiness.

---

## 👥 Who This Is For

- **Technology leaders:** Evaluate scope, investment priorities,
  accountability, and operational risk.
- **Architects and practitioners:** Examine dependencies, compatibility,
  testing, and recovery requirements.
- **Project and service managers:** Connect delivery milestones with
  support ownership and acceptance.
- **Educators and learners:** Practice analysis, document decisions,
  and develop evidence of reasoning.

---

## 🧩 Extended Portfolio Exercise

### Assignment

Prepare a readiness recommendation for one fictional migration wave
from the full case.

### Why It Matters

A migration decision affects service continuity, support teams,
users, and recovery options. A schedule alone does not establish readiness.

### Your Tasks

1. Read the [Case Overview](docs/CASE.md) and
   [Cutover Plan](docs/CUTOVER.md).
2. Select one fictional migration wave.
3. Identify its dependencies, accountable owner, and acceptance authority.
4. Define go/no-go criteria, required evidence, and recovery constraints.
5. Recommend whether to proceed, defer, or proceed with stated conditions.
6. Obtain peer feedback and document your revisions.

### Rules

- Use fictional, non-sensitive information only.
- Distinguish facts, assumptions, and unanswered questions.
- Separate proposed tests from tests actually performed.
- Reference source materials and identify your contribution.
- Disclose relevant tools and AI assistance.
- Do not represent the exercise as employment or production experience.

### What Done Looks Like

Submit a short readiness brief containing:

- Scope and affected services.
- Dependencies and ownership.
- Required tests and available evidence.
- Open risks and missing information.
- Go/no-go recommendation and rationale.
- Recovery constraints.
- Decision log and response to peer feedback.

> 💡 **Portfolio value:** Demonstrate how you reached a decision,
> not simply that you completed a template.

---

## 🧭 Practice with the inventory

Use the [wave plan](data/waves.csv) to check how many DIDs remain after
the 100-number pilot. Then compare the pilot with the [site inventory](data/inventory.csv).
Which service categories still need their first test before Wave 2?

<details>
<summary>Check your reasoning</summary>

14,900 DIDs remain across four waves. The pilot covers only standard numbers
at the first site. Ask for separate evidence for contact-center routing,
emergency location handling, and special-purpose devices before approving
those services.

</details>

---

## 🔐 Privacy & Responsible Use

All organization, site, number, and commercial examples are synthetic.
Number IDs are non-dialable identifiers.

Do not add:

- Confidential employer or client information.
- Real telephone inventories or location records.
- Patient, student, customer, or personnel records.
- Credentials, tokens, private keys, or account numbers.
- Carrier bills, internal designs, or configuration exports.
- Confidential contracts, recordings, or operational metrics.

Keep real implementation information in authorized private systems.

See [PRIVACY.md](PRIVACY.md) and
[Engagement Boundaries](docs/ENGAGEMENT.md) for additional guidance.

---

## ⚠️ Technical & Operational Boundaries

This is a US-oriented planning example.

For any real implementation, confirm:

- Service availability and number portability.
- Applicable emergency-calling requirements.
- Contractual responsibilities and transfer authorization.
- Product versions, licensing, and technical compatibility.
- Security controls, testing procedures, and support ownership.
- Recovery options and provider-specific restoration constraints.

Product or provider references, where present, identify technical
context or public sources. They do not imply affiliation, endorsement,
certification, or a commercial relationship.

**Never place uncoordinated test calls to an emergency center.**
Real emergency-service validation requires an authorized,
coordinated procedure.

This repository does not authorize production testing or certify
legal compliance, interoperability, or deployment readiness.

Public references are recorded in [SOURCES.md](SOURCES.md).

---

## 🛠️ Repository Validation

The documentation can be read directly on GitHub.

Review [VALIDATION.md](VALIDATION.md) for the historical local validation record
(October 11, 2026; 28 original publishing test groups), and the December 26, 2026
hosted CI results linked above for the later 32-group suite. The dated original
record is retained; these are distinct verification runs.

The validation script is available at
[scripts/validate-repository.ps1](scripts/validate-repository.ps1).

The GitHub Actions repository validation workflow is configured to run the validator
and publishing tests on pushes and pull requests. A normal checkout is supported;
root Git metadata is excluded from package validation. The workflow has read-only
repository permissions and no publication step.

When files covered by the integrity manifest change,
review those changes and update the manifest before expecting
the default integrity check to pass.

A successful repository check applies only to the conditions
implemented by that check. It does not validate a real voice environment,
guarantee privacy, or establish migration readiness.

---

## ♻️ Reuse & Publishing

Review the [MIT License](LICENSE) and preserve required notices
and attribution. Third-party materials remain subject to their own terms.

Use fictional, non-sensitive examples in public learning contributions.

For publishing instructions, see [START-PUBLISH.md](START-PUBLISH.md).

Review the instructions, target destination, visibility,
and configuration before executing commands.
Preparation and validation are separate from publication.

---

## 🌐 Continue Learning & Connect

Part of the
[James D. McClain Technology & Learning Lab](https://github.com/jdmc-services):
enterprise infrastructure, communications, cybersecurity, practical AI,
and workforce development.

- 📚 [Open Technology Learning Lab](https://github.com/jdmc-services/open-technology-learning-lab)
- 🧰 [GitHub Portfolio & Skill-Validation Guide](https://github.com/jdmc-services/open-technology-learning-lab/blob/main/guides/github-portfolio-guide.md)
- 🤝 [Connect on LinkedIn](https://www.linkedin.com/in/jdmcclain/)

For professional opportunities, technical workshops, mentoring,
or educational collaboration, connect through LinkedIn.

**Keep public contributions and inquiries free of confidential
or sensitive information.**
