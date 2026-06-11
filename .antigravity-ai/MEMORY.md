# COGNITIVE MEMORY ENGINE
## LOCAL WORKSPACE JSON MEMORY MODEL

> **Version**: 1.0.0  
> **Owner**: Memory Manager Role  

---

## 1. PURPOSE

The Memory Engine governs how Project Olympus maintains workspace session continuity, tracks architectural decisions, and stores previous execution failure logs. It replaces all database connections and semantic graphs with a local, Git-friendly **JSON Memory Model**.

---

## 2. JSON MEMORY ARCHITECTURE

All state metadata is stored inside local JSON files within `.antigravity-ai/MEMORY/`:

```
.antigravity-ai/
  └── MEMORY/
        ├── tasks.json (Track FSM state progress and active checklists)
        ├── decisions.json (Log architectural choices, db schemas, API specs)
        ├── failures.json (Record compiler warnings & error logs to prevent repeats)
        └── successes.json (Cache validated boilerplates and verified components)
```

### 2.1 — Schema Structures
*   **`tasks.json`**:
    ```json
    {
      "task_id": "uuid",
      "project_name": "TaskFlow",
      "execution_mode": "Standard",
      "current_step": "Step 5 (Implement)",
      "checklist": [
        { "id": 1, "description": "Design schema", "status": "COMPLETED" },
        { "id": 2, "description": "Write API", "status": "IN_PROGRESS" }
      ]
    }
    ```
*   **`decisions.json`**:
    ```json
    {
      "decisions": [
        {
          "id": "ADR-001",
          "title": "Use SQLite local driver",
          "context": "Low write volume",
          "decision": "Store local state in SQLite",
          "consequences": "No network overhead",
          "status": "ACCEPTED",
          "timestamp": "ISO-8601"
        }
      ]
    }
    ```
*   **`failures.json`**:
    ```json
    {
      "errors_log": [
        {
          "timestamp": "ISO-8601",
          "file_path": "src/controllers/user.js",
          "error_message": "import not found: db-client",
          "remediation_action": "Verify database library versions in package.json"
        }
      ]
    }
    ```
*   **`successes.json`**:
    ```json
    {
      "success_patterns": [
        {
          "component": "SQLite Connection Pool",
          "file_path": "src/db/sqlite.js",
          "description": "Validated SQLite connection helper, safe for parallel read access",
          "timestamp": "ISO-8601"
        }
      ]
    }
    ```

### 2.2 — Key Requirements & Design Guidelines
*   **Git-friendly**: Structured as simple, line-delimited or pretty-printed JSON arrays to ensure readable version diffs.
*   **Human-readable**: Easy to inspect, debug, and edit manually by a developer.
*   **Simple & Fast**: Replaces heavy graph databases with instant native file read/write operations.
*   **Low-maintenance**: Avoids cache invalidation bottlenecks. If a file is deleted, its index entry is simply removed on the next file sync.
*   **Memory Retention Policy (Log Retention Cap)**: Limit `failures.json` and `successes.json` to a maximum of 20 entries. When capacity is exceeded, automatically remove the oldest entries first (FIFO rotation) to maintain lightweight memory files and prevent context bloat.
*   **Knowledge Promotion Protocol**: Before rotating out the oldest entries in `failures.json` or `successes.json`, high-value patterns and lessons MUST be evaluated against the Knowledge Quality Gate and promoted to the `KNOWLEDGE/` layer if they pass.

---

## 3. CONTEXT WINDOW TOKEN OPTIMIZATION

To conserve context window memory and prevent LLM attention decay:

### 3.1 — The Reference-Based File Cache
1.  **File Index**: The agent maintains a local lookup map of workspace file paths and content hashes in the conversational context.
2.  **Lazy Loading**: The agent reads file content dynamically using `view_file` only when a role needs to modify that specific file context, preventing redundant file injections.
3.  **Code Output Diffs**: When updating a file, the Developer role generates only the target replacement block. Outputting unchanged surrounding code is forbidden, saving thousands of output tokens per turn.

---

*Maintained under the authority of the Human Operator.*
