---
name: irich-research
description: Use i.rich Research to discover source contracts, run SQL, read versioned Datasets, and report UTC scope and permitted evidence.
---

# i.rich Research

1. Define the population, metric, observation period and comparison before querying. Resolve ambiguous entities and criteria using the user's context. Record how candidates enter the sample, including any ranked or truncated source.
2. Discover SQL sources with `search_catalog` and check their schema, units, inputs and rights with `get_schema`. For a connected account, find the intended saved query or Dataset with `list_library`. Resolve the opaque ID and numeric version. Use an inline SELECT for a guest run, or run a saved definition at an explicit version with typed parameters. Poll using `get_query_run` before asking for rows.
3. Check the requested and effective UTC scope, missing history, observation time, sample bounds and disclosure separately. Keep explicit zeros, missing prices, incomplete history and withheld values distinct. If values are restricted, share the allowed method and authorized Research link. For deeper history, ask before using the explicit backfill tools with the intended wallets and dates.
4. Return the version, allowed parameters, units, limits and private Research link when available. Use the versioned query or Dataset as the source for a BoardSpec v2 widget. Save, materialize, refresh or change visibility only within the user's authorization. Use the browser for uploads and, with separate export authorization, the browser or local CLI for full files.

Read [Check a bounded research question](references/bounded-study.md) for a concrete question and an evidence checklist.
