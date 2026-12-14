# Direct calls

## Find assets and quantities for a wallet

Discover the tool with `search_catalog` using `query: "wallet positions"`. Read its current input schema and the `wallet_positions` source schema. Use a scalar or an array of Solana addresses where allowed. This request contains an illustrative address. Use the wallet addresses specified for the task.

```json
{
  "name": "get_wallet_positions",
  "arguments": {
    "wallet_addresses": ["GgBaCs3NCBuZN12kCJgAW63ydqohFkHEdfdEXBPzLHq"]
  }
}
```

Report returned quantities per wallet and asset in the supplied units. State the observation time and any coverage or truncation. If quantities are available and market values are restricted, report the quantities and leave values unavailable. Check approved row membership and field disclosure before computing totals, ordering, percentages or counts.

## Check how token holder history is observed

Resolve the user's token mint, then inspect the tool's supported horizons and cadence. The example uses the wrapped SOL mint.

```json
{
  "name": "get_token_holders",
  "arguments": {
    "mint": "So11111111111111111111111111111111111111112",
    "days": 30
  }
}
```

Use the disclosed observation scope and method. If holder counts or changes are withheld, keep the conclusion to the scope and cadence. A returned board link gives a path to human viewing. It grants no permission to bring its fields into the model.

For P&L and trades, set explicit inclusive UTC dates and report the effective bounds and returned units. For Hedge replay, use the unexpired `input_snapshot_id` from a Hedge read for the same wallet and choose a supported window. Keep the chosen scenario and parameters with the result. For Wrapped, report only the activities and period the tool returns.
