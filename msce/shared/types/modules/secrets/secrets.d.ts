// types/modules/secrets/secrets.d.ts

declare module '@mscode/api' {
  export interface SecretStorageChangeEvent {
    /** The secret key that was stored or deleted. */
    key: string;
  }

  /**
   * Scoped per-extension secret storage API.
   * Note: currently uses local obfuscated storage; OS Keystore backing is planned.
   */
  export namespace secrets {
    /** Reads a stored secret value for this extension, or `undefined` if missing. */
    export function get(key: string): Promise<string | undefined>;

    /** Stores or replaces a secret value for this extension and emits `onDidChange`. */
    export function store(key: string, value: string): Promise<void>;

    /** Removes a stored secret value for this extension and emits `onDidChange`. */
    export function delete_(key: string): Promise<void>;
    export { delete_ as delete };

    /** Fires when a secret owned by this extension is created, updated, or deleted. */
    export function onDidChange(handler: (e: SecretStorageChangeEvent) => void): Disposable;
  }
}
