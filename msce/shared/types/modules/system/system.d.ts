// types/modules/system/system.d.ts

declare module '@mscode/api' {
  export type PerformanceTier = 'LOW' | 'BALANCED' | 'HIGH';

  export interface SystemResourceSnapshot {
    readonly totalAppRamMB: number;
    readonly availableDeviceRamMB: number;
    readonly deviceTotalRamMB: number;
    readonly cpuLoadPercent: number;
    readonly isLowMemoryWarning: boolean;
    readonly recommendedTier: PerformanceTier;
    readonly timestamp: number;
  }

  export interface ResourcePressureEvent {
    readonly tier: PerformanceTier;
    readonly previousTier: PerformanceTier;
    readonly reason: 'trim-memory' | 'low-available-ram' | 'recovered' | 'cpu-high';
    readonly trimLevel?: number;
  }

  export namespace system {
    /**
     * Refresh and return a snapshot of Mono Studio's RAM, device available RAM,
     * CPU load percentage, and current hysteresis-filtered performance tier.
     */
    export function getResources(): Promise<SystemResourceSnapshot>;

    /**
     * Subscribe to memory pressure tier transitions triggered by Android
     * `onTrimMemory`, device low-memory thresholds, or recovery hysteresis.
     */
    export function onResourcePressure(
      listener: (e: ResourcePressureEvent) => unknown,
    ): Disposable;
  }
}
