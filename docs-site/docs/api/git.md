---
title: mscode.git
sidebar_label: git
---

The [`git`](./typedoc/mscode/index.md#mscodeapi) namespace exposes live repository state plus sub-namespaces for repo setup, staging/discarding, branches, commits, stashes, tags, remotes, and Source Control UI controls.

## Read-Only State Properties

| Property | Type | Description |
| :--- | :--- | :--- |
| `git.isGitRepo` | `boolean` | True if workspace root is a Git repo. |
| `git.currentBranch` | `string` | Active HEAD branch name. |
| `git.branches` | `GitBranch[]` | Local and remote branches (`ahead`, `behind`, `upstream`). |
| `git.recentCommits` | `GitCommit[]` | Recent commits (`hash`, `shortHash`, `message`, `author`, `date`). |
| `git.stagedFiles` / `git.unstagedFiles` | `GitChangedFile[]` | File status arrays (`path`, `name`, `status`). |
| `git.repositories` | `GitRepository[]` | Detected repos in the workspace. |
| `git.stashes` / `git.tags` | `GitStash[]` / `string[]` | Saved stashes and local tags. |
| `git.error` / `git.isRebasing` / `git.hasUpstream` | `string \| null` / `boolean` | Health & remote tracking state. |
| `git.sortMode` / `commitMessage` | `GitSortMode` / `string` | Source Control UI sort mode and commit box text. |

## Sub-Namespaces

- `git.repo`: `init()`, `clone()`
- `git.status`: `refresh()`, `stageFile(path)`, `unstageFile(path)`, `stageAll()`, `unstageAll()`, `discardFile(path)`, `discardAll()`
- `git.stash`: `stash(opts?)`, `applyStash(latest?)`, `popStash(latest?)`, `dropStash()`, `dropAllStashes()`, `viewStash(index?)`
- `git.tag`: `create()`, `deleteTag()`, `pushAll()`
- `git.branch`: `checkout(name)`, `createBranch()`, `createBranchFrom()`, `mergeBranch()`, `rebaseBranch()`, `renameBranch()`, `deleteBranch()`, `deleteRemoteBranch()`, `publishBranch()`
- `git.commit`: `commit(opts?)`, `commitAmend(opts?)`, `commitAndPush()`, `commitAndSync()`, `undoLastCommit()`, `abortRebase()`
- `git.remote`: `sync()`, `fetch()`, `fetchPrune()`, `fetchAll()`, `pull()`, `pullRebase()`, `pullFrom()`, `push()`, `pushTo()`, `addRemote()`, `removeRemote()`
- `git.ui`: `openBranchPalette()`, `setCommitMessage(msg)`, `toggleRepositories()`, `toggleChanges()`, `setSortMode(mode)`

## Example

```ts
if (mscode.git.isGitRepo && mscode.git.unstagedFiles.length > 0) {
  await mscode.git.status.stageAll();
  mscode.git.ui.setCommitMessage('chore: checkpoint from extension');
  await mscode.git.commit.commit();
}
```

## Reference

- [TypeDoc: `git` namespace](./typedoc/mscode/index.md#mscodeapi)
