// types/modules/window/tabGroups.d.ts

declare module '@mscode/api' {
  export interface TabGroupTabInput {
    kind: 'text' | 'diff' | 'custom' | 'terminal' | 'webview' | 'page';
    uri?: string;
    originalUri?: string;
    modifiedUri?: string;
    viewType?: string;
  }

  export interface TabGroupTab {
    readonly id: string;
    readonly label: string;
    readonly group: TabGroupSnapshot;
    readonly groupId: string;
    readonly viewColumn: number;
    readonly input: TabGroupTabInput;
    readonly isActive: boolean;
    readonly isDirty: boolean;
    readonly isPinned: boolean;
    readonly isPreview: boolean;
    readonly tab: Record<string, unknown>;
  }

  export interface TabGroupSnapshot {
    readonly id: string;
    readonly viewColumn: number;
    readonly isActive: boolean;
    readonly isLocked: boolean;
    readonly isMaximized: boolean;
    readonly tabs: readonly TabGroupTab[];
    readonly activeTab: TabGroupTab | undefined;
  }

  export interface TabGroupsChangeEvent {
    opened: readonly TabGroupSnapshot[];
    closed: readonly TabGroupSnapshot[];
    changed: readonly TabGroupSnapshot[];
  }

  export interface TabsChangeEvent {
    opened: readonly TabGroupTab[];
    closed: readonly TabGroupTab[];
    changed: readonly TabGroupTab[];
  }

  export namespace window {
    export namespace tabGroups {
      export const all: readonly TabGroupSnapshot[];
      export const activeTabGroup: TabGroupSnapshot;
      export function onDidChangeTabGroups(handler: (event: TabGroupsChangeEvent) => void): Disposable;
      export function onDidChangeTabs(handler: (event: TabsChangeEvent) => void): Disposable;
      export function close(
        target: TabGroupTab | readonly TabGroupTab[] | TabGroupSnapshot | readonly TabGroupSnapshot[],
        preserveFocus?: boolean,
      ): Promise<boolean>;
      export function move(
        tab: TabGroupTab | { id: string; groupId?: string },
        targetGroup: TabGroupSnapshot | string | number,
        index?: number,
      ): Promise<boolean>;
      export function focus(group: TabGroupSnapshot | string | number): boolean;
      export function reopenClosed(): boolean;
    }
  }
}
