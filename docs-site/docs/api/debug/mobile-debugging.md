# Mobile Debugging Guidelines

Mono Studio runs on Android phones and tablets as well as desktop viewports. Keep these guidelines in mind when building debug extensions:

1. **Loopback-only ports**: Always bind inspectors and DAP TCP servers to `127.0.0.1` (never `0.0.0.0`).
2. **Backend selection**: Use `execType: 'proot'` for Alpine Linux toolchains (`node`, `python3`, `gdb`, `lldb`) or `execType: 'native'` for Android Bionic binaries.
3. **Graceful memory defaults**: Prefer lazy variable paging (`start`/`count`) and avoid eagerly expanding huge global scopes.
4. **Compact UI compatibility**: On phone viewports, Mono Studio automatically docks the Debug Toolbar under the TopBar and presents Variables, Watch, Call Stack, and Console inside a swipeable bottom sheet.
