# Backlog

Work captured for later planning: bugs, features, improvements and adjustments, grouped under epics when the product is planned as a whole. Capturing an item takes no discovery; when the user decides to work on items, they are promoted into a plan (`plan-memory/backlog.py promote`), where the discovery and the planning happen. Open bugs come before new work.

Each item: `### <ID>: <title>` with the fields `Severity` (bugs: critical, high, medium, low) or `Priority` (others: high, medium, low), an optional `Epic`, `Status` (open, planned, in_progress), `Found`, `Plan` and `Description`. Epics (`EPIC-NNN`) group items of the complete product; they have no `Plan` and are never promoted: their items are. The roadmap (`docs/ROADMAP.md`) says which items go into which release. Closed items (done, dropped, duplicate, superseded by better defined items) move to `Closed` with a `Closed` note and keep their ids, which are never reused. Edit this file with `plan-memory/backlog.py` or by hand, and check it with `backlog.py validate`.

## Bugs

## Features

### FEAT-002: Global --json flag
- **Priority**: low
- **Epic**: EPIC-001
- **Status**: open
- **Found**: 2026-12-15
- **Plan**: -
- **Description**: Every command accepts --json; add prints the created note as JSON

## Improvements

## Adjustments

## Epics

### EPIC-001: Notes
- **Priority**: medium
- **Status**: open
- **Found**: 2026-12-15
- **Description**: Core note taking

## Closed

### FEAT-001: JSON output for list
- **Priority**: medium
- **Epic**: EPIC-001
- **Status**: done
- **Found**: 2026-12-15
- **Plan**: notes_cli_json_output_for_list
- **Closed**: 2026-12-15, plan notes_cli_json_output_for_list
- **Description**: A --json flag on the list command prints the notes as a JSON array
