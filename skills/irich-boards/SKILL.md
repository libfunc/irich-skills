---
name: irich-boards
description: Run or author i.rich analytics boards, adapt templates, save approved definitions and publish an explicitly requested report.
---

# i.rich Boards

1. Use `search_catalog` to find datasets and starter templates. Inspect the `board_spec` contract, each dataset's fields, units and disclosure, and `formulas` if you need expressions. For a starter, use `get_schema` with `kind: "board_template"` and its ID, or read it through `get_board`.
2. Build one coherent view from available sources. Use a table for exact values, a time-series chart for a supported time field and compatible units, and a KPI only when the measure's inputs and sample support aggregation. Validate the definition with `validate_board` and use its canonical spec for `run_board_spec`.
3. Check each widget's status, coverage, disclosure and actual input scope. Retry the same temporary read on `loading`, using a delay when supplied. Use field paths to fix invalid definitions. If a list dependency or a field grant blocks the run, report the requirement and stop. A temporary run creates no board or run ID.
4. Save only within the user's authorized task. Use `create_board` for a private board, `fork_board` for a private copy, and `update_board` with the current `expected_version` for edits. Editing an existing Public or Unlisted board requires `publish` as well as `boards.write`. On a version conflict, reread and check the proposed edit against the new definition. Return the saved board's canonical URL and visibility.

Read [Drafts and reports](references/drafts-and-reports.md) for a typed draft and the publication workflow. Anyone with the published report link can view it. Changing board visibility and publishing a report each require explicit user intent and the relevant account permissions.
