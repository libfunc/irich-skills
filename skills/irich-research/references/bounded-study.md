# Check a bounded research question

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
