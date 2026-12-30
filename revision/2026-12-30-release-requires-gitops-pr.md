---
date: 2026-12-30
slug: release-requires-gitops-pr
type: agent
related_spec: null
author: Codex
pr: openIndu/control-tower#NN
---

# Release requires a verified GitOps PR

## Change summary

Clarify that an image push is not the end of the release workflow: step ⑤ must create and read back the Gitee `infra-deploy` PR. Website aggregate releases use Aliyun ACR commit tags only, with no GHCR or `latest` publication.

## Files involved

| File                                                        | Change    | Note                                                                                              |
| ----------------------------------------------------------- | --------- | ------------------------------------------------------------------------------------------------- |
| `plugins/openindu-control-tower/agents/release.md`          | modified  | Require the step ④ to step ⑤ handoff and PR read-back.                                            |
| `plugins/openindu-control-tower/skills/build/SKILL.md`      | modified  | Remove the obsolete `rag-server:latest` exception and require manifest repair through `/publish`. |
| `plugins/openindu-control-tower/skills/publish/SKILL.md`    | modified  | Make ACR push plus verified infra PR explicit for website releases.                               |
| `.claude-plugin/marketplace.json`                           | modified  | Bump public plugin version to 5.61.0.                                                             |
| `.codex-plugin/plugin.json`                                 | modified  | Bump Codex plugin version to 5.61.0.                                                              |
| `plugins/openindu-control-tower/.claude-plugin/plugin.json` | modified  | Bump canonical plugin version to 5.61.0.                                                          |
| `.agents/skills/build/SKILL.md`                             | generated | Sync the Codex entrypoint from the canonical skill.                                               |

## Trigger

Owner feedback that the release workflow must submit the website image references to `infra-deploy` and that GHCR / `latest` are not intended release targets.

## Impact assessment

| Scope           | Assessment                                                                        |
| --------------- | --------------------------------------------------------------------------------- |
| Affected roles  | `release`; `/build` and `/publish` workflow users.                                |
| Downstream sync | Plugin version bump notifies downstream users to update the Control Tower plugin. |
| Rollback        | Revert this PR and restore plugin version 5.60.0.                                 |

## Verification record

- [x] `npx prettier --check "**/*.md"` passed
- [ ] arbiter review passed (if applicable)
- [ ] downstream repos synced (if applicable)
