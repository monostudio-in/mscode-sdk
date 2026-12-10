---
title: mscode.mediaPlayer
sidebar_label: mediaPlayer
---

The [`mediaPlayer`](./typedoc/mscode/namespaces/mediaPlayer.md) namespace opens audio and video files inside Mono Studio's built-in media player tab and lets extensions register custom playback backends or audio visualizers.

## Methods

| Signature | Description |
| :--- | :--- |
| `mediaPlayer.open(uri, options?)` | Open an audio/video file (`options?: { mode?: 'audio' \| 'video'; focus?: boolean }`). |
| `mediaPlayer.registerBackend(factory)` | Register a custom [`MediaBackendFactory`](./typedoc/mscode/index.md#mediabackendfactory) (`id`, `priority`, `canHandle`, `create`). Returns dispose function. |
| `mediaPlayer.unregisterBackend(id)` / `listBackends()` | Unregister or inspect available backends. |
| `mediaPlayer.registerVisualizer(contrib)` | Register a custom React audio visualizer (`MediaVisualizerContribution`). Returns dispose function. |
| `mediaPlayer.unregisterVisualizer(id)` / `listVisualizers()` | Manage registered visualizers. |
| `mediaPlayer.setPreferredVisualizer(id \| null)` | Select preferred visualizer ID. |
| `mediaPlayer.getActivePlayer()` / `getActiveMediaTabId()` / `getActiveSnapshot()` | Inspect active playback state (`state`, `currentTime`, `duration`, `volume`, `muted`, `rate`, `error`). |
| `mediaPlayer.pauseAll()` | Pause active media playback. |

## Example

```ts
mscode.mediaPlayer.open('/sdcard/Music/demo.mp3', {
  mode: 'audio',
  focus: true,
});
```

## Reference

- [TypeDoc: `mediaPlayer` namespace](./typedoc/mscode/namespaces/mediaPlayer.md)
