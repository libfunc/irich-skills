# Drafts and reports

## Check a temporary positions board

Find `wallet_positions` and inspect its schema. This example declares a wallet input and displays only asset and quantity. Validate it first by passing only the `spec` below to `validate_board`. Send its canonical `spec` in the run, with the wallet address chosen for the task.

```json
{
  "name": "run_board_spec",
  "arguments": {
    "spec": {
      "schema_version": 1,
      "expr_version": 1,
      "title": "Wallet positions",
      "thesis": "Which asset quantities are visible for this wallet?",
      "inputs": [
        {"name": "wallet", "label": "Wallet", "kind": "wallet_address", "required": true}
      ],
      "widgets": [
        {
          "id": "positions",
          "title": "Asset quantities",
          "kind": "table",
          "span": 12,
          "source": {
            "dataset": "wallet_positions",
            "params": {"wallet_addresses": {"input": "wallet"}}
          },
          "encoding": {
            "columns": [
              {"field": "asset", "label": "Asset", "format": "text"},
              {"field": "quantity", "label": "Quantity", "format": "number"}
            ]
          }
        }
      ]
    },
    "inputs": {"wallet": "GgBaCs3NCBuZN12kCJgAW63ydqohFkHEdfdEXBPzLHq"}
  }
}
```

Review the positions widget before drawing a conclusion. When membership is withheld, leave the asset count unknown. You can also call `run_board` with a saved board or starter ID for a normal model-facing run. Start with `list_library` using `kind: "board"` when the user asks you to find one of their boards.

## Publish an exact saved run

1. Anyone with the report link can view it, including when the source board is Unlisted. The user's explicit request to publish by link authorizes publication for that scope. Stop before publishing if the user needs to restrict readership.
2. Read the saved board for its current version and visibility. If the board is private, proceed only if the user also authorized changing its visibility. Use `set_board_visibility` with the current version and chosen visibility, then use the resulting version.
3. With `boards.read`, `analytics.read`, `boards.write` and `publish`, call `run_board` with the saved `board_id`, its current version as `expected_version`, `for_publication: true` and the agreed runtime inputs or list bindings. The publication-mode run returns an opaque `run_id`, `board_version` and disclosure metadata. It exposes no widget data for the agent to inspect.
4. Call `publish_board_snapshot` with that same `board_id` and the exact `run_id` from the publication-mode receipt, through the same connection. A saved run lasts 15 minutes. A retry of an accepted upload uses the same run ID. On `board_not_ready` or expiration, check that the authorized version, inputs, list bindings and permissions still apply before requesting a fresh publication-mode run. Report that publication is blocked if the new run is still incomplete.
5. If the service reports `privacy_confirmation_required` for a private input, give the returned board link to the owner. The owner can rerun the board and choose the report contents in i.rich.
6. Return the service's report URL, version and publication time. Use `get_board_snapshot` with the returned URL to retrieve report metadata. An existing report can remain available when the source board's visibility changes.
