import fs from 'node:fs';
import path from 'node:path';

// Deterministic guard for the per-component "Custom properties" Storybook pages.
//
// Every component that exposes public hooks (styles/vars/*.hooks.scss) must ship
// a matching Cdr*.componentVariables.stories.ts page, the page must render its
// reference table from the generated hook data, and any hook it names must exist
// in that component's hooks/maps files. Without this check a new hook surface can
// land with no page, or a page can keep documenting a renamed hook.

const repoRoot = process.cwd();
const componentsDir = path.join(repoRoot, 'src', 'components');
const problems: string[] = [];

const read = (filePath: string): string => fs.readFileSync(filePath, 'utf-8');

// Rendered copy is what consumers read; maintainer comments may still talk about
// the generated `*.hooks.scss` files. Strip comments before checking terms so a
// source-path comment does not fail the page.
const renderedCopy = (source: string): string =>
  source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

// Terms the pages retired: the old pages called these "hooks" and "variables",
// carried maintainer build instructions, and named a "legacy token" fallback
// that the cutover contract does not have.
const retiredTerms: Array<[RegExp, string]> = [
  [/\bvariable\s+API\b/i, '"variable API"'],
  [/\bvariables?\b/i, '"variables" (say "custom properties")'],
  [/\bhooks?\b/i, '"hook" (say "custom property")'],
  [/\bdo not hand-?edit\b/i, 'a "do not hand-edit" instruction'],
  [/pnpm\s+build:maps/i, 'a "pnpm build:maps" instruction'],
  [/source of truth:/i, 'a "Source of truth:" instruction'],
  [/\blegacy token\b/i, 'a "legacy token" claim'],
];

const toPascalCase = (name: string): string =>
  name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');

const componentNames = fs
  .readdirSync(componentsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

const hookComponents = componentNames.filter((component) => {
  const varsDir = path.join(componentsDir, component, 'styles', 'vars');
  if (!fs.existsSync(varsDir)) return false;
  return fs.readdirSync(varsDir).some((file) => file.endsWith('.hooks.scss'));
});

for (const component of hookComponents) {
  const relativePage = path.posix.join(
    'src',
    'components',
    component,
    `Cdr${toPascalCase(component)}.componentVariables.stories.ts`,
  );
  const pagePath = path.join(repoRoot, relativePage);

  if (!fs.existsSync(pagePath)) {
    problems.push(`${component}: missing ${relativePage}`);
    continue;
  }

  const page = read(pagePath);
  // The table must come from the shared reference component, which renders the
  // generated hook rows for `component`; a page may also call `hookTableRows`
  // directly if it needs a custom layout.
  const referenceCall = new RegExp(`<CustomPropertiesReference[\\s\\S]*?component="${component}"`);
  if (!page.includes(`hookTableRows('${component}')`) && !referenceCall.test(page)) {
    problems.push(
      `${component}: ${relativePage} must render its table with <CustomPropertiesReference component="${component}" ...> or hookTableRows('${component}')`,
    );
  }

  if (!page.includes('CustomPropertiesDocsPage')) {
    problems.push(`${component}: ${relativePage} must render the shared CustomPropertiesDocsPage`);
  }

  const copy = renderedCopy(page);
  for (const [pattern, description] of retiredTerms) {
    if (pattern.test(copy)) {
      problems.push(`${component}: ${relativePage} uses ${description}`);
    }
  }

  const varsDir = path.join(componentsDir, component, 'styles', 'vars');
  const sourceFiles = fs
    .readdirSync(varsDir)
    .filter((file) => file.endsWith('.hooks.scss') || file.endsWith('.maps.scss'))
    .map((file) => path.join(varsDir, file));
  const sourceText = sourceFiles.map(read).join('\n');

  const declaredHooks = new Set(sourceText.match(/--cdr-[a-z0-9-]+/g) ?? []);

  // Base layout/typography defaults are emitted from the contract's defaults map
  // as `--cdr-<component>-<key>` by interpolation, so they do not appear literally
  // in the SCSS. Add them from the map keys.
  const defaultsPattern = new RegExp(`\\$${component}-defaults:\\s*\\(([\\s\\S]*?)\\n\\);`);
  const defaultsMatch = sourceText.match(defaultsPattern);
  if (defaultsMatch) {
    for (const key of defaultsMatch[1].matchAll(/^\s*([a-z0-9-]+):/gm)) {
      declaredHooks.add(`--cdr-${component}-${key[1]}`);
    }
  }

  const namedHooks =
    page.match(new RegExp(`--cdr-${component}-[a-z0-9-]*[a-z0-9](?![a-z0-9*-])`, 'g')) ?? [];
  for (const hook of new Set(namedHooks)) {
    if (!declaredHooks.has(hook)) {
      problems.push(`${component}: ${relativePage} names ${hook}, absent from hooks/maps`);
    }
  }
}

if (problems.length > 0) {
  console.error('Custom properties story check failed:\n');
  for (const problem of problems) console.error(`  - ${problem}`);
  console.error('\nAdd or fix the page, then re-run pnpm storybook:check-custom-properties.');
  process.exit(1);
}

console.log(
  `Custom properties stories OK: ${hookComponents.length} hook-bearing components have a page.`,
);
