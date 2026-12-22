// types/modules/window/uriHandler.d.ts

declare module '@mscode/api' {
  export interface ExtensionUri {
    scheme: string;
    authority: string;
    path: string;
    query: string;
    fragment: string;
    raw: string;
  }

  export interface UriHandler {
    handleUri: (uri: ExtensionUri) => void | Promise<void>;
  }

  export namespace window {
    /**
     * Registers a URI handler for incoming deep links routed to this extension
     * (`mscode://auth/ext/<extensionId>/...` or `mscode://ext/<extensionId>/...`).
     */
    export function registerUriHandler(handler: UriHandler): Disposable;
  }
}
