---
name: irich-analytics
description: Answer direct i.rich questions about Solana wallets, tokens, pools, sectors, Hedge or Wrapped using current tool schemas and available evidence.
---

# i.rich Analytics

1. Search `search_catalog` for the metric or entity. Choose a direct tool for a single analytical question. For a multi-source analysis or a custom table, inspect the board datasets and templates. Discover callable tools with MCP `tools/list`.
2. Inspect `get_schema` with `kind: "tool"` and the tool's name as `id`. For a dataset listed by the tool, check its columns, units, parameters and row disclosure with `kind: "dataset"`. Use the user's wallet, mint, pool or category as the schema requires. Omit unused optional arguments.
3. Read the returned method, sources, observation time, effective UTC period, coverage and disclosure before reporting values. Preserve exact decimal strings and their units. Interpret zero only when the tool returns an observed zero. Coverage gaps, truncated rows, pending observations and withheld values each limit the conclusion.
4. On `loading`, retry the same read after the suggested delay when given. If the result is still pending or limited, report the available scope and the constraint. For a methodology-only result, explain the method and use the returned i.rich link if available.

Read [Direct calls](references/direct-calls.md) for position and token examples and how to handle downstream metrics.
