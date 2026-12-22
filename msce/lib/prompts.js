import { input, select } from '@inquirer/prompts';
import { c, log } from './logger.js';

export const TEMPLATE_CHOICES = [
  {
    name: 'Basic Extension (Command + Settings)',
    value: 'basic',
    description: 'Starter extension with a command and configuration contribution',
    hasCode: true,
  },
  {
    name: 'Sidebar Panel Extension (React UI)',
    value: 'sidebar',
    description: 'Custom sidebar view rendered with React and @mscode/ui',
    hasCode: true,
  },
  {
    name: 'Menu Option Extension',
    value: 'menu-option',
    description: 'Adds static and dynamic menu actions to the editor title bar',
    hasCode: true,
  },
  {
    name: 'Code Formatter Extension',
    value: 'formatter',
    description: 'Document & range formatting provider with status bar indicator',
    hasCode: true,
  },
  {
    name: 'LSP Language Client Extension',
    value: 'lsp',
    description: 'Connects a Language Server via mscode.lsp',
    hasCode: true,
  },
  {
    name: 'Color Theme Extension',
    value: 'color-theme',
    description: 'Dark and light color themes for Mono Studio',
    hasCode: false,
  },
  {
    name: 'File Icon Theme Extension',
    value: 'icon-theme',
    description: 'Custom file and folder icons for the explorer',
    hasCode: false,
  },
  {
    name: 'Product Icon Theme Extension',
    value: 'product-icon-theme',
    description: 'Custom UI product icons (activity bar, commands, badges)',
    hasCode: false,
  },
  {
    name: 'Code Snippets Extension',
    value: 'snippets',
    description: 'Reusable code snippets for one or more languages',
    hasCode: false,
  },
  {
    name: 'Localization / Language Pack Extension',
    value: 'localization',
    description: 'Translates Mono Studio UI strings and includes l10n bundles',
    hasCode: false,
  },
  {
    name: 'Modal UI Extension (React Dialog)',
    value: 'modal',
    description: 'Sidebar trigger opening a settings Modal with Collapsible sections & InputBox',
    hasCode: true,
    hasReact: true,
  },
  {
    name: 'Status Bar & Quick Pick Extension',
    value: 'status-bar',
    description: 'Interactive bottom status bar item with Quick Pick menu & input prompt',
    hasCode: true,
  },
  {
    name: 'Custom Tab Extension (React Panel)',
    value: 'custom-tab',
    description: 'Registers and opens a custom React editor tab with RichText & controls',
    hasCode: true,
    hasReact: true,
  },
  {
    name: 'Tasks & Terminal Runner Extension',
    value: 'tasks-terminal',
    description: 'Runs shell commands on Android native or Alpine proot with live Output logs',
    hasCode: true,
  },
  {
    name: 'Browser Preview Extension',
    value: 'browser-preview',
    description: 'Opens preview URLs inside Mono Browser and registers a home shortcut',
    hasCode: true,
  },
  {
    name: 'Secrets & Settings Extension',
    value: 'secrets-storage',
    description: 'Stores API tokens via mscode.secrets alongside workspace configuration',
    hasCode: true,
  },
  {
    name: 'Advanced Mix API Extension (Modular Showcase)',
    value: 'advanced-mix-api',
    description: 'Modular example mixing Sidebar, Modal, Custom Tab, Status Bar, Secrets & Output',
    hasCode: true,
    hasReact: true,
  },
];

export function templateUsesReact(template) {
  const entry = TEMPLATE_CHOICES.find((t) => t.value === template);
  return entry ? Boolean(entry.hasReact || entry.value === 'sidebar') : false;
}

export function templateRequiresCode(template) {
  const entry = TEMPLATE_CHOICES.find((t) => t.value === template);
  return entry ? entry.hasCode : true;
}

export async function askTemplate() {
  log.step(1, 'Choose an extension template');
  return select({
    message: 'Template:',
    choices: TEMPLATE_CHOICES.map(({ name, value, description }) => ({ name, value, description })),
  });
}

export async function askLanguage() {
  log.step(2, 'Choose a programming language');
  return select({
    message: 'Language:',
    choices: [
      { name: 'TypeScript (Recommended)', value: 'typescript' },
      { name: 'JavaScript', value: 'javascript' },
    ],
  });
}

export async function askLicense() {
  log.step(3, 'Choose a license');
  return select({
    message: 'License:',
    choices: [
      { name: 'MIT', value: 'MIT' },
      { name: 'Apache-2.0', value: 'Apache-2.0' },
      { name: 'GPL-3.0', value: 'GPL-3.0' },
      { name: 'ISC', value: 'ISC' },
      { name: 'Proprietary', value: 'Proprietary' },
    ],
  });
}

export async function askMeta() {
  log.step(4, 'Extension metadata');
  const publisherName = await input({
    message: 'Publisher ID (e.g. acme):',
    default: 'my-publisher',
    validate: (v) => (/^[a-z0-9-]+$/i.test(v.trim()) ? true : 'Use letters, numbers, and hyphens only.'),
  });

  const extName = await input({
    message: 'Extension display name:',
    default: 'My Mono Extension',
    validate: (v) => (v.trim().length > 0 ? true : 'Name cannot be empty.'),
  });

  const defaultSlug = extName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'my-extension';

  const extId = await input({
    message: 'Extension ID slug:',
    default: defaultSlug,
    validate: (v) => (/^[a-z0-9._-]+$/i.test(v.trim()) ? true : 'Use letters, numbers, dots, underscores, or hyphens.'),
  });

  const extDesc = await input({
    message: 'Description:',
    default: `A Mono Studio extension (${extName})`,
  });

  const outDir = await input({
    message: 'Output directory:',
    default: defaultSlug,
  });

  console.log(c.dim(`  Will scaffold into ./${outDir}`));
  return {
    publisherName: publisherName.trim(),
    extName: extName.trim(),
    extId: extId.trim(),
    extDesc: extDesc.trim(),
    outDir: outDir.trim(),
  };
}
