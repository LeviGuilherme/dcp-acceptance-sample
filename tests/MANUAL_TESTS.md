# Manual Tests

Curated manual test suite: one section per feature, each test describing how the software behaves **today**. Tests are edited in place when behavior changes and removed when they no longer apply. Only what cannot be automated is tested here.

How to record a run: in each test of the current run, mark exactly one box of the `Result` line with `x` and, for `Fail` or `Blocked`, describe what happened in `Notes`.

## Notes

### MT-NOTES-001: Add and list notes

- **Covers**: src/index.js
- **Prerequisites**: the package installed with `npm install -g .`
- **Steps**:
  1. Run `notes add buy milk`, then `notes list`.
- **Expected**:
  - The list prints `1. buy milk`.
- **Result** (v0.2.0-rc.2): [x] Pass [ ] Fail [ ] Blocked
- **Notes**:
