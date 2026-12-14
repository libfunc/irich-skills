---
name: irich-lists
description: Build, preview, edit or bind typed i.rich lists while preserving stable row IDs, sensitive fields and visibility.
---

# i.rich Lists

1. Inspect `get_schema` with `kind: "user_list_spec"`. Find starter lists through `search_catalog` and read them with `get_list`. Use an entity column for identifiers such as Solana wallets or DEXes. Keep unique `row_id` values stable across edits, use declared column names and typed cells, and distinguish a missing cell from an explicit null.
2. Use `validate_list` before a save. You can preview a definition or an accessible existing list with `preview_list`. Check `disclosure`, `has_hidden_fields` when present and the projected columns. Validate enrichment against the selected entity and its supported fields. Live enrichment and its coverage may be withheld even when you can read the list.
3. Change stored lists only within the user's authorized task and the connection's grants. Use `create_list` for a new private list or `fork_list` for a private copy of an accessible list. Read the current list version before `update_list` and preserve existing row IDs and user-entered values. Editing an existing Public or Unlisted list requires `publish` as well as `lists.write`. Keep projected rows with hidden cells intact unless the user specifically authorizes deleting those rows. Sensitive marking is managed by the owner in i.rich.
4. For boards, bind a matching list to a declared slot and verify the required columns. Reading a board that uses a list still requires access to the list. Using protected data also requires the connection's sensitive-list permission. Stop if the dependency check fails.

Read [Preview and bind a list](references/preview-and-bind.md) for typed cells, list enrichment and a public list-slot example. Use `set_list_visibility` only for the requested audience and current version. If it reports `sensitive_confirmation_required`, give the owner the returned list link for confirmation in i.rich.
