# Preview and bind a list

## Preview typed rows and ask for enrichment

Confirm the `user_list_spec`, the `preview_list` tool schema and available DEX enrichment fields.

```json
{
  "name": "preview_list",
  "arguments": {
    "spec": {
      "schema_version": 1,
      "title": "Solana DEX notes",
      "description": "DEXes selected for review",
      "columns": [
        {"name": "dex", "label": "DEX", "kind": {"entity": "solana_dex"}, "sensitive": false},
        {"name": "note", "label": "Note", "kind": "text", "sensitive": false}
      ],
      "rows": [
        {
          "row_id": "orca",
          "values": {
            "dex": {"type": "text", "value": "orca"},
            "note": {"type": "text", "value": "Review liquidity coverage"}
          }
        }
      ]
    },
    "enrich_column": "dex",
    "enrich_fields": ["live_dl_volume_24h_usd"]
  }
}
```

Use the projected user-authored values. A request for a live field can succeed with partial disclosure and the field omitted. Use `{"type": "null"}` for an explicit null when needed. For a stored list, pass `list_id` in place of `spec` or `toml`. For the user's own library, discover saved lists with `list_library` and `kind: "list"`, then page using the returned cursor.

## Bind a public starter to a board slot

Check the starter and the `user_list` dataset schema. This slot requires the starter's text column `name`. Validate the definition with `validate_board` before running it.

```json
{
  "name": "run_board_spec",
  "arguments": {
    "spec": {
      "schema_version": 1,
      "expr_version": 1,
      "title": "DEX watchlist",
      "thesis": "Show the named DEXes in the selected list.",
      "inputs": [
        {
          "name": "watch",
          "label": "DEX watchlist",
          "kind": "list_slot",
          "required": true,
          "required_columns": [{"name": "name", "kind": "text"}]
        }
      ],
      "widgets": [
        {
          "id": "dexes",
          "title": "DEXes",
          "kind": "table",
          "span": 12,
          "source": {"dataset": "user_list", "params": {"list_ref": {"slot": "watch"}}},
          "encoding": {"columns": [{"field": "name", "label": "DEX", "format": "text"}]}
        }
      ]
    },
    "list_refs": {"watch": "starter-solana-dexes"}
  }
}
```

For a permitted private list, use the same slot key under `private_list_refs` with the list's ID. You can pin its observed version using `private_list_versions` with the same slot key. Respect the server's access and version checks before using its rows as a research cohort.
