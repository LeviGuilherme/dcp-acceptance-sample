---
plan_id: notes_cli_json_output_for_list
project: notes-cli
title: JSON output for list
kind: feature
version: v0.2.0
status: completed
author: null
created_at: '2026-12-15T14:17:49'
updated_at: '2026-12-15T14:18:11'
session_id: null
tags: []
supersedes: null
superseded_by: null
parent_plan_id: null
backlog_items:
- FEAT-001
milestones:
- name: JSON output with tests
  done: true
  done_at: '2026-12-15'
  by: null
- name: README
  done: true
  done_at: '2026-12-15'
  by: null
status_log:
- at: '2026-12-15T14:17:49'
  by: null
  status: draft
  note: Plan created
- at: '2026-12-15T14:18:00'
  by: null
  status: active
  note: Plan updated
- at: '2026-12-15T14:18:11'
  by: null
  note: Milestone 'JSON output with tests' completed
- at: '2026-12-15T14:18:11'
  by: null
  note: Milestone 'README' completed
- at: '2026-12-15T14:18:11'
  by: null
  status: completed
  note: All milestones completed
---

---
plan_id: notes_cli_json_output_for_list
project: notes-cli
title: JSON output for list
kind: feature
version: null
status: draft
author: null
created_at: '2026-12-15T14:17:49'
updated_at: '2026-12-15T14:17:49'
session_id: null
tags: []
supersedes: null
superseded_by: null
parent_plan_id: null
backlog_items:
- FEAT-001
milestones: []
status_log:
- at: '2026-12-15T14:17:49'
  by: null
  status: draft
  note: Plan created
---

# JSON output for list

Plan for the backlog items below (`dev-cycle-protocol` Phases 1 and 2). Replace every instruction paragraph with the plan.

## Backlog items

### FEAT-001: JSON output for list
- **Priority**: medium
- **Found**: 2026-12-15
- **Description**: A --json flag on the list command prints the notes as a JSON array

## 1. Goal and decisions

Add a `--json` flag to `notes list` that prints the notes as a JSON array of `{"n": number, "text": string}`, so scripts can read them. No ADR: the flag is additive.

## 2. Design (`software-design`)

`load()` stays the single reader; a `format(notes, json)` function returns the text or the JSON; the CLI entry chooses with `process.argv.includes("--json")`.

## 3. Affected surfaces and files

CLI `notes list`; `src/index.js`, `test/index.test.js`, `README.md`.

## 4. Tests (`quality-assurance`)

Automated: `list --json` prints a valid array; an empty file prints `[]`. Manual: none (covered by automated tests).

## 5. Documentation (`architecture-docs`, `user-docs`)

README Usage gains `notes list --json`.

## 6. CI, release and observability (`devops-release`)

No workflow change; minor version (0.2.0).

## 7. Security, migration and rollback

No data change; revert the pull request to roll back.

## 8. Execution steps and milestones

1. JSON output with tests. 2. README.
