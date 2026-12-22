// types/modules/env/env.d.ts

declare module '@mscode/api' {
  /**
   * Environment helpers for safely opening external URLs (Chrome Custom Tab on Android)
   * and reacting when the user dismisses the external browser.
   */
  export namespace env {
    /**
     * Opens an `http://` or `https://` URL in an external browser (Custom Tab on Android).
     * Resolves to `true` when the browser launched successfully.
     */
    export function openExternal(url: string): Promise<boolean>;

    /**
     * Fires when the external browser / Chrome Custom Tab is dismissed by the user.
     */
    export function onDidFinishExternalBrowser(handler: () => void): Disposable;
  }
}
