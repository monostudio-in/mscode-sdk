# Function: buildTagNodes()

> **buildTagNodes**(`model`, `rules`, `opts?`): [`StructureNodeDraft`](../interfaces/StructureNodeDraft.md)[]

Defined in: common/structure/engines/tagsEngine.ts:37

S3: Tag-matching structure engine for HTML, XML, SVG, Vue, Svelte, JSX.
Supports void elements, self-closing tags, optional-end HTML tags, `<!-- -->` comments,
and embedded `<script>` / `<style>` delegation to `buildBracketNodes`.

## Parameters

### model

[`TextModel`](../classes/TextModel.md)

### rules

[`StructureLanguageRules`](../interfaces/StructureLanguageRules.md)

### opts?

#### languageId?

`string`

#### maxLineLength?

`number`

## Returns

[`StructureNodeDraft`](../interfaces/StructureNodeDraft.md)[]
