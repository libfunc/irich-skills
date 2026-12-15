# Check a bounded research question

## Which prices are available through December 15, 2026 UTC?

Use the private **Dated price sample** Dataset and **Price coverage through date** query from the [Research guide](https://docs.i.rich/research/#follow-one-version-across-clients). Use the actual IDs from the user's library in place of `DATASET_ID`, `QUERY_ID` and `RUN_ID`. The Dataset v1 has a recorded price, an observation whose price is missing and a record after the cutoff.

```json
{"name":"get_schema","arguments":{"kind":"research_dataset","id":"DATASET_ID","version":1}}
```

```json
{"name":"get_query","arguments":{"id":"QUERY_ID","version":1}}
```

The user's browser can open the saved query definition. A private definition can withhold its SQL, defaults and bindings from the agent. Pass the agreed cutoff explicitly with the saved query reference.

```json
{
  "name": "run_query",
  "arguments": {
    "input": {"kind": "saved", "reference": {"kind": "query", "id": "QUERY_ID", "version": {"version": 1}}},
    "parameters": {"through": {"type": "date", "value": "2026-12-15"}}
  }
}
```

```json
{"name":"get_query_run","arguments":{"id":"RUN_ID","status_only":true}}
```

Once the run is ready or partial, get its permitted sample.

```json
{"name":"get_query_run","arguments":{"id":"RUN_ID"}}
```

For this fixture, expect two rows through the cutoff. Report `Known` as 12 SOL and `Unpriced` as unknown. `After cutoff` is outside the selected UTC period. Report ready or partial coverage separately from the maximum sample of 100 rows. The MCP sample can be shorter and has no next-page cursor. If you receive `result_restricted`, give the permitted methodology and the returned Research link. Keep hidden rows, values and counts out of the report. Upload and file inspection take place in the browser or local CLI. A local file requires the user's export grant and eligible sources.

To use the result in Boards, pass the exact query version and cutoff to the widget's `research_source` in BoardSpec v2. Use the declared result schema and validate the board before saving it. Keep the board private for this study.

## Can we measure one wallet's daily realized P&L in SOL for a UTC week?

Use the exact wallet supplied for the study. Set the calendar range before reading the data. Discover the direct wallet P&L tool and inspect its FIFO method, realized units, history requirements and disclosure rules.

```json
{
  "name": "get_wallet_pnl",
  "arguments": {
    "wallet_addresses": "GgBaCs3NCBuZN12kCJgAW63ydqohFkHEdfdEXBPzLHq",
    "start_date": "2026-11-01",
    "end_date": "2026-11-07",
    "granularity": "day"
  }
}
```

If you need supporting swap evidence, inspect `get_wallet_trades` and use the same wallet and UTC date inputs. Preserve units when comparing results. Check the returned effective period and history scope before connecting a sale leg to a daily total.

- **Scope.** Name the wallet and inclusive requested dates. Record the actual effective UTC bounds from the results.
- **Method.** Record FIFO realized P&L in SOL, observation time and sources. Keep realized P&L distinct from current asset quantities, wallet flows and unrealized P&L.
- **Coverage.** Note indexing state, sale-leg coverage and any incomplete, truncated or withheld rows. A day with an explicit observed zero can be reported as zero.
- **Conclusion.** Report values only for days and fields you can substantiate. If the response supplies sale-leg evidence and withholds priced returns, report the disclosed activity and mark realized P&L unavailable. Include an i.rich link if one was returned and authorized to share.

If the user wants to repeat the view for a list of wallets, inspect a suitable public board template or use the `wallet_pnl` board dataset with a validated definition and a permitted list binding. Keep the selection rule and any returned version or observation timestamp with the result.
