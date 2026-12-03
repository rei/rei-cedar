import fs from 'node:fs';
import path from 'node:path';

// Generates .storybook/generated/component-hook-docs.generated.ts from the
// generated hooks files (src/components/*/styles/vars/Cdr*.hooks.scss), so the
// per-component "Custom properties" Storybook pages render their reference
// tables from the real hook surface instead of hand-authored rows that can
// drift from the contracts.

interface HookDoc {
  name: string;
  doc: string;
  resolvesTo: string;
  states: string[];
}

const repoRoot = process.cwd();
const componentsDir = path.join(repoRoot, 'src', 'components');
const generatedDir = path.join(repoRoot, '.storybook', 'generated');
const outputPath = path.join(generatedDir, 'component-hook-docs.generated.ts');

const STATE_SUFFIXES = ['checked', 'selected', 'hover', 'focus', 'active', 'disabled'];

function innermostVarRef(value: string): string | null {
  const refs = value.match(/var\((--cdr-[a-z0-9-]+)/g);
  if (!refs || refs.length === 0) return null;
  return refs[refs.length - 1].slice('var('.length);
}

function stripOverrideSentence(doc: string, name: string): string {
  const pattern = new RegExp(`\\s*Override with ${name}\\.?\\s*$`);
  return doc.replace(pattern, '').trim();
}

function parseHooksFile(filePath: string): HookDoc[] {
  const lines = fs.readFileSync(filePath, 'utf-8').split('\n');
  const entries: HookDoc[] = [];
  let pendingDoc: string | null = null;
  let currentName: string | null = null;
  let valueLines: string[] = [];

  const flush = () => {
    if (currentName === null) return;
    const value = valueLines.join(' ').trim().replace(/;$/, '').trim();
    const semantic = innermostVarRef(value);
    entries.push({
      name: currentName,
      doc: pendingDoc ? stripOverrideSentence(pendingDoc, currentName) : '',
      resolvesTo: semantic ? `var(${semantic})` : value,
      states: [],
    });
    pendingDoc = null;
    currentName = null;
    valueLines = [];
  };

  for (const line of lines) {
    if (currentName !== null) {
      valueLines.push(line);
      if (line.trim().endsWith(';')) flush();
      continue;
    }
    const docMatch = line.match(/^\s*\/\/\s*ITEM_DOC:\s*(.+?)\s*$/);
    if (docMatch) {
      pendingDoc = docMatch[1];
      continue;
    }
    const declMatch = line.match(/^\s*(--cdr-[a-z0-9-]+):\s*(.*)$/);
    if (declMatch) {
      currentName = declMatch[1];
      valueLines = [declMatch[2]];
      if (declMatch[2].trim().endsWith(';')) flush();
    }
  }
  flush();

  const names = new Set(entries.map((entry) => entry.name));
  return entries.map((entry) => ({
    ...entry,
    states: STATE_SUFFIXES.filter((suffix) => names.has(`${entry.name}-${suffix}`)),
  }));
}

function main(): void {
  const componentDirs = fs
    .readdirSync(componentsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

  const docsByComponent: Record<string, HookDoc[]> = {};
  for (const component of componentDirs) {
    const varsDir = path.join(componentsDir, component, 'styles', 'vars');
    if (!fs.existsSync(varsDir)) continue;
    const hookFiles = fs
      .readdirSync(varsDir)
      .filter((fileName) => /^Cdr.+\.hooks\.scss$/.test(fileName))
      .sort();
    if (hookFiles.length === 0) continue;
    const entries = hookFiles.flatMap((fileName) => parseHooksFile(path.join(varsDir, fileName)));
    if (entries.length === 0) continue;
    docsByComponent[component] = entries;
  }

  fs.mkdirSync(generatedDir, { recursive: true });
  const body = Object.entries(docsByComponent)
    .map(([component, entries]) => {
      const rows = entries
        .map(
          (entry) =>
            `    { name: ${JSON.stringify(entry.name)}, doc: ${JSON.stringify(entry.doc)}, resolvesTo: ${JSON.stringify(entry.resolvesTo)}, states: ${JSON.stringify(entry.states)} },`,
        )
        .join('\n');
      return `  ${JSON.stringify(component)}: [\n${rows}\n  ],`;
    })
    .join('\n');

  const output = `// GENERATED FILE — do not edit manually
// Source: src/components/*/styles/vars/Cdr*.hooks.scss
// Regenerate: pnpm storybook:hook-docs (or npx tsx scripts/component-hook-docs.ts)

export interface ComponentHookDoc {
  name: string;
  doc: string;
  resolvesTo: string;
  states: string[];
}

export const componentHookDocs: Record<string, ComponentHookDoc[]> = {
${body}
};
`;

  fs.writeFileSync(outputPath, output);

  const componentCount = Object.keys(docsByComponent).length;
  const hookCount = Object.values(docsByComponent).reduce(
    (sum, entries) => sum + entries.length,
    0,
  );
  process.stdout.write(
    `wrote ${path.relative(repoRoot, outputPath)} (${componentCount} components, ${hookCount} hooks)\n`,
  );
}

main();
