// types/modules/processes/processes.d.ts

declare module '@mscode/api' {
  export type ProcessCategory =
    | 'LSP'
    | 'DEV_SERVER'
    | 'DAP'
    | 'TERMINAL'
    | 'BUILD_TASK'
    | 'TOOL'
    | 'OTHER';

  export type ProcessStatus =
    | 'starting'
    | 'running'
    | 'stopping'
    | 'unresponsive'
    | 'exited'
    | 'crashed'
    | 'killed';

  export type ProcessEnvironment = 'native' | 'alpine';
  export type RestartableMode = 'generic' | 'owner' | 'no';
  export type PortsSource = 'proc-net' | 'stdout' | 'declared' | 'probe' | 'none';

  export interface ProcessExitInfo {
    readonly code: number | null;
    readonly signal: string | null;
    readonly at: number;
    readonly hint?: string;
  }

  export interface ProcessInfo {
    readonly id: string;
    readonly pid: number;
    readonly pgid: number;
    readonly startTime: number;
    readonly name: string;
    readonly category: ProcessCategory;
    readonly status: ProcessStatus;
    readonly extensionId?: string;
    readonly command: string;
    readonly args: string[];
    readonly cwd: string;
    readonly env: Record<string, string>;
    readonly envKeys?: string[];
    readonly environment: ProcessEnvironment;
    readonly ramMB: number;
    readonly ramKind: 'pss' | 'rss';
    readonly cpuPercent: number;
    readonly uptimeSeconds: number;
    readonly startedAt: number;
    readonly ports: number[];
    readonly portsSource: PortsSource;
    readonly restartable: RestartableMode;
    readonly exit?: ProcessExitInfo;
    readonly logId: string;
  }

  export interface ProcessSpawnOptions {
    /** Human-readable label shown in Process Manager. */
    name: string;
    /** Process category (extensions cannot spawn `'TERMINAL'`). */
    category: Exclude<ProcessCategory, 'TERMINAL'>;
    /** Execution environment (`'native'` Termux $PREFIX or `'alpine'` proot rootfs). */
    environment: ProcessEnvironment;
    /** Optional working directory. */
    cwd?: string;
    /** Environment variables (keys matching secret patterns are masked in UI and logs). */
    env?: Record<string, string>;
    /** Initial ports known to be bound by this process. */
    ports?: number[];
    /** Per-process RAM watchdog threshold in MB. */
    maxRamLimitMB?: number;
    /** Action taken when `maxRamLimitMB` is exceeded (`'warn'` or `'stop'`). */
    limitAction?: 'warn' | 'stop';
    /** Restart strategy: `'owner'` notifies `onRestartRequested`; `'generic'` stops and respawns. */
    restart?: 'owner' | 'generic';
  }

  export interface ProcessExitEvent {
    readonly code: number | null;
    readonly signal: string | null;
    readonly reason: 'exit' | 'user-stop' | 'user-kill' | 'system' | 'limit';
  }

  export interface ManagedProcess {
    readonly id: string;
    readonly pid: number;
    readonly stdout: ReadableStream<Uint8Array>;
    readonly stderr: ReadableStream<Uint8Array>;
    readonly stdin: {
      write(data: string | Uint8Array): Promise<void>;
      end(): void;
    };
    onExit(listener: (e: ProcessExitEvent) => unknown): Disposable;
    /**
     * Fires when the user triggers Restart from Process Manager and `options.restart === 'owner'`.
     */
    onRestartRequested(listener: () => unknown): Disposable;
    /**
     * Declare an additional localhost listening port for this process.
     */
    declarePort(port: number): void;
    /**
     * Terminate this process (`force = true` sends SIGKILL immediately).
     */
    kill(force?: boolean): Promise<boolean>;
  }

  export interface ProcessListFilter {
    category?: ProcessCategory;
    status?: ProcessStatus;
    /**
     * Defaults to `true` (returns only processes owned by your extension).
     * Setting `ownOnly: false` requires `"processes.listAll"` permission in `manifest.json`
     * and redacts commands, arguments, working directories, and environment variables.
     */
    ownOnly?: boolean;
  }

  export namespace processes {
    /**
     * List supervised processes visible to the extension.
     */
    export function list(filter?: ProcessListFilter): ProcessInfo[];

    /**
     * Spawn a supervised background process. Requires `"processes.spawn"` permission in `manifest.json`,
     * is subject to Command Security Approval, and enforces a cap of 8 active processes per extension.
     */
    export function spawnManaged(
      command: string,
      args: string[],
      options: ProcessSpawnOptions,
    ): Promise<ManagedProcess>;

    /**
     * Stop (`force = false`) or force-kill (`force = true`) a process owned by your extension.
     * Throws `PermissionError` if targeting another extension's or core's process.
     */
    export function kill(id: string, force?: boolean): Promise<boolean>;

    /**
     * Subscribe to process startup events (scoped to own processes unless `"processes.listAll"` is granted).
     */
    export function onDidStart(listener: (proc: ProcessInfo) => unknown): Disposable;

    /**
     * Subscribe to process exit events (scoped to own processes unless `"processes.listAll"` is granted).
     */
    export function onDidExit(listener: (proc: ProcessInfo) => unknown): Disposable;
  }
}
