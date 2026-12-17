---
title: mscode.system
sidebar_label: system
---

The `system` namespace provides real-time device memory and CPU load metrics together with Android memory-pressure tier events (`'LOW' | 'BALANCED' | 'HIGH'`) so extensions can adapt background workloads smoothly on mobile hardware.

## Methods

### `system.getResources()`

Refreshes metrics and returns a `SystemResourceSnapshot`:

| Field | Type | Description |
| :--- | :--- | :--- |
| `totalAppRamMB` | `number` | Approximate RAM used by Mono Studio + supervised child processes (`MB`). |
| `availableDeviceRamMB` | `number` | Free device RAM reported by Android `ActivityManager`. |
| `deviceTotalRamMB` | `number` | Total physical RAM of the device (`MB`). |
| `cpuLoadPercent` | `number` | Estimated app/child CPU usage percentage. |
| `isLowMemoryWarning` | `boolean` | `true` when device available memory is critically low. |
| `recommendedTier` | `'LOW' \| 'BALANCED' \| 'HIGH'` | Hysteresis-filtered performance tier. |
| `timestamp` | `number` | Unix epoch timestamp (ms). |

```ts
const snapshot = await mscode.system.getResources();
if (snapshot.recommendedTier === 'LOW') {
  console.log('Reducing background indexer concurrency');
}
```

### `system.onResourcePressure(listener)`

Subscribes to hysteresis-protected tier transitions (`trim-memory`, `low-available-ram`, or `recovered`). Downgrades happen immediately on memory pressure; recovery requires `+200 MB` headroom for at least 5 seconds to prevent oscillation.

```ts
const sub = mscode.system.onResourcePressure((event) => {
  console.log(`Tier changed: ${event.previousTier} -> ${event.tier} (${event.reason})`);
});

context.subscriptions.push(sub);
```

## Reference

- [mscode.processes API](./processes.md)
- [mscode.tasks API](./tasks.md)
