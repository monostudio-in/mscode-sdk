// types/modules/window/modal.d.ts

declare module '@mscode/api' {

  /**
   * Options blueprint required to spin up a global workflow message prompt.
   */
  export interface ModalOptions {
    /** Title header text shown on the confirmation window framework. */
    title: string;

    /** Contextual body content or descriptive message context. */
    message: string;

    /** Optional icon descriptor from the core glyph registry. */
    iconName?: string;

    /**
     * Action triggers rendered dynamically inside the dialog action frame.
     * @example ['Yes', 'No', 'Cancel']
     */
    buttons?: string[];
  }

  /** Presentation container mode for a custom sandboxed modal. */
  export type CustomModalPresentation = 'auto' | 'modal' | 'page';

  /** Size preset when rendered in dialog mode. */
  export type CustomModalSize = 'auto' | 'large' | 'fullscreen';

  /** Lifecycle reason emitted when a custom modal closes. */
  export type CustomModalCloseReason = 'user' | 'api' | 'back' | 'extension-disposed';

  /** Footer button rendered outside the sandboxed iframe in the native host frame. */
  export interface CustomModalFooterAction {
    id: string;
    label: string;
    iconName?: string;
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | string;
  }

  /** Configuration for opening a sandboxed custom modal via `window.showCustomModal()`. */
  export interface CustomModalOptions {
    /** Optional per-extension modal identifier. Opening with the same ID replaces the prior instance. */
    id?: string;
    /** Non-empty title displayed in the native modal header. */
    title: string;
    /** Optional icon descriptor from the core glyph registry. */
    iconName?: string;
    /** `'auto'` respects the user's remembered popup/fullscreen toggle (defaulting to `'modal'`). */
    presentation?: CustomModalPresentation;
    /** Modal dialog size preset. @default 'auto' */
    size?: CustomModalSize;
    /** Local loopback HTTP URL (`http://127.0.0.1:<port>/...` or `http://localhost:<port>/...`). */
    url?: string;
    /** Static HTML markup rendered in a sandboxed `srcdoc` iframe when `url` is omitted. */
    html?: string;
    /** Allow closing when tapping outside the modal dialog. @default false */
    closeOnBackdrop?: boolean;
    /** Allow closing via Escape / hardware Back button. @default true */
    closeOnEscape?: boolean;
    /** Footer action buttons hosted inside the native modal footer. */
    footerActions?: CustomModalFooterAction[];
    /** Hint to keep frame state mounted across presentation toggles. */
    keepMounted?: boolean;
  }

  /** Event subscription callback returning a `Disposable`. */
  export type EventSubscriber<T> = (listener: (e: T) => void) => Disposable;

  /** Live handle for updating, messaging, subscribing to, and closing a custom modal. */
  export interface CustomModalHandle {
    readonly id: string;
    /** Patch title, url, html, presentation, size, or footerActions dynamically. */
    update(patch: Partial<CustomModalOptions>): void;
    /** Send an origin-verified postMessage payload to the modal iframe. */
    postMessage(data: unknown): void;
    /** Fires when the iframe posts a nonce-verified message back to the extension. */
    onDidReceiveMessage: EventSubscriber<unknown>;
    /** Fires when the user clicks a configured `footerActions` button. */
    onDidClickFooterAction: EventSubscriber<string>;
    /** Fires when the modal closes (with close reason). */
    onDidClose: EventSubscriber<{ reason: CustomModalCloseReason }>;
    /** Programmatically close the modal. */
    close(): void;
  }

  export namespace window {
    /**
     * Displays a modal dialog and returns a promise that resolves when the user interacts with it.
     * @param options Configuration for the modal (title, message, buttons, etc.).
     * @returns A promise resolving to the string value of the clicked button or `null` if dismissed.
     */
    export function showModalDialog(options: ModalOptions): Promise<string | null>;

    /**
     * Displays a custom sandboxed modal hosting a loopback URL (`127.0.0.1` / `localhost` with explicit port)
     * or static HTML content. Requires `"ui.customModal"` in `manifest.json` `"permissions"`.
     */
    export function showCustomModal(options: CustomModalOptions): CustomModalHandle;
  }
}