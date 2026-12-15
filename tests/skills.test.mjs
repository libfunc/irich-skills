import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const skills = new URL('../skills/', import.meta.url);

function skillFolders() {
  if (!existsSync(skills)) return [];
  return readdirSync(skills, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

test('four installable skills match their folder names', () => {
  const folders = skillFolders();
  assert.deepEqual(folders, ['irich-analytics', 'irich-boards', 'irich-lists', 'irich-research']);

  for (const folder of folders) {
    const file = new URL(`${folder}/SKILL.md`, skills);
    const source = readFileSync(file, 'utf8');
    const frontmatter = source.match(/^---\n([\s\S]+?)\n---\n/)?.[1];
    assert.ok(frontmatter, `${file.pathname} needs YAML frontmatter`);
    assert.equal(frontmatter.match(/^name: (.+)$/m)?.[1], folder);
    assert.ok(frontmatter.match(/^description: \S.+$/m), `${folder} needs a description`);
  }
});

test('each skill links to usable JSON request examples', () => {
  const folders = skillFolders();
  assert.ok(folders.length, 'No skills found');

  for (const folder of folders) {
    const skillFile = new URL(`${folder}/SKILL.md`, skills);
    const source = readFileSync(skillFile, 'utf8');
    const references = [...source.matchAll(/\]\((references\/[^)#]+\.md)\)/g)];
    assert.ok(references.length, `${folder} needs a linked reference`);

    for (const [, path] of references) {
      const reference = readFileSync(new URL(path, skillFile), 'utf8');
      const blocks = [...reference.matchAll(/^```json\n([\s\S]+?)\n```$/gm)];
      assert.ok(blocks.length, `${folder}/${path} needs a JSON request`);

      for (const [, block] of blocks) {
        const request = JSON.parse(block);
        assert.deepEqual(Object.keys(request).sort(), ['arguments', 'name'], `${folder}/${path}`);
        assert.match(request.name, /^[a-z][a-z0-9_]+$/);
        assert.equal(Object.getPrototypeOf(request.arguments), Object.prototype);
      }
    }
  }
});

test('the Research example runs an exact saved version with a UTC cutoff and bounded polling', () => {
  const reference = readFileSync(new URL('irich-research/references/bounded-study.md', skills), 'utf8');
  const calls = [...reference.matchAll(/^```json\n([\s\S]+?)\n```$/gm)]
    .map(([, block]) => JSON.parse(block));
  assert.ok(calls.some(({ name, arguments: args }) =>
    name === 'get_schema' && args.kind === 'research_dataset' && args.version === 1));
  assert.deepEqual(calls.find(({ name }) => name === 'run_query')?.arguments, {
    input: { kind: 'saved', reference: { kind: 'query', id: 'QUERY_ID', version: { version: 1 } } },
    parameters: { through: { type: 'date', value: '2026-12-15' } },
  });
  assert.ok(calls.some(({ name, arguments: args }) => name === 'get_query_run' && args.status_only));
  assert.match(reference, /result_restricted/);
  assert.match(reference, /100 rows/);
});
