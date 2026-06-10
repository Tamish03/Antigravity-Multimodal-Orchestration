# ▲ AAOS-INIT

**Initialize the Autonomous Agentic Operating System in any project.**

> Scaffold the 7 core specification files of Project Olympus V1.0 into your project directory with a single command.

---

## Quick Start

```bash
# Initialize AAOS in the current directory
npx aaos-init

# Or specify a target directory
npx aaos-init ./my-project

# With verbose output (shows file sizes)
npx aaos-init --verbose
```

That's it. Your project now has a `.antigravity-ai/` directory with the complete AAOS specification.

---

## What Gets Installed

The command creates a `.antigravity-ai/` directory containing **7 core specification files** (~32KB total):

| File | Type | Description |
|------|------|-------------|
| `SYSTEM_PROMPT.md` | ⚖️ Master Core | Master bootstrap instructions instantiating the 4 core developer roles. |
| `ACTIVATION_PROMPT.md` | ⚖️ Master Core | Activation sequence and project directive template. |
| `CONSTITUTION.md` | ⚖️ Master Core | Enforces code-first rule, accessibility (WCAG), SEO, and security gates. |
| `ORCHESTRATION.md` | 🎯 Execution | Governs the 8-step pipeline and the three execution modes (Fast, Standard, Agency). |
| `MEMORY.md` | 🎯 Execution | Governs local JSON workspace memory, token optimizations, and lazy loading. |
| `WORKSPACE_CONSISTENCY.md` | 🎯 Execution | Validates import paths, database-to-API interface contracts, and type consistency. |
| `KNOWLEDGE.md` | 🎯 Execution | Governs the advisory Karpathy-style LLM Knowledge Layer and wiki operational guidelines. |

Plus **4 local JSON memory files** under `.antigravity-ai/MEMORY/`:
*   `tasks.json`: Active task status, current step, and checklists.
*   `decisions.json`: Architectural decisions log (ADRs).
*   `failures.json`: Compiler/test failure logs.
*   `successes.json`: Validated code patterns and components.

Plus **2 knowledge seed files and 6 subdirectories** under `.antigravity-ai/KNOWLEDGE/`:
*   `index.md`: The master catalog indexing concepts, decisions, patterns, lessons, research, and sources.
*   `log.md`: Chronological log tracking knowledge initialization and updates.
*   `concepts/`, `decisions/`, `patterns/`, `lessons/`, `research/`, `sources/` (each tracked with `.gitkeep`).


---

## Commands

```bash
npx aaos-init              # Initialize in current directory
npx aaos-init ./path       # Initialize in specific directory
npx aaos-init --help       # Show help
npx aaos-init --list       # List all 7 AAOS files
npx aaos-init --check      # Check if already initialized
npx aaos-init --force      # Overwrite existing installation
npx aaos-init --verbose    # Show file sizes during install
```

---

## How to Use After Installation

### 1. Open in Antigravity IDE
Open the project folder in Antigravity IDE.

### 2. Start a Conversation
Begin a new conversation and paste the activation prompt:

```
You are now operating as the AAOS — Autonomous Agentic Operating System (Project Olympus V1.0).

CRITICAL FIRST STEP: Read ALL files in the .antigravity-ai/ directory of this project.
These files define your complete operating system. You MUST load and internalize them
before doing ANYTHING else.

Start by reading these files in this exact order:
1. .antigravity-ai/SYSTEM_PROMPT.md
2. .antigravity-ai/ACTIVATION_PROMPT.md
3. .antigravity-ai/CONSTITUTION.md
4. .antigravity-ai/ORCHESTRATION.md
5. .antigravity-ai/MEMORY.md
6. .antigravity-ai/WORKSPACE_CONSISTENCY.md
7. .antigravity-ai/KNOWLEDGE.md

CONFIRM YOU HAVE LOADED THE AAOS by responding with:
- "AAOS COGNITIVE AGENCY V1.0 ONLINE"
- A brief summary of the 3 execution modes (Fast, Standard, Agency)
- The text "Awaiting project directive."
```

### 3. Describe Your Project
After the AAOS confirms activation, describe what you want to build using the template in `ACTIVATION_PROMPT.md`. The system will automatically run using the appropriate execution mode and progress through the workflow steps.

---

## What is AAOS?

The **Autonomous Agentic Operating System** (Project Olympus V1.0) is a cognitive software delivery framework designed for Antigravity IDE:

- **4 Core Cognitive Roles**: Product & Strategy, Systems Architect, Developer, Quality Assurance.
- **8-Step Pipeline**: Understand, Requirements, Solution Design, Task Plan, Implement, Validate, Optimize, Deliver.
- **3 Execution Modes**: Fast (rapid updates), Standard (regular features), Agency (complex systems).
- **Git-friendly Local Memory**: Pure JSON storage tracking tasks, decisions, successes, and failures without complex semantic database graphs.
- **Strict Code-First Mandate**: Complete drop-in implementations without stubs or placeholders.

Built for use with **Antigravity IDE**.

---

## Requirements

- Node.js ≥ 16
- Any operating system (Windows, macOS, Linux)

---

## License

MIT — Project Olympus V1.0
