// types/modules/window/customEditor.d.ts

declare module '@mscode/api' {
  export interface CustomEditorComponentProps {
    tab: Record<string, unknown>;
    filePath?: string;
    [key: string]: unknown;
  }

  export interface RegisterCustomEditorOptions {
    /** Unique editor id (auto-prefixed with extension id when no dot is present). */
    id: string;
    /** Label shown in "Select an editor" / "Reopen Editor With…". */
    displayName: string;
    /** Optional short description of the editor. */
    description?: string;
    /** Codicon icon name. Defaults to `'preview'`. */
    icon?: string;
    /** File extension or glob selectors (e.g. `['.ipynb']` or `['*']`). */
    selector?: string[];
    /** Sort priority (higher appears first). Defaults to `50`. */
    priority?: number;
    /** React component rendered inside the editor tab. */
    component: unknown;
  }

  export interface EditorContributionSummary {
    id: string;
    displayName: string;
    description?: string;
    icon?: string;
    selector: string[];
    priority: number;
    extensionId?: string;
  }

  export namespace window {
    /** Registers a custom editor selectable via "Reopen Editor With…". */
    export function registerCustomEditor(opts: RegisterCustomEditorOptions): Disposable;

    /** Lists all registered default and extension-provided custom editors. */
    export function listCustomEditors(): EditorContributionSummary[];
  }
}
