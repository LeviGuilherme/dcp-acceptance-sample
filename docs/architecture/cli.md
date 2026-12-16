---
title: Command Line
summary: How notes-cli parses commands and stores notes in a text file.
code: [src/index.js]
---

# Command Line

How notes-cli parses commands and stores notes in a text file.

## Responsibilities

Parses the command line, stores notes and prints them. It has no network access, no
configuration file and no other storage than the notes file.

## Structure

`src/index.js` holds everything: `load()` reads the notes file, `format()` renders the list as
numbered lines or JSON, and the command dispatch at the bottom runs one command per process.

```mermaid
flowchart LR
    A[Terminal] --> B[src/index.js] --> C[(notes file)]
```

## Behavior

- `add <text>` appends the text and a newline to the notes file.
- `list` prints the notes as `N. text`; `list --json` prints `[{"number": N, "text": "..."}]`
  (`[]` when there are none).
- `count` prints the number of notes.
- Any other command prints the usage.

The notes file is `NOTES_FILE` when set, otherwise `notes.txt` in the current directory; a
missing file means no notes.

## Interfaces

The command line (`notes`, the `bin` entry of `package.json`). It calls only the Node.js `fs`
module.

## Decisions

No ADRs yet.
