# i.rich Agent Skills

Optional instructions for AI clients that already connect to [i.rich Remote MCP](https://i.rich/mcp). Start with the [Agents guide](https://docs.i.rich/agents/) to connect your client. You can search the catalog and run public research through MCP without installing a skill or connecting an account.

| Skill | Use it for |
| --- | --- |
| [irich-analytics](skills/irich-analytics/SKILL.md) | Direct wallet, token, pool, sector, Hedge and Wrapped questions |
| [irich-boards](skills/irich-boards/SKILL.md) | Board templates, temporary runs, saved boards and reports |
| [irich-lists](skills/irich-lists/SKILL.md) | Typed watchlists, previews, enrichment and list bindings |
| [irich-research](skills/irich-research/SKILL.md) | SQL, versioned Datasets, UTC cutoffs and bounded research results |

## Install from a local checkout

In the project where you want to use the skills, run the following command. Replace `/path/to/irich-skills` with the full path to your local checkout. For one skill, replace `'*'` with its name. For one client, pass just its agent name.

```sh
npx skills add "/path/to/irich-skills" --skill '*' --agent codex claude-code --copy
```

The skills provide guidance. Account permissions come from the MCP connection you authorize in i.rich. The connection's model provider may receive the data returned to the client. Grant only the permissions needed for the task. You can review or revoke connections in Connected agents.

## Use the examples

Each reference contains MCP `tools/call` parameters with `name` and `arguments`. With an integrated client, select that tool and pass the arguments. Use MCP `tools/list` for the callable inventory, `search_catalog` to find relevant analytics, datasets and templates, and `get_schema` for the current contract. Treat the references as sample requests. For your own research, use the intended addresses, scope and dates.

Use the [Research guide](https://docs.i.rich/research/) to move between the browser, Remote MCP and a local CLI checkout. Open [Research import](https://i.rich/research/import) to upload files from the browser. MCP provides authorized samples and can return a Research link for the user to open.

Run `node --test` to check the manifests, reference links and JSON request structure.
