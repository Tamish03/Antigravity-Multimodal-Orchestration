# COGNITIVE KNOWLEDGE ENGINE
## KARPATHY-STYLE LLM KNOWLEDGE LAYER

> **Version**: 1.0.0  
> **Owner**: Systems Architect Role  

---

## 1. PURPOSE

The Knowledge Engine governs how Project Olympus accumulates, organizes, and retrieves long-term engineering knowledge across projects. It complements the Memory Engine (operational state) with a persistent learning layer inspired by Andrej Karpathy's LLM Wiki pattern.

**MEMORY** answers: *"What is happening right now?"*  
**KNOWLEDGE** answers: *"What have we learned over time?"*

MEMORY remains the source of truth for execution.  
KNOWLEDGE becomes the source of truth for accumulated wisdom.

---

## 2. KNOWLEDGE ARCHITECTURE

All knowledge is stored as markdown files within `.antigravity-ai/KNOWLEDGE/`:

```
.antigravity-ai/
  └── KNOWLEDGE/
        ├── index.md          Master catalog of all knowledge pages
        ├── log.md            Append-only chronological timeline
        ├── concepts/         Reusable engineering concepts
        ├── decisions/        Long-term architecture decision records
        ├── patterns/         Reusable implementation patterns
        ├── lessons/          Distilled learnings from projects
        ├── research/         Deep research findings
        └── sources/          Reference bibliography
```

### 2.1 — Design Constraints

*   **Filesystem-based**: No databases, vector stores, or external services.
*   **Markdown-based**: Human-readable, machine-parseable, Git-friendly.
*   **Zero cost**: Uses only the existing LLM session context. No external API calls.
*   **Lazy-loaded**: Only `index.md` is scanned for relevance. Specific pages are loaded on-demand via `view_file`.
*   **Append-friendly**: `log.md` is append-only. Pages are created or updated, never bulk-rewritten.

---

## 3. DIRECTORY SPECIFICATIONS

### 3.1 — `index.md` (Master Catalog)

The entry point for all knowledge retrieval. Contains:

*   Page links organized by category
*   One-line summaries per page
*   Cross-references between related pages

**Usage**: The agent scans `index.md` during the Knowledge Loop to find relevant prior knowledge. If a match is found, the specific page is loaded.

### 3.2 — `log.md` (Chronological Timeline)

Append-only record of knowledge events:

*   New page created
*   Existing page updated
*   Pattern discovered
*   Lesson captured
*   Research ingested

**Format**:
```markdown
## YYYY-MM-DD

- [CONCEPT] Created `authentication.md` — OAuth2 + JWT patterns
- [PATTERN] Created `error-handling.md` — Centralized error boundary
- [LESSON] Created `2026-06-10-auth-lessons.md` — Session timeout edge cases
```

### 3.3 — `concepts/` (Engineering Concepts)

Reusable knowledge about engineering domains. Each page covers one concept.

**Page Template**:
```markdown
# [Concept Name]

## Definition
[What this concept is]

## Context
[When and why this concept matters]

## Key Points
- [Point 1]
- [Point 2]

## Examples
[Concrete examples from past projects]

## Related Concepts
- [[related-concept-1]]
- [[related-concept-2]]

## References
- [Source 1](url)
```

**Examples**: `authentication.md`, `database-schema.md`, `api-design.md`, `rate-limiting.md`, `agent-memory.md`

### 3.4 — `decisions/` (Architecture Decision Records)

Permanent record of significant architectural choices that should persist across projects.

**Page Template**:
```markdown
# ADR-NNN: [Decision Title]

## Status
[ACCEPTED | SUPERSEDED | DEPRECATED]

## Context
[What prompted this decision]

## Decision
[What was decided and why]

## Consequences
[Trade-offs, implications, follow-up actions]

## Date
[YYYY-MM-DD]
```

**Examples**: `ADR-001-authentication.md`, `ADR-002-database-choice.md`

### 3.5 — `patterns/` (Implementation Patterns)

Reusable, copy-paste-ready implementation patterns discovered across projects.

**Page Template**:
```markdown
# [Pattern Name]

## Problem
[What recurring problem this pattern solves]

## Solution
[The pattern, with code examples]

## When to Use
[Applicability conditions]

## When NOT to Use
[Anti-patterns and exceptions]

## Code Example
```[language]
[Complete, production-ready code snippet]
```
```

**Examples**: `error-handling.md`, `jwt-auth-pattern.md`, `repository-pattern.md`

### 3.6 — `lessons/` (Distilled Learnings)

Knowledge distilled from `failures.json` and `successes.json`. Prevents repeating mistakes.

**Page Template**:
```markdown
# Lessons — [Date or Topic]

## What Happened
[Brief description of the situation]

## What Went Wrong / Right
[Root cause analysis or success factors]

## What We Learned
- [Learning 1]
- [Learning 2]

## Applied To
- [[related-pattern]]
- [[related-concept]]
```

**Examples**: `2026-06-10-auth-lessons.md`, `2026-06-15-ui-lessons.md`

### 3.7 — `research/` (Deep Research)

Longer-form research findings that accumulate over time.

**Page Template**:
```markdown
# [Research Topic]

## Summary
[2-3 sentence overview]

## Key Findings
- [Finding 1]
- [Finding 2]

## Implications for Projects
[How this research affects future work]

## Sources
- [Source 1](url)
```

**Examples**: `llm-orchestration.md`, `rag-architectures.md`, `browser-automation.md`

### 3.8 — `sources/` (Reference Bibliography)

Raw references to external material. Knowledge is derived from these sources.

**Page Template**:
```markdown
# [Source Title]

- **Type**: [paper | article | repository | book | dataset]
- **URL**: [url]
- **Date**: [YYYY-MM-DD]
- **Summary**: [1-2 sentence summary]
- **Derived Knowledge**: [[concept-page]] | [[research-page]]
```

---

## 4. KNOWLEDGE LIFECYCLE

### 4.1 — Creation

Knowledge pages are created when:

1. A reusable concept is encountered during project work
2. An architectural decision is made that should persist beyond the current project
3. A pattern emerges that could be reused
4. A failure or success yields a generalizable lesson
5. Research is conducted that has lasting value
6. A useful external source is referenced

### 4.2 — Retrieval (Active Knowledge Loop)

Before starting **Solution Design**, the framework MUST:

1. Scan `KNOWLEDGE/index.md` for entries related to the current task
2. Load relevant concept, pattern, or lesson pages via `view_file`
3. Apply prior knowledge to the current design
4. Skip if no relevant knowledge exists (advisory, not blocking)

### 4.2.1 — Knowledge Quality Gate

Before promoting anything into `KNOWLEDGE/`, the framework MUST verify:
1. **Is this reusable?** (If it's too niche, discard).
2. **Is this project-specific?** (If yes, it stays in Memory, not Knowledge).
3. **Is this still valid?** (Ensure it doesn't contradict recent framework versions).
4. **Does it duplicate existing knowledge?** (If yes, update the existing page instead of creating a new one).

Failure to verify leads to knowledge bloat instead of knowledge compounding.

### 4.3 — Update

When existing knowledge is refined or corrected:

1. Update the specific page in-place
2. Append an entry to `log.md` recording the update
3. Update `index.md` if the summary changed

### 4.4 — Pruning

Knowledge pages should remain lean:

*   **Concept pages**: Max ~200 lines. Split into sub-concepts if growing beyond.
*   **Pattern pages**: Max ~150 lines. One pattern per page.
*   **Lesson pages**: Max ~100 lines. Distill, don't dump.
*   **Research pages**: Max ~300 lines. Summarize, link to sources for depth.

---

## 5. WIKI-LINKING CONVENTION

Pages reference each other using double-bracket wiki-links:

```markdown
See [[authentication]] for the concept.
Apply the [[jwt-auth-pattern]] for implementation.
Learned from [[2026-06-10-auth-lessons]].
```

These are human-readable cross-references. The agent resolves them by searching `KNOWLEDGE/index.md` or scanning the relevant subdirectory.

---

## 6. TOKEN EFFICIENCY RULES

*   **Never bulk-read KNOWLEDGE/**: Only scan `index.md` (small file) during the Knowledge Loop.
*   **Lazy-load specific pages**: Load a concept or pattern page only when it is directly relevant to the current task.
*   **Summaries in index.md**: Keep one-line summaries in the index so the agent can determine relevance without opening every page.
*   **No redundant storage**: Do not duplicate information between MEMORY and KNOWLEDGE. MEMORY stores operational state. KNOWLEDGE stores generalized learnings.

---

*Maintained under the authority of the Human Operator.*
