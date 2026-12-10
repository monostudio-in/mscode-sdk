# Type Alias: DiffRowKind

> **DiffRowKind** = `"equal"` \| `"insert"` \| `"delete"` \| `"modify"`

Defined in: common/diff/myersDiff.ts:7

Pure DOM-free Myers / LCS line + character diff engine powering MonoDiffEditor.
Produces legacy LineDiffResult (inlineRows + sideBySideRows + hunks) as well as
Monaco-compatible IDiffComputationResult (ILineChange[] with ICharChange[], moves, quitEarly).
