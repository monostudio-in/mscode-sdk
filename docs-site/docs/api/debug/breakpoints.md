# Breakpoints API

Extensions can inspect, add, remove, and observe breakpoints programmatically.

```ts
import mscode, { SourceBreakpoint, FunctionBreakpoint } from '@mscode/api';

const bp = new SourceBreakpoint({ uri: '/workspace/index.js', line: 12 }, true, 'i > 5');
mscode.debug.addBreakpoints([bp]);

const sub = mscode.debug.onDidChangeBreakpoints((ev) => {
  console.log('Added:', ev.added.length, 'Removed:', ev.removed.length);
});
```

Supported breakpoint kinds:
- **Source Breakpoints** (line, optional column, condition, hitCondition, logMessage)
- **Function Breakpoints**
- **Exception Breakpoint Filters** (advertised via `capabilities.exceptionBreakpointFilters`)
