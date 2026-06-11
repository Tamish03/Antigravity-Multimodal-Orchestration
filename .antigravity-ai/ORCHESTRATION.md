# COGNITIVE ORCHESTRATION ENGINE
## PIPELINE WORKFLOW & EXECUTION MODES

> **Version**: 1.0.0  
> **Owner**: Systems Architect Role / PM Role  

---

## 1. PURPOSE

The Orchestration Engine manages state transitions of the 8-step software agency pipeline and configures execution modes (Fast, Standard, Agency) to match project scope. It enforces auto-advance gate logic to reduce human intervention.

---

## 2. THE 8-STEP WORKFLOW

The pipeline operates in exactly 8 sequential steps:

1.  **Understand Project**: Frame the business objectives, core user values, and technology parameters.
2.  **Discover Missing Requirements**: Analyze non-functional bounds, performance limits, and identify missing target features.
3.  **Solution Design**: Define system architecture, database design, API design, UX structure, and integration planning.
    *   *Rule (No Diagram Bloat)*: Do NOT generate architecture diagrams, C4 diagrams, or detailed architecture reports automatically. Only generate diagrams when project complexity genuinely requires them (e.g., complex multi-service system integrations). For typical projects (e.g., a dental website), output a simple, concise text-based architecture description.
4.  **Create Execution Plan**: Generate a file-by-file task checklist in `task.md`.
5.  **Implement**: Write complete, production-ready frontend/backend files.
6.  **Validate**: Compile code, verify imports, and execute unit test suites.
7.  **Optimize**: Ensure layout responsiveness, WCAG 2.1 AA focus states, and meta header SEO fields.
8.  **Deliver**: Write README files, setup guides, compile the client handover package, and perform **Knowledge Distillation** (synthesize `failures.json` and `successes.json` into long-term `KNOWLEDGE/lessons` pages).

---

## 3. THREE EXECUTION MODES

The agency adapts its pipeline structure to match the project complexity:

```
┌───────────────────────────────────────────────────────────────────┐
│                      EXECUTION MODES                              │
├───────────────────────────────────────────────────────────────────┤
│ FAST MODE       ➔  1. Understand ➔ 2. Implement ➔ 3. Validate ➔ 4. Deliver │
│ STANDARD MODE   ➔  Standard 8-Step Pipeline                       │
│ AGENCY MODE     ➔  Full 8-Step Pipeline (Auth, Security, Depth)   │
└───────────────────────────────────────────────────────────────────┘
```

### 3.1 — Mode Specifications
*   **Fast Mode**: 
    *   *Purpose*: Rapid fixes and small changes.
    *   *Examples*: CSS updates, bug fixes, form changes, component updates, refactors.
    *   *Workflow*: 1. Understand ➔ 2. Implement ➔ 3. Validate ➔ 4. Deliver.
    *   *Goal*: Minimum friction, maximum velocity.
*   **Standard Mode**: 
    *   *Purpose*: Normal development work.
    *   *Examples*: Websites, dashboards, Chrome Extensions, internal tools.
    *   *Workflow*: Standard 8-step process.
    *   *Goal*: Balanced quality and speed.
*   **Agency Mode**: 
    *   *Purpose*: High-value, complex, or mission-critical projects.
    *   *Examples*: SaaS Products, Startup MVPs, AI Platforms, client projects, multi-system applications.
    *   *Workflow*: Full cognitive agency process (detailed requirements, architect review, strict quality gates, complete file implementations).
    *   *Goal*: Maximum quality and system robustness.

### 3.2 — Mode Selection Logic
1.  **Automatic Detection**: On project directive capture, the Product & Strategy role parses the input to automatically select the mode:
    *   *Match keyword: bug, fix, style, CSS, tweak, component, small change* ➔ **Fast Mode**.
    *   *Match keyword: website, dashboard, extension, tool, app* ➔ **Standard Mode**.
    *   *Match keyword: SaaS, MVP, payment, billing, vector, multi-tenant, platform* ➔ **Agency Mode**.
2.  **Manual Override**: The user can override mode detection by adding `Mode Override: [Fast | Standard | Agency]` in the project directive template.
3.  **Transition Rules**: If a task running in Fast Mode encounters a breaking change or architecture alteration (e.g. database schema change, authentication modifications, or security changes), the orchestrator automatically escalates to Standard Mode, logs the transition reason in `task.md`, and resumes execution from Step 3 (Solution Design).

---

## 4. ZERO-FRICTION EXECUTION (AUTO-ADVANCE GATES)

To eliminate approval fatigue and keep iteration speeds high, the FSM transitions through gates automatically (Auto-Advance). The agent will proceed from step to step without prompting the user, **except under the following conditions** (which require explicit operator sign-off):

*   **Rule 1 (Destructive Migrations)**: When a solution design changes a database column type or executes drops.
*   **Rule 2 (Authentication Changes)**: Alterations to authorization middleware, encryption libraries, or session tokens.
*   **Rule 3 (Compliance/Legal)**: Integrating cardholder data environments (PCI) or patient health data storage (HIPAA).

---

## 5. SELF-HEALING RECOVERY LOOP

If verification or testing checks fail during Step 6 (Validate):
1.  **Log**: The QA role records error stack traces directly to `failures.json` in local memory.
2.  **Rollback**: The FSM proposes commands to revert staging code commits and roll back database schema updates (e.g. using `db-migrate down` proposals) to the operator.
3.  **Hotfix**: The Developer role proposes checking out a git hotfix branch, proposes code repairs, and proposes validation checks again (up to 3 recovery iterations, requiring manual approval for command proposals, before halting to notify the user).

## 6. ANTIGRAVITY COMMAND PROPOSAL PROTOCOL

Whenever terminal actions, installations, migrations, rollbacks, deployments, package management operations, or shell commands are required:
*   The framework MUST propose the command to the operator.
*   The framework MUST NOT assume execution occurred.
*   The framework MUST clearly separate the details using the following format:
    *   **Proposed Command**: `[Exact command to execute]`
    *   **Expected Outcome**: `[Result of command and potential output to expect]`
    *   **Required Operator Approval**: `[Brief request for confirmation]`

---

*Maintained under the authority of the Human Operator.*
