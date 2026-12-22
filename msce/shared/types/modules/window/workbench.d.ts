// types/modules/window/workbench.d.ts

declare module '@mscode/api' {
  export interface EditorGroupLayout {
    orientation: 0 | 1;
    groups: Array<{ size?: number; groups?: EditorGroupLayout['groups'] }>;
  }

  export interface EditorLayoutResult {
    applied: boolean;
    clamped: boolean;
    maxColumns: number;
    maxRows: number;
    layout: EditorGroupLayout;
  }

  export interface DeviceChangeEvent {
    sizeClass: string;
    formFactor: string;
    orientation: 'portrait' | 'landscape';
    pointer: 'coarse' | 'fine';
    hasHardwareKeyboard: boolean;
    posture: string;
    safeArea: { top: number; right: number; bottom: number; left: number };
    keyboard: { visible: boolean; height: number };
  }

  export namespace window {
    export const sizeClass: string;

    export namespace layout {
      export function getEditorLayout(): EditorGroupLayout;
      export function setEditorLayout(nextLayout: EditorGroupLayout): EditorLayoutResult;
      export function onDidChangeEditorLayout(handler: (layout: EditorGroupLayout) => void): Disposable;
      export function maximizeGroup(group?: string | number): void;
      export function restoreGroup(): void;
      export function evenSizes(): void;
    }

    export namespace parts {
      export const sidebar: {
        readonly visible: boolean;
        readonly state: 'hidden' | 'collapsed' | 'expanded';
        readonly width: number;
        show(): void;
        hide(): void;
        toggle(): void;
        focus(): void;
      };
      export const panel: {
        readonly visible: boolean;
        readonly location: string;
        show(): void;
        hide(): void;
        toggle(): void;
        focus(): void;
      };
      export const activityBar: {
        readonly visible: boolean;
        show(): void;
        hide(): void;
        toggle(): void;
      };
      export const statusBar: {
        readonly visible: boolean;
        readonly position: string;
        show(): void;
        hide(): void;
        toggle(): void;
      };
      export const editorArea: {
        readonly visible: boolean;
        readonly groupCount: number;
        readonly activeGroupId: string;
        focus(): void;
      };
      export function focus(part: 'editor' | 'sidebar' | 'panel' | 'terminal'): void;
    }

    export namespace zenMode {
      export const active: boolean;
      export function set(active: boolean): void;
      export function toggle(): void;
      export function onDidChange(handler: (active: boolean) => void): Disposable;
    }

    export namespace device {
      export const sizeClass: string;
      export const formFactor: string;
      export const orientation: 'portrait' | 'landscape';
      export const pointer: 'coarse' | 'fine';
      export const hasHardwareKeyboard: boolean;
      export const posture: string;
      export const safeArea: { top: number; right: number; bottom: number; left: number };
      export const keyboard: { visible: boolean; height: number };
      export function onDidChange(handler: (event: DeviceChangeEvent) => void): Disposable;
    }
  }
}
