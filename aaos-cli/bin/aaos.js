#!/usr/bin/env node

/**
 * AAOS-INIT CLI
 * 
 * Scaffolds the .antigravity-ai/ directory into any project folder.
 * 
 * Usage:
 *   npx aaos-init          → Initialize in current directory
 *   npx aaos-init ./myapp  → Initialize in ./myapp
 *   aaos init              → If installed globally
 *   aaos init ./myapp      → If installed globally, target specific dir
 */

const fs = require('fs');
const path = require('path');

// ─── ANSI Colors ───────────────────────────────────────────────────────────
const BOLD = '\x1b[1m';
const DIM = '\x1b[2m';
const RESET = '\x1b[0m';
const GREEN = '\x1b[32m';
const CYAN = '\x1b[36m';
const YELLOW = '\x1b[33m';
const RED = '\x1b[31m';
const MAGENTA = '\x1b[35m';
const WHITE = '\x1b[97m';
const BG_BLUE = '\x1b[44m';

// ─── Banner ────────────────────────────────────────────────────────────────
function printBanner() {
  console.log('');
  console.log(`${CYAN}${BOLD}  ╔═══════════════════════════════════════════════════════════╗${RESET}`);
  console.log(`${CYAN}${BOLD}  ║                                                           ║${RESET}`);
  console.log(`${CYAN}${BOLD}  ║   ${WHITE}${BG_BLUE} ▲ AAOS — Autonomous Agentic Operating System ${RESET}${CYAN}${BOLD}        ║${RESET}`);
  console.log(`${CYAN}${BOLD}  ║                                                           ║${RESET}`);
  console.log(`${CYAN}${BOLD}  ║   ${RESET}${DIM}Project Olympus • Antigravity IDE${RESET}${CYAN}${BOLD}                      ║${RESET}`);
  console.log(`${CYAN}${BOLD}  ║   ${RESET}${DIM}4 Roles • 8-Step Pipeline • 7 Core Files${RESET}${CYAN}${BOLD}               ║${RESET}`);
  console.log(`${CYAN}${BOLD}  ║                                                           ║${RESET}`);
  console.log(`${CYAN}${BOLD}  ╚═══════════════════════════════════════════════════════════╝${RESET}`);
  console.log('');
}

// ─── File Registry ─────────────────────────────────────────────────────────
// The 7 Core AAOS specification files for Cognitive Agency V1.0
const AAOS_FILES = {
  // Phase 1 — Master Core Directives
  'SYSTEM_PROMPT.md': 'phase1',
  'ACTIVATION_PROMPT.md': 'phase1',
  'CONSTITUTION.md': 'phase1',

  // Phase 2 — Execution & Workspace Integrity
  'ORCHESTRATION.md': 'phase2',
  'MEMORY.md': 'phase2',
  'WORKSPACE_CONSISTENCY.md': 'phase2',
  'KNOWLEDGE.md': 'phase2',
};

const PHASE_LABELS = {
  phase1: '⚖️  Master Core Directives',
  phase2: '🎯 Execution & Workspace Integrity',
};

// ─── Help ──────────────────────────────────────────────────────────────────
function printHelp() {
  printBanner();
  console.log(`${BOLD}Usage:${RESET}`);
  console.log(`  ${CYAN}npx aaos-init${RESET}              Initialize AAOS in current directory`);
  console.log(`  ${CYAN}npx aaos-init ./myapp${RESET}      Initialize AAOS in ./myapp`);
  console.log(`  ${CYAN}npx aaos-init --help${RESET}       Show this help message`);
  console.log(`  ${CYAN}npx aaos-init --list${RESET}       List all AAOS files`);
  console.log(`  ${CYAN}npx aaos-init --check${RESET}      Check if AAOS is already initialized`);
  console.log('');
  console.log(`${BOLD}Options:${RESET}`);
  console.log(`  ${YELLOW}--force${RESET}     Overwrite existing .antigravity-ai directory`);
  console.log(`  ${YELLOW}--verbose${RESET}   Show detailed output for each file`);
  console.log('');
}

// ─── List Files ────────────────────────────────────────────────────────────
function listFiles() {
  printBanner();
  console.log(`${BOLD}AAOS contains ${Object.keys(AAOS_FILES).length} specification files:${RESET}\n`);

  let currentPhase = '';
  for (const [file, phase] of Object.entries(AAOS_FILES)) {
    if (phase !== currentPhase) {
      currentPhase = phase;
      console.log(`\n  ${BOLD}${PHASE_LABELS[phase]}${RESET}`);
    }
    console.log(`    ${DIM}├─${RESET} ${file}`);
  }
  console.log('');
}

// ─── Main Init ─────────────────────────────────────────────────────────────
function init(targetDir, options = {}) {
  printBanner();

  const absTarget = path.resolve(targetDir);
  const aaosDir = path.join(absTarget, '.antigravity-ai');

  // Check if target directory exists
  if (!fs.existsSync(absTarget)) {
    console.log(`${YELLOW}📁 Creating directory: ${absTarget}${RESET}`);
    fs.mkdirSync(absTarget, { recursive: true });
  }

  // Check if .antigravity-ai already exists
  if (fs.existsSync(aaosDir)) {
    if (!options.force) {
      console.log(`${RED}${BOLD}  ✖ Error:${RESET} ${RED}.antigravity-ai/ already exists in ${absTarget}${RESET}`);
      console.log(`${DIM}  Use --force to overwrite${RESET}`);
      console.log('');
      process.exit(1);
    }
    console.log(`${YELLOW}  ⚠ Overwriting existing .antigravity-ai/${RESET}\n`);
  }

  // Find the template directory
  // Look relative to this script's location (inside the aaos-cli package)
  const templateDir = path.join(__dirname, '..', 'templates', '.antigravity-ai');

  if (!fs.existsSync(templateDir)) {
    console.log(`${RED}${BOLD}  ✖ Error:${RESET} ${RED}Template files not found at: ${templateDir}${RESET}`);
    console.log(`${DIM}  Expected .antigravity-ai template files in the templates/ directory${RESET}`);
    console.log('');
    process.exit(1);
  }

  // Create .antigravity-ai directory
  if (!fs.existsSync(aaosDir)) {
    fs.mkdirSync(aaosDir, { recursive: true });
  }

  // Copy all files
  console.log(`${BOLD}  Initializing AAOS in: ${CYAN}${absTarget}${RESET}\n`);

  let currentPhase = '';
  let copiedCount = 0;
  let errorCount = 0;

  for (const [file, phase] of Object.entries(AAOS_FILES)) {
    // Print phase header
    if (phase !== currentPhase) {
      currentPhase = phase;
      console.log(`  ${BOLD}${PHASE_LABELS[phase]}${RESET}`);
    }

    const srcFile = path.join(templateDir, file);
    const destFile = path.join(aaosDir, file);

    try {
      if (!fs.existsSync(srcFile)) {
        console.log(`    ${RED}✖${RESET} ${file} ${DIM}(template not found)${RESET}`);
        errorCount++;
        continue;
      }

      fs.copyFileSync(srcFile, destFile);
      const stats = fs.statSync(destFile);
      const sizeKB = (stats.size / 1024).toFixed(1);

      if (options.verbose) {
        console.log(`    ${GREEN}✔${RESET} ${file} ${DIM}(${sizeKB} KB)${RESET}`);
      } else {
        console.log(`    ${GREEN}✔${RESET} ${file}`);
      }
      copiedCount++;
    } catch (err) {
      console.log(`    ${RED}✖${RESET} ${file} ${DIM}(${err.message})${RESET}`);
      errorCount++;
    }
  }

  // Also create the MEMORY directory and files
  const memoryDir = path.join(aaosDir, 'MEMORY');
  console.log(`\n  ${BOLD}📂 Local JSON Memory System${RESET}`);
  
  try {
    if (!fs.existsSync(memoryDir)) {
      fs.mkdirSync(memoryDir, { recursive: true });
    }

    const memoryFiles = {
      'tasks.json': JSON.stringify({
        task_id: "",
        project_name: "",
        execution_mode: "Standard",
        current_step: "Step 1 (Understand Project)",
        checklist: []
      }, null, 2),
      'decisions.json': JSON.stringify({ decisions: [] }, null, 2),
      'failures.json': JSON.stringify({ errors_log: [] }, null, 2),
      'successes.json': JSON.stringify({ success_patterns: [] }, null, 2),
    };

    for (const [filename, content] of Object.entries(memoryFiles)) {
      const filePath = path.join(memoryDir, filename);
      if (!fs.existsSync(filePath) || options.force) {
        fs.writeFileSync(filePath, content, 'utf-8');
        console.log(`    ${GREEN}✔${RESET} .antigravity-ai/MEMORY/${filename} (initialized)`);
      } else {
        console.log(`    ${GREEN}✔${RESET} .antigravity-ai/MEMORY/${filename} (exists)`);
      }
    }
  } catch (err) {
    console.log(`    ${RED}✖${RESET} Memory initialization failed: ${err.message}`);
    errorCount++;
  }

  // Also create the KNOWLEDGE directory and files
  const knowledgeDir = path.join(aaosDir, 'KNOWLEDGE');
  console.log(`\n  ${BOLD}🧠 Karpathy-style LLM Knowledge Layer${RESET}`);
  
  try {
    if (!fs.existsSync(knowledgeDir)) {
      fs.mkdirSync(knowledgeDir, { recursive: true });
    }

    // Subdirectories to create with .gitkeep
    const subdirs = ['concepts', 'decisions', 'patterns', 'lessons', 'research', 'sources'];
    for (const subdir of subdirs) {
      const subDirPath = path.join(knowledgeDir, subdir);
      if (!fs.existsSync(subDirPath)) {
        fs.mkdirSync(subDirPath, { recursive: true });
      }
      const gitkeepPath = path.join(subDirPath, '.gitkeep');
      if (!fs.existsSync(gitkeepPath) || options.force) {
        fs.writeFileSync(gitkeepPath, '', 'utf-8');
      }
    }

    const indexContent = `# KNOWLEDGE INDEX

> Last updated: 2026-06-10

---

## Concepts

| Page | Summary |
|------|---------|
| *(No entries yet)* | Knowledge compounds as projects are completed |

## Decisions

| Page | Summary |
|------|---------|
| *(No entries yet)* | Long-term architecture decisions and rationale |

## Patterns

| Page | Summary |
|------|---------|
| *(No entries yet)* | Reusable implementation patterns and templates |

## Lessons

| Page | Summary |
|------|---------|
| *(No entries yet)* | Distilled learnings and cognitive retrospectives |

## Research

| Page | Summary |
|------|---------|
| *(No entries yet)* | Deep research findings and domain analysis |

## Sources

| Page | Summary |
|------|---------|
| *(No entries yet)* | Reference bibliography and external citations |
`;

    const logContent = `# KNOWLEDGE LOG

> Append-only chronological timeline of knowledge events.

---

## 2026-06-10

- [INIT] Knowledge layer initialized — Karpathy-style LLM Wiki for Project Olympus V1.0
`;

    const knowledgeFiles = {
      'index.md': indexContent,
      'log.md': logContent,
    };

    for (const [filename, content] of Object.entries(knowledgeFiles)) {
      const filePath = path.join(knowledgeDir, filename);
      if (!fs.existsSync(filePath) || options.force) {
        fs.writeFileSync(filePath, content, 'utf-8');
        console.log(`    ${GREEN}✔${RESET} .antigravity-ai/KNOWLEDGE/${filename} (initialized)`);
      } else {
        console.log(`    ${GREEN}✔${RESET} .antigravity-ai/KNOWLEDGE/${filename} (exists)`);
      }
    }
  } catch (err) {
    console.log(`    ${RED}✖${RESET} Knowledge initialization failed: ${err.message}`);
    errorCount++;
  }

  // Summary
  console.log('');
  console.log(`${CYAN}${BOLD}  ═══════════════════════════════════════════════════════${RESET}`);
  console.log(`${GREEN}${BOLD}  ✔ AAOS Initialized Successfully!${RESET}`);
  console.log(`${CYAN}${BOLD}  ═══════════════════════════════════════════════════════${RESET}`);
  console.log('');
  console.log(`  ${BOLD}Files copied:${RESET}     ${GREEN}${copiedCount}${RESET} / ${Object.keys(AAOS_FILES).length}`);
  if (errorCount > 0) {
    console.log(`  ${BOLD}Errors:${RESET}           ${RED}${errorCount}${RESET}`);
  }
  console.log(`  ${BOLD}Memory files:${RESET}     ${GREEN}4 JSON logs${RESET}`);
  console.log(`  ${BOLD}Knowledge files:${RESET}  ${GREEN}2 seed files, 6 subdirectories${RESET}`);
  console.log(`  ${BOLD}Location:${RESET}         ${CYAN}${aaosDir}${RESET}`);
  console.log('');
  console.log(`  ${BOLD}Next steps:${RESET}`);
  console.log(`  ${DIM}1.${RESET} Open this project in ${CYAN}Antigravity IDE${RESET}`);
  console.log(`  ${DIM}2.${RESET} Start a new conversation`);
  console.log(`  ${DIM}3.${RESET} Paste the activation prompt from ${CYAN}.antigravity-ai/SYSTEM_PROMPT.md${RESET}`);
  console.log(`  ${DIM}4.${RESET} Describe your project — the AAOS will handle the rest`);
  console.log('');
}

// ─── Check ─────────────────────────────────────────────────────────────────
function check(targetDir) {
  printBanner();
  const absTarget = path.resolve(targetDir);
  const aaosDir = path.join(absTarget, '.antigravity-ai');

  if (!fs.existsSync(aaosDir)) {
    console.log(`  ${RED}✖ AAOS is NOT initialized in ${absTarget}${RESET}`);
    console.log(`  ${DIM}Run: npx aaos-init${RESET}`);
    console.log('');
    return;
  }

  console.log(`  ${GREEN}✔ AAOS is initialized in ${absTarget}${RESET}\n`);

  let found = 0;
  let missing = 0;

  for (const file of Object.keys(AAOS_FILES)) {
    const filePath = path.join(aaosDir, file);
    if (fs.existsSync(filePath)) {
      found++;
    } else {
      console.log(`  ${RED}✖ Missing: ${file}${RESET}`);
      missing++;
    }
  }

  console.log(`\n  ${BOLD}Found:${RESET}   ${GREEN}${found}${RESET} / ${Object.keys(AAOS_FILES).length}`);
  if (missing > 0) {
    console.log(`  ${BOLD}Missing:${RESET} ${RED}${missing}${RESET}`);
    console.log(`\n  ${DIM}Run: npx aaos-init --force${RESET}`);
  } else {
    console.log(`  ${GREEN}${BOLD}All files present ✔${RESET}`);
  }
  console.log('');
}

// ─── CLI Argument Parsing ──────────────────────────────────────────────────
function main() {
  const args = process.argv.slice(2);

  // Parse flags
  const flags = args.filter(a => a.startsWith('--'));
  const positional = args.filter(a => !a.startsWith('--') && a !== 'init');

  const showHelp = flags.includes('--help') || flags.includes('-h');
  const showList = flags.includes('--list');
  const showCheck = flags.includes('--check');
  const force = flags.includes('--force');
  const verbose = flags.includes('--verbose');

  if (showHelp) {
    printHelp();
    return;
  }

  if (showList) {
    listFiles();
    return;
  }

  // Target directory: first positional arg, or current directory
  const targetDir = positional.length > 0 ? positional[0] : '.';

  if (showCheck) {
    check(targetDir);
    return;
  }

  // Default action: init
  init(targetDir, { force, verbose });
}

main();
